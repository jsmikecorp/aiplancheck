import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FRANKFURTER_FX_URL,
  SyncValidationError,
  buildDiscountsFromCsv,
  buildToolsFromCsv,
  fetchUpdatedFx,
  parseCsv,
  runSync,
  type SyncLogger,
} from '../scripts/sync-data';
import { DiscountsFileSchema } from '../src/schemas/discount';
import { FxSchema, type FxData } from '../src/schemas/fx';
import { ToolsFileSchema } from '../src/schemas/tool';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');
const DATA_DIR = path.join(REPO_ROOT, 'src/data');
const TEMPLATES_DIR = path.join(REPO_ROOT, 'scripts/templates');

const tempDirs: string[] = [];

function createTempDataDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aiplancheck-sync-test-'));
  tempDirs.push(dir);
  for (const name of ['tools.json', 'discounts.json', 'fx.json']) {
    fs.copyFileSync(path.join(DATA_DIR, name), path.join(dir, name));
  }
  return dir;
}

function createSilentLogger(): SyncLogger & { warnings: string[]; infos: string[]; errors: string[] } {
  const warnings: string[] = [];
  const infos: string[] = [];
  const errors: string[] = [];
  return {
    warnings,
    infos,
    errors,
    info: (msg) => infos.push(msg),
    warn: (msg) => warnings.push(msg),
    error: (msg) => errors.push(msg),
  };
}

function readCsvTemplate(filename: string): string {
  return fs.readFileSync(path.join(TEMPLATES_DIR, filename), 'utf8');
}

function replaceFirstDataCell(csvText: string, columnName: string, newValue: string, rowOffset = 1): string {
  const records = parseCsv(csvText);
  const headerIdx = records[0].values.indexOf(columnName);
  if (headerIdx === -1) {
    throw new Error(`Column "${columnName}" not found in CSV`);
  }
  const rows = records.map((rec) => [...rec.values]);
  rows[rowOffset][headerIdx] = newValue;
  return rows
    .map((row) =>
      row
        .map((cell) => (/[",\r\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell))
        .join(','),
    )
    .join('\n');
}

function makeJsonResponse(body: unknown, status = 200, statusText = 'OK'): Response {
  return new Response(JSON.stringify(body), {
    status,
    statusText,
    headers: { 'content-type': 'application/json' },
  });
}

function makeFxFixture(): FxData {
  return {
    base_currency: 'USD',
    updated_at: '2026-12-18',
    verification_status: 'verified',
    rates: {
      KRW: 1345.54,
      EUR: 0.9369,
      JPY: 161.688,
    },
    default_vat_rates: {
      US: 0,
      KR: 0.1,
      EU: 0.2,
      JP: 0.1,
    },
  };
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('sync-data pipeline (scripts/sync-data.ts)', () => {
  it('parses scripts/templates/*.csv losslessly, and templates and src/data JSON each pass all real Zod schemas', async () => {
    const toolsCsv = readCsvTemplate('tools.csv');
    const plansCsv = readCsvTemplate('plans.csv');
    const discountsCsv = readCsvTemplate('discounts.csv');

    const dataTools = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'tools.json'), 'utf8'));
    const dataDiscounts = JSON.parse(
      fs.readFileSync(path.join(DATA_DIR, 'discounts.json'), 'utf8'),
    );

    const parsedTools = buildToolsFromCsv(toolsCsv, plansCsv);
    const parsedDiscounts = buildDiscountsFromCsv(discountsCsv, parsedTools);

    // Templates must parse losslessly and satisfy the real Zod schemas.
    expect(ToolsFileSchema.safeParse(parsedTools).success).toBe(true);
    expect(DiscountsFileSchema.safeParse(parsedDiscounts).success).toBe(true);
    expect(parsedTools.length).toBeGreaterThan(0);

    // The committed SSOT JSON (which may be synced from the live Google Sheets and
    // legitimately differ from the static templates) must also satisfy the schemas.
    expect(ToolsFileSchema.safeParse(dataTools).success).toBe(true);
    expect(DiscountsFileSchema.safeParse(dataDiscounts).success).toBe(true);

    // Also verify runSync writes atomically to temp dataDir with mocked FX
    const tempDir = createTempDataDir();
    const logger = createSilentLogger();
    const mockFetch = vi.fn<typeof fetch>(async (input) => {
      const url = String(input);
      if (url === FRANKFURTER_FX_URL) {
        return makeJsonResponse({
          base: 'USD',
          date: '2026-12-21',
          rates: { KRW: 1360.0, EUR: 0.94, JPY: 162.5 },
        });
      }
      throw new Error(`Unexpected fetch URL in test: ${url}`);
    });

    const result = await runSync({
      dataDir: tempDir,
      toolsFile: path.join(TEMPLATES_DIR, 'tools.csv'),
      plansFile: path.join(TEMPLATES_DIR, 'plans.csv'),
      discountsFile: path.join(TEMPLATES_DIR, 'discounts.csv'),
      fetchFn: mockFetch,
      logger,
    });

    expect(result.syncedSheets).toBe(true);
    expect(result.fxUpdated).toBe(true);
    expect(result.wroteFiles).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(FRANKFURTER_FX_URL, expect.any(Object));
    // Lossless: what runSync writes from the templates equals what parsing the templates yields.
    expect(JSON.parse(fs.readFileSync(path.join(tempDir, 'tools.json'), 'utf8'))).toEqual(
      parsedTools,
    );
    expect(JSON.parse(fs.readFileSync(path.join(tempDir, 'discounts.json'), 'utf8'))).toEqual(
      parsedDiscounts,
    );
  });

  it('fails fast with sheet, row, and column without overwriting existing JSON on invalid expires_at', async () => {
    const tempDir = createTempDataDir();
    const beforeDiscounts = fs.readFileSync(path.join(tempDir, 'discounts.json'), 'utf8');
    const beforeTools = fs.readFileSync(path.join(tempDir, 'tools.json'), 'utf8');

    const badDiscountsCsv = replaceFirstDataCell(
      readCsvTemplate('discounts.csv'),
      'expires_at',
      '2026-02-30',
      1, // Google Sheets row 2
    );
    const badPath = path.join(tempDir, 'bad-discounts.csv');
    fs.writeFileSync(badPath, badDiscountsCsv, 'utf8');

    try {
      await runSync({
        dataDir: tempDir,
        toolsFile: path.join(TEMPLATES_DIR, 'tools.csv'),
        plansFile: path.join(TEMPLATES_DIR, 'plans.csv'),
        discountsFile: badPath,
        skipFx: true,
        logger: createSilentLogger(),
      });
      expect.unreachable('Expected SyncValidationError for invalid expires_at');
    } catch (err) {
      expect(err).toBeInstanceOf(SyncValidationError);
      const message = (err as Error).message;
      expect(message).toContain('sheet=discounts');
      expect(message).toContain('row=2');
      expect(message).toContain('column=expires_at');
    }

    expect(fs.readFileSync(path.join(tempDir, 'discounts.json'), 'utf8')).toBe(beforeDiscounts);
    expect(fs.readFileSync(path.join(tempDir, 'tools.json'), 'utf8')).toBe(beforeTools);
  });

  it('fails fast with exact sheet/row/column on negative price and missing vat_included in plans.csv', async () => {
    const tempDir = createTempDataDir();
    const beforeTools = fs.readFileSync(path.join(tempDir, 'tools.json'), 'utf8');

    const negPriceCsv = replaceFirstDataCell(
      readCsvTemplate('plans.csv'),
      'usd_base_price',
      '-20',
      2, // Google Sheets row 3
    );
    const negPath = path.join(tempDir, 'bad-plans-neg.csv');
    fs.writeFileSync(negPath, negPriceCsv, 'utf8');

    try {
      await runSync({
        dataDir: tempDir,
        toolsFile: path.join(TEMPLATES_DIR, 'tools.csv'),
        plansFile: negPath,
        discountsFile: path.join(TEMPLATES_DIR, 'discounts.csv'),
        skipFx: true,
        logger: createSilentLogger(),
      });
      expect.unreachable('Expected SyncValidationError for negative price');
    } catch (err) {
      expect(err).toBeInstanceOf(SyncValidationError);
      const message = (err as Error).message;
      expect(message).toContain('sheet=plans');
      expect(message).toContain('row=3');
      expect(message).toContain('column=usd_base_price');
    }

    const missingVatCsv = replaceFirstDataCell(
      readCsvTemplate('plans.csv'),
      'kr_ios_vat_included',
      '',
      2, // ChatGPT Go KR iOS = 13000 -> row 3
    );
    const vatPath = path.join(tempDir, 'bad-plans-vat.csv');
    fs.writeFileSync(vatPath, missingVatCsv, 'utf8');

    try {
      await runSync({
        dataDir: tempDir,
        toolsFile: path.join(TEMPLATES_DIR, 'tools.csv'),
        plansFile: vatPath,
        discountsFile: path.join(TEMPLATES_DIR, 'discounts.csv'),
        skipFx: true,
        logger: createSilentLogger(),
      });
      expect.unreachable('Expected SyncValidationError for missing vat_included');
    } catch (err) {
      expect(err).toBeInstanceOf(SyncValidationError);
      const message = (err as Error).message;
      expect(message).toContain('sheet=plans');
      expect(message).toContain('row=3');
      expect(message).toContain('column=kr_ios_vat_included');
    }

    expect(fs.readFileSync(path.join(tempDir, 'tools.json'), 'utf8')).toBe(beforeTools);
  });

  it('fails fast on unknown tool_slug, plan_id typo, and blank applicable_plan_ids', async () => {
    const tempDir = createTempDataDir();
    const beforeDiscounts = fs.readFileSync(path.join(tempDir, 'discounts.json'), 'utf8');
    const baseDiscounts = readCsvTemplate('discounts.csv');

    const badCases: Array<{ column: string; value: string; rowOffset: number }> = [
      { column: 'tool_slug', value: 'nonexistent-ai', rowOffset: 1 },
      { column: 'applicable_plan_ids', value: 'gemini-ai-pro-typo', rowOffset: 1 },
      { column: 'applicable_plan_ids', value: '', rowOffset: 2 },
    ];

    for (const testCase of badCases) {
      const mutated = replaceFirstDataCell(
        baseDiscounts,
        testCase.column,
        testCase.value,
        testCase.rowOffset,
      );
      const filePath = path.join(tempDir, `bad-${testCase.column}-${testCase.rowOffset}.csv`);
      fs.writeFileSync(filePath, mutated, 'utf8');

      try {
        await runSync({
          dataDir: tempDir,
          toolsFile: path.join(TEMPLATES_DIR, 'tools.csv'),
          plansFile: path.join(TEMPLATES_DIR, 'plans.csv'),
          discountsFile: filePath,
          skipFx: true,
          logger: createSilentLogger(),
        });
        expect.unreachable(`Expected failure for ${testCase.column}="${testCase.value}"`);
      } catch (err) {
        expect(err).toBeInstanceOf(SyncValidationError);
        const message = (err as Error).message;
        expect(message).toContain('sheet=discounts');
        expect(message).toContain(`row=${testCase.rowOffset + 1}`);
        expect(message).toContain(`column=${testCase.column}`);
      }
    }

    expect(fs.readFileSync(path.join(tempDir, 'discounts.json'), 'utf8')).toBe(beforeDiscounts);
  });

  it('updates fx.json rates and date from Frankfurter while preserving VAT rates', async () => {
    const existingFx = makeFxFixture();
    const logger = createSilentLogger();
    const mockFetch = vi.fn<typeof fetch>(async () =>
      makeJsonResponse({
        amount: 1,
        base: 'USD',
        date: '2026-12-21',
        rates: { EUR: 0.9412, JPY: 162.15, KRW: 1358.2 },
      }),
    );

    const result = await fetchUpdatedFx(existingFx, { fetchFn: mockFetch, logger });
    expect(result.updated).toBe(true);
    expect(result.warning).toBeNull();
    expect(FxSchema.safeParse(result.fx).success).toBe(true);
    expect(result.fx.updated_at).toBe('2026-12-21');
    expect(result.fx.rates).toEqual({ KRW: 1358.2, EUR: 0.9412, JPY: 162.15 });
    expect(result.fx.default_vat_rates).toEqual(existingFx.default_vat_rates);
    expect(result.fx.base_currency).toBe('USD');
  });

  it('falls back safely with warning on timeout, HTTP 500, non-positive rates, and >20% outliers', async () => {
    const existingFx = makeFxFixture();

    // Timeout / AbortError
    const timeoutLogger = createSilentLogger();
    const timeoutRes = await fetchUpdatedFx(existingFx, {
      fetchFn: vi.fn<typeof fetch>(async () => {
        const abortErr = new Error('The operation was aborted.');
        abortErr.name = 'AbortError';
        throw abortErr;
      }),
      logger: timeoutLogger,
    });
    expect(timeoutRes.updated).toBe(false);
    expect(timeoutRes.fx).toEqual(existingFx);
    expect(timeoutLogger.warnings).toHaveLength(1);

    // HTTP 500
    const serverErrLogger = createSilentLogger();
    const serverErrRes = await fetchUpdatedFx(existingFx, {
      fetchFn: vi.fn<typeof fetch>(async () =>
        makeJsonResponse({ error: 'upstream failure' }, 500, 'Internal Server Error'),
      ),
      logger: serverErrLogger,
    });
    expect(serverErrRes.updated).toBe(false);
    expect(serverErrRes.fx).toEqual(existingFx);
    expect(serverErrLogger.warnings[0]).toContain('HTTP 500');

    // Non-positive rate (<= 0)
    const zeroLogger = createSilentLogger();
    const zeroRes = await fetchUpdatedFx(existingFx, {
      fetchFn: vi.fn<typeof fetch>(async () =>
        makeJsonResponse({
          base: 'USD',
          date: '2026-12-21',
          rates: { KRW: 0, EUR: 0.94, JPY: 162 },
        }),
      ),
      logger: zeroLogger,
    });
    expect(zeroRes.updated).toBe(false);
    expect(zeroRes.fx).toEqual(existingFx);
    expect(zeroLogger.warnings[0]).toContain('Invalid KRW rate');

    // >20% single-day jump outlier (1345.54 -> 1700 is +26.34%)
    const outlierLogger = createSilentLogger();
    const outlierRes = await fetchUpdatedFx(existingFx, {
      fetchFn: vi.fn<typeof fetch>(async () =>
        makeJsonResponse({
          base: 'USD',
          date: '2026-12-21',
          rates: { KRW: 1700, EUR: 0.94, JPY: 162 },
        }),
      ),
      logger: outlierLogger,
    });
    expect(outlierRes.updated).toBe(false);
    expect(outlierRes.fx).toEqual(existingFx);
    expect(outlierLogger.warnings[0]).toContain('Outlier detected for KRW');
  });

  it('skips sheet downloads in --fx-only mode and when SHEETS_* env vars are empty', async () => {
    const tempDir = createTempDataDir();
    const mockFetch = vi.fn<typeof fetch>(async (input) => {
      expect(String(input)).toBe(FRANKFURTER_FX_URL);
      return makeJsonResponse({
        base: 'USD',
        date: '2026-12-21',
        rates: { KRW: 1350.0, EUR: 0.938, JPY: 161.9 },
      });
    });

    const fxOnlyResult = await runSync({
      dataDir: tempDir,
      fxOnly: true,
      env: {
        SHEETS_TOOLS_CSV_URL: 'https://sheets.example/tools.csv',
        SHEETS_PLANS_CSV_URL: 'https://sheets.example/plans.csv',
        SHEETS_DISCOUNTS_CSV_URL: 'https://sheets.example/discounts.csv',
      },
      fetchFn: mockFetch,
      logger: createSilentLogger(),
    });
    expect(fxOnlyResult.syncedSheets).toBe(false);
    expect(fxOnlyResult.fxUpdated).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    mockFetch.mockClear();
    const emptyEnvResult = await runSync({
      dataDir: tempDir,
      env: {},
      fetchFn: mockFetch,
      logger: createSilentLogger(),
    });
    expect(emptyEnvResult.syncedSheets).toBe(false);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { z } from 'zod';
import { DiscountsFileSchema, type Discount } from '../src/schemas/discount';
import { FxSchema, IsoDateSchema, type FxData } from '../src/schemas/fx';
import { ToolsFileSchema, type Tool } from '../src/schemas/tool';

export const FRANKFURTER_FX_URL =
  'https://api.frankfurter.dev/v1/latest?base=USD&symbols=KRW,EUR,JPY';
export const DEFAULT_FX_TIMEOUT_MS = 10_000;
export const DEFAULT_CSV_TIMEOUT_MS = 15_000;
export const MAX_FX_DAILY_CHANGE_RATIO = 0.2;

export const TOOLS_CSV_HEADERS = [
  'id',
  'slug',
  'name',
  'category',
  'monetization_type',
  'last_verified',
  'verification_status',
  'source_url',
  'affiliate_url',
  'free_limits_summary_en',
  'free_limits_summary_ko',
  'free_limits_hard_cap_notes',
  'free_limits_verification_status',
  'paid_limits_summary_en',
  'paid_limits_summary_ko',
  'paid_limits_hidden_limit_notes',
  'paid_limits_verification_status',
  'api_breakeven_summary_en',
  'api_breakeven_summary_ko',
  'api_breakeven_verification_status',
  'context_free_tokens',
  'context_paid_tokens',
  'context_notes_en',
  'context_notes_ko',
  'context_verification_status',
  'privacy_training_opt_out_available',
  'privacy_default_opt_in',
  'privacy_notes_en',
  'privacy_notes_ko',
  'privacy_verification_status',
  'loc_korean_ui',
  'loc_korean_quality_note',
  'loc_hwp_support',
  'loc_korean_corporate_card_support',
  'loc_korean_tax_invoice_available',
  'loc_verification_status',
  'cancel_rating',
  'cancel_notes_en',
  'cancel_notes_ko',
  'cancel_verification_status',
  'change_log',
] as const;

export const REGIONS = ['US', 'KR', 'EU', 'JP'] as const;
export const PLATFORMS = ['web', 'ios', 'android'] as const;
export const REGION_CURRENCY: Record<(typeof REGIONS)[number], 'USD' | 'KRW' | 'EUR' | 'JPY'> = {
  US: 'USD',
  KR: 'KRW',
  EU: 'EUR',
  JP: 'JPY',
};

export const PLANS_CSV_HEADERS = [
  'tool_slug',
  'plan_id',
  'plan_name',
  'billing_cycle',
  'usd_base_price',
  'usd_vat_included',
  'us_web_amount',
  'us_web_vat_included',
  'us_ios_amount',
  'us_ios_vat_included',
  'us_android_amount',
  'us_android_vat_included',
  'kr_web_amount',
  'kr_web_vat_included',
  'kr_ios_amount',
  'kr_ios_vat_included',
  'kr_android_amount',
  'kr_android_vat_included',
  'eu_web_amount',
  'eu_web_vat_included',
  'eu_ios_amount',
  'eu_ios_vat_included',
  'eu_android_amount',
  'eu_android_vat_included',
  'jp_web_amount',
  'jp_web_vat_included',
  'jp_ios_amount',
  'jp_ios_vat_included',
  'jp_android_amount',
  'jp_android_vat_included',
] as const;

export const DISCOUNTS_CSV_HEADERS = [
  'id',
  'tool_slug',
  'type',
  'title_en',
  'title_ko',
  'description_en',
  'description_ko',
  'discount_kind',
  'discount_value',
  'currency',
  'applicable_plan_ids',
  'stackable',
  'expires_at',
  'regions',
  'eligibility',
  'source_url',
  'last_verified',
  'verification_status',
] as const;

export interface SyncValidationIssue {
  sheet: string;
  row: number | null;
  column: string;
  reason: string;
}

export class SyncValidationError extends Error {
  public readonly issues: readonly SyncValidationIssue[];

  constructor(issues: SyncValidationIssue[], summary = 'Data sync validation failed') {
    const formatted = issues
      .map(
        (issue) =>
          `  - [sheet=${issue.sheet} | row=${issue.row ?? '-'} | column=${issue.column}] ${issue.reason}`,
      )
      .join('\n');
    super(`[Sync Fail-Fast] ${summary}\n${formatted}`);
    this.name = 'SyncValidationError';
    this.issues = issues;
  }
}

export interface CsvRecord {
  rowNumber: number;
  values: string[];
}

export interface SyncLogger {
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
}

const defaultLogger: SyncLogger = {
  info: (msg) => console.log(msg),
  warn: (msg) => console.warn(msg),
  error: (msg) => console.error(msg),
};

/**
 * RFC 4180 CSV parser with UTF-8 BOM stripping, multiline quoted fields,
 * and accurate 1-based Google Sheets row numbers (header = 1, first data = 2).
 */
export function parseCsv(input: string, sheetName = 'csv'): CsvRecord[] {
  const text = input.startsWith('\uFEFF') ? input.slice(1) : input;
  const records: CsvRecord[] = [];

  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;
  let logicalRow = 1;
  let rowStartLine = 1;

  const pushRow = (): void => {
    currentRow.push(currentField);
    const hasContent = currentRow.some((cell) => cell.trim() !== '');
    if (hasContent) {
      records.push({ rowNumber: rowStartLine, values: currentRow });
    }
    currentRow = [];
    currentField = '';
  };

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        if (ch === '\r' && text[i + 1] === '\n') {
          currentField += '\n';
          i += 1;
        } else {
          currentField += ch;
        }
      }
      continue;
    }

    if (ch === '"') {
      if (currentField.length === 0) {
        inQuotes = true;
      } else {
        currentField += ch;
      }
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r') {
      pushRow();
      if (text[i + 1] === '\n') {
        i += 1;
      }
      logicalRow += 1;
      rowStartLine = logicalRow;
    } else if (ch === '\n') {
      pushRow();
      logicalRow += 1;
      rowStartLine = logicalRow;
    } else {
      currentField += ch;
    }
  }

  if (inQuotes) {
    throw new SyncValidationError([
      {
        sheet: sheetName,
        row: rowStartLine,
        column: '<csv>',
        reason: 'Unterminated quoted field in CSV',
      },
    ]);
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    pushRow();
  }

  return records;
}

function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function stringifyCsv(headers: readonly string[], rows: readonly string[][]): string {
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];
  return `${lines.join('\n')}\n`;
}

function buildHeaderIndex(
  sheet: string,
  records: CsvRecord[],
  requiredHeaders: readonly string[],
): { headerMap: Map<string, number>; dataRows: CsvRecord[]; issues: SyncValidationIssue[] } {
  const issues: SyncValidationIssue[] = [];
  if (records.length === 0) {
    issues.push({
      sheet,
      row: 1,
      column: '<header>',
      reason: 'CSV is empty (missing header row)',
    });
    return { headerMap: new Map(), dataRows: [], issues };
  }

  const headerRow = records[0];
  const headerMap = new Map<string, number>();
  headerRow.values.forEach((rawHeader, idx) => {
    const normalized = rawHeader.trim();
    if (normalized.length > 0 && !headerMap.has(normalized)) {
      headerMap.set(normalized, idx);
    }
  });

  for (const required of requiredHeaders) {
    if (!headerMap.has(required)) {
      issues.push({
        sheet,
        row: headerRow.rowNumber,
        column: required,
        reason: `Missing required header column "${required}"`,
      });
    }
  }

  return {
    headerMap,
    dataRows: records.slice(1),
    issues,
  };
}

function getCell(row: CsvRecord, headerMap: Map<string, number>, column: string): string {
  const idx = headerMap.get(column);
  if (idx === undefined) return '';
  return (row.values[idx] ?? '').trim();
}

function parseNullableString(
  row: CsvRecord,
  headerMap: Map<string, number>,
  column: string,
): string | null {
  const value = getCell(row, headerMap, column);
  return value === '' ? null : value;
}

function parseNullableBoolean(
  sheet: string,
  row: CsvRecord,
  headerMap: Map<string, number>,
  column: string,
  issues: SyncValidationIssue[],
): boolean | null {
  const value = getCell(row, headerMap, column).toLowerCase();
  if (value === '') return null;
  if (value === 'true') return true;
  if (value === 'false') return false;
  issues.push({
    sheet,
    row: row.rowNumber,
    column,
    reason: `Invalid boolean "${getCell(row, headerMap, column)}" (expected "true", "false", or empty)`,
  });
  return null;
}

function parseRequiredBoolean(
  sheet: string,
  row: CsvRecord,
  headerMap: Map<string, number>,
  column: string,
  issues: SyncValidationIssue[],
): boolean | string {
  const raw = getCell(row, headerMap, column);
  const lower = raw.toLowerCase();
  if (lower === 'true') return true;
  if (lower === 'false') return false;
  issues.push({
    sheet,
    row: row.rowNumber,
    column,
    reason:
      raw === ''
        ? 'Required boolean value is missing (expected "true" or "false")'
        : `Invalid boolean "${raw}" (expected "true" or "false")`,
  });
  return raw;
}

function parseNullableNumber(
  sheet: string,
  row: CsvRecord,
  headerMap: Map<string, number>,
  column: string,
  issues: SyncValidationIssue[],
): number | null {
  const raw = getCell(row, headerMap, column);
  if (raw === '') return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    issues.push({
      sheet,
      row: row.rowNumber,
      column,
      reason: `Invalid number "${raw}"`,
    });
    return null;
  }
  return parsed;
}

function parseChangeLog(
  sheet: string,
  row: CsvRecord,
  headerMap: Map<string, number>,
  issues: SyncValidationIssue[],
): Array<{ date: string; summary_en: string; summary_ko: string }> {
  const raw = getCell(row, headerMap, 'change_log');
  if (raw === '') return [];

  const entries: Array<{ date: string; summary_en: string; summary_ko: string }> = [];
  const lines = raw.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed === '') return;
    const parts = trimmed.split('||').map((part) => part.trim());
    if (parts.length !== 3 || parts.some((part) => part === '')) {
      issues.push({
        sheet,
        row: row.rowNumber,
        column: 'change_log',
        reason: `Line ${idx + 1} must follow "YYYY-MM-DD || summary_en || summary_ko" (got "${trimmed}")`,
      });
      return;
    }
    entries.push({
      date: parts[0],
      summary_en: parts[1],
      summary_ko: parts[2],
    });
  });

  return entries;
}

function mapToolZodPathToLocation(
  pathSegments: ReadonlyArray<PropertyKey>,
  toolRows: readonly number[],
  planRowMap: ReadonlyMap<string, number>,
): { sheet: string; row: number | null; column: string } {
  if (pathSegments.length === 0 || typeof pathSegments[0] !== 'number') {
    return { sheet: 'tools', row: null, column: pathSegments.join('.') || '<root>' };
  }

  const toolIdx = pathSegments[0];
  const toolRow = toolRows[toolIdx] ?? null;
  const section = pathSegments[1];

  if (section === 'plans') {
    const planIdx = pathSegments[2];
    if (typeof planIdx !== 'number') {
      return { sheet: 'tools', row: toolRow, column: 'plans' };
    }
    const planRow = planRowMap.get(`${toolIdx}:${planIdx}`) ?? toolRow;
    const planField = pathSegments[3];

    if (
      planField === 'official_local_prices' &&
      typeof pathSegments[4] === 'string' &&
      typeof pathSegments[5] === 'string' &&
      typeof pathSegments[6] === 'string'
    ) {
      const region = pathSegments[4].toLowerCase();
      const platform = pathSegments[5];
      const field = pathSegments[6];
      return {
        sheet: 'plans',
        row: planRow,
        column: `${region}_${platform}_${field}`,
      };
    }

    return {
      sheet: 'plans',
      row: planRow,
      column: pathSegments.slice(3).map(String).join('.') || 'plans',
    };
  }

  if (section === 'api_breakeven_note' && typeof pathSegments[2] === 'string') {
    return { sheet: 'tools', row: toolRow, column: `api_breakeven_${pathSegments[2]}` };
  }
  if (section === 'context_window' && typeof pathSegments[2] === 'string') {
    return { sheet: 'tools', row: toolRow, column: `context_${pathSegments[2]}` };
  }
  if (section === 'privacy_opt_out' && typeof pathSegments[2] === 'string') {
    return { sheet: 'tools', row: toolRow, column: `privacy_${pathSegments[2]}` };
  }
  if (section === 'localization' && typeof pathSegments[2] === 'string') {
    return { sheet: 'tools', row: toolRow, column: `loc_${pathSegments[2]}` };
  }
  if (section === 'cancel_refund_difficulty' && typeof pathSegments[2] === 'string') {
    return { sheet: 'tools', row: toolRow, column: `cancel_${pathSegments[2]}` };
  }
  if (
    (section === 'free_limits' || section === 'paid_limits') &&
    typeof pathSegments[2] === 'string'
  ) {
    return { sheet: 'tools', row: toolRow, column: `${section}_${pathSegments[2]}` };
  }
  if (section === 'change_log') {
    return { sheet: 'tools', row: toolRow, column: 'change_log' };
  }

  return {
    sheet: 'tools',
    row: toolRow,
    column: pathSegments.slice(1).map(String).join('.') || '<row>',
  };
}

function mapZodIssuesToSyncIssues(
  error: z.ZodError,
  mapper: (pathSegments: ReadonlyArray<PropertyKey>) => {
    sheet: string;
    row: number | null;
    column: string;
  },
): SyncValidationIssue[] {
  return error.issues.map((issue) => {
    const loc = mapper(issue.path);
    return {
      sheet: loc.sheet,
      row: loc.row,
      column: loc.column,
      reason: issue.message,
    };
  });
}

export function buildToolsFromCsv(toolsCsvText: string, plansCsvText: string): Tool[] {
  const issues: SyncValidationIssue[] = [];

  const toolRecords = parseCsv(toolsCsvText, 'tools');
  const planRecords = parseCsv(plansCsvText, 'plans');

  const toolsTable = buildHeaderIndex('tools', toolRecords, TOOLS_CSV_HEADERS);
  const plansTable = buildHeaderIndex('plans', planRecords, PLANS_CSV_HEADERS);
  issues.push(...toolsTable.issues, ...plansTable.issues);

  if (issues.length > 0) {
    throw new SyncValidationError(issues, 'CSV header validation failed');
  }

  const toolsRaw: Array<Record<string, unknown>> = [];
  const toolRows: number[] = [];
  const toolIndexBySlug = new Map<string, number>();

  for (const row of toolsTable.dataRows) {
    const slug = getCell(row, toolsTable.headerMap, 'slug');
    const toolObj: Record<string, unknown> = {
      id: getCell(row, toolsTable.headerMap, 'id'),
      slug,
      name: getCell(row, toolsTable.headerMap, 'name'),
      category: getCell(row, toolsTable.headerMap, 'category'),
      plans: [],
      free_limits: {
        summary_en: parseNullableString(row, toolsTable.headerMap, 'free_limits_summary_en'),
        summary_ko: parseNullableString(row, toolsTable.headerMap, 'free_limits_summary_ko'),
        hard_cap_notes: parseNullableString(
          row,
          toolsTable.headerMap,
          'free_limits_hard_cap_notes',
        ),
        verification_status: getCell(row, toolsTable.headerMap, 'free_limits_verification_status'),
      },
      paid_limits: {
        summary_en: parseNullableString(row, toolsTable.headerMap, 'paid_limits_summary_en'),
        summary_ko: parseNullableString(row, toolsTable.headerMap, 'paid_limits_summary_ko'),
        hidden_limit_notes: parseNullableString(
          row,
          toolsTable.headerMap,
          'paid_limits_hidden_limit_notes',
        ),
        verification_status: getCell(row, toolsTable.headerMap, 'paid_limits_verification_status'),
      },
      api_breakeven_note: {
        summary_en: parseNullableString(row, toolsTable.headerMap, 'api_breakeven_summary_en'),
        summary_ko: parseNullableString(row, toolsTable.headerMap, 'api_breakeven_summary_ko'),
        verification_status: getCell(
          row,
          toolsTable.headerMap,
          'api_breakeven_verification_status',
        ),
      },
      context_window: {
        free_tokens: parseNullableNumber(
          'tools',
          row,
          toolsTable.headerMap,
          'context_free_tokens',
          issues,
        ),
        paid_tokens: parseNullableNumber(
          'tools',
          row,
          toolsTable.headerMap,
          'context_paid_tokens',
          issues,
        ),
        notes_en: parseNullableString(row, toolsTable.headerMap, 'context_notes_en'),
        notes_ko: parseNullableString(row, toolsTable.headerMap, 'context_notes_ko'),
        verification_status: getCell(row, toolsTable.headerMap, 'context_verification_status'),
      },
      privacy_opt_out: {
        training_opt_out_available: parseNullableBoolean(
          'tools',
          row,
          toolsTable.headerMap,
          'privacy_training_opt_out_available',
          issues,
        ),
        default_opt_in: parseNullableBoolean(
          'tools',
          row,
          toolsTable.headerMap,
          'privacy_default_opt_in',
          issues,
        ),
        notes_en: parseNullableString(row, toolsTable.headerMap, 'privacy_notes_en'),
        notes_ko: parseNullableString(row, toolsTable.headerMap, 'privacy_notes_ko'),
        verification_status: getCell(row, toolsTable.headerMap, 'privacy_verification_status'),
      },
      localization: {
        korean_ui: parseNullableBoolean('tools', row, toolsTable.headerMap, 'loc_korean_ui', issues),
        korean_quality_note: parseNullableString(
          row,
          toolsTable.headerMap,
          'loc_korean_quality_note',
        ),
        hwp_support: parseNullableBoolean(
          'tools',
          row,
          toolsTable.headerMap,
          'loc_hwp_support',
          issues,
        ),
        korean_corporate_card_support: parseNullableBoolean(
          'tools',
          row,
          toolsTable.headerMap,
          'loc_korean_corporate_card_support',
          issues,
        ),
        korean_tax_invoice_available: parseNullableBoolean(
          'tools',
          row,
          toolsTable.headerMap,
          'loc_korean_tax_invoice_available',
          issues,
        ),
        verification_status: getCell(row, toolsTable.headerMap, 'loc_verification_status'),
      },
      cancel_refund_difficulty: {
        rating: parseNullableString(row, toolsTable.headerMap, 'cancel_rating'),
        notes_en: parseNullableString(row, toolsTable.headerMap, 'cancel_notes_en'),
        notes_ko: parseNullableString(row, toolsTable.headerMap, 'cancel_notes_ko'),
        verification_status: getCell(row, toolsTable.headerMap, 'cancel_verification_status'),
      },
      monetization_type: getCell(row, toolsTable.headerMap, 'monetization_type'),
      last_verified: getCell(row, toolsTable.headerMap, 'last_verified'),
      verification_status: getCell(row, toolsTable.headerMap, 'verification_status'),
      source_url: getCell(row, toolsTable.headerMap, 'source_url'),
      affiliate_url: parseNullableString(row, toolsTable.headerMap, 'affiliate_url'),
      change_log: parseChangeLog('tools', row, toolsTable.headerMap, issues),
    };

    const toolIdx = toolsRaw.length;
    toolsRaw.push(toolObj);
    toolRows.push(row.rowNumber);
    if (slug && !toolIndexBySlug.has(slug)) {
      toolIndexBySlug.set(slug, toolIdx);
    }
  }

  const planRowMap = new Map<string, number>();

  for (const row of plansTable.dataRows) {
    const toolSlug = getCell(row, plansTable.headerMap, 'tool_slug');
    const toolIdx = toolIndexBySlug.get(toolSlug);
    if (toolIdx === undefined) {
      issues.push({
        sheet: 'plans',
        row: row.rowNumber,
        column: 'tool_slug',
        reason:
          toolSlug === ''
            ? 'Required tool_slug is missing'
            : `Unknown tool_slug "${toolSlug}" — not found in tools sheet`,
      });
      continue;
    }

    const officialLocalPrices: Record<
      string,
      Record<string, { amount: number | null; currency: string; vat_included: boolean | null }>
    > = {};

    for (const region of REGIONS) {
      const prefix = region.toLowerCase();
      const currency = REGION_CURRENCY[region];
      const platformEntries: Record<
        string,
        { amount: number | null; currency: string; vat_included: boolean | null }
      > = {};

      for (const platform of PLATFORMS) {
        const amountCol = `${prefix}_${platform}_amount`;
        const vatCol = `${prefix}_${platform}_vat_included`;
        platformEntries[platform] = {
          amount: parseNullableNumber('plans', row, plansTable.headerMap, amountCol, issues),
          currency,
          vat_included: parseNullableBoolean('plans', row, plansTable.headerMap, vatCol, issues),
        };
      }
      officialLocalPrices[region] = platformEntries;
    }

    const planObj = {
      plan_id: getCell(row, plansTable.headerMap, 'plan_id'),
      plan_name: getCell(row, plansTable.headerMap, 'plan_name'),
      billing_cycle: getCell(row, plansTable.headerMap, 'billing_cycle'),
      usd_base_price: parseNullableNumber(
        'plans',
        row,
        plansTable.headerMap,
        'usd_base_price',
        issues,
      ),
      usd_vat_included: parseNullableBoolean(
        'plans',
        row,
        plansTable.headerMap,
        'usd_vat_included',
        issues,
      ),
      official_local_prices: officialLocalPrices,
    };

    const toolPlans = toolsRaw[toolIdx].plans as Array<Record<string, unknown>>;
    const planIdx = toolPlans.length;
    toolPlans.push(planObj);
    planRowMap.set(`${toolIdx}:${planIdx}`, row.rowNumber);
  }

  if (issues.length > 0) {
    throw new SyncValidationError(issues, 'Tools/Plans CSV parsing failed');
  }

  const parsed = ToolsFileSchema.safeParse(toolsRaw);
  if (!parsed.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(parsed.error, (segments) =>
        mapToolZodPathToLocation(segments, toolRows, planRowMap),
      ),
      'Tools/Plans Zod schema validation failed',
    );
  }

  return parsed.data;
}

export function buildDiscountsFromCsv(
  discountsCsvText: string,
  tools: readonly Tool[],
): Discount[] {
  const issues: SyncValidationIssue[] = [];
  const records = parseCsv(discountsCsvText, 'discounts');
  const table = buildHeaderIndex('discounts', records, DISCOUNTS_CSV_HEADERS);
  issues.push(...table.issues);

  if (issues.length > 0) {
    throw new SyncValidationError(issues, 'Discounts CSV header validation failed');
  }

  const discountsRaw: Array<Record<string, unknown>> = [];
  const discountRows: number[] = [];

  for (const row of table.dataRows) {
    const planScopeRaw = getCell(row, table.headerMap, 'applicable_plan_ids');
    let applicablePlanIds: string[] | null = null;

    if (planScopeRaw === '') {
      issues.push({
        sheet: 'discounts',
        row: row.rowNumber,
        column: 'applicable_plan_ids',
        reason:
          'Required: enter "ALL" (all personal plans), "NONE" (org/B2B/API only), or pipe-separated plan_ids (e.g., "plan-a|plan-b")',
      });
    } else if (planScopeRaw.toUpperCase() === 'ALL') {
      applicablePlanIds = null;
    } else if (planScopeRaw.toUpperCase() === 'NONE') {
      applicablePlanIds = [];
    } else {
      const parts = planScopeRaw.split('|').map((part) => part.trim());
      if (parts.some((part) => part === '')) {
        issues.push({
          sheet: 'discounts',
          row: row.rowNumber,
          column: 'applicable_plan_ids',
          reason: `Invalid applicable_plan_ids "${planScopeRaw}" — empty segment found around "|"`,
        });
      } else {
        applicablePlanIds = parts;
      }
    }

    const regionsRaw = getCell(row, table.headerMap, 'regions');
    const regions =
      regionsRaw === ''
        ? []
        : regionsRaw
            .split('|')
            .map((part) => part.trim())
            .filter((part) => part !== '');

    const discountObj: Record<string, unknown> = {
      id: getCell(row, table.headerMap, 'id'),
      tool_slug: getCell(row, table.headerMap, 'tool_slug'),
      type: getCell(row, table.headerMap, 'type'),
      title_en: getCell(row, table.headerMap, 'title_en'),
      title_ko: getCell(row, table.headerMap, 'title_ko'),
      description_en: getCell(row, table.headerMap, 'description_en'),
      description_ko: getCell(row, table.headerMap, 'description_ko'),
      discount_kind: getCell(row, table.headerMap, 'discount_kind'),
      discount_value: parseNullableNumber(
        'discounts',
        row,
        table.headerMap,
        'discount_value',
        issues,
      ),
      currency: parseNullableString(row, table.headerMap, 'currency'),
      applicable_plan_ids: applicablePlanIds,
      stackable: parseRequiredBoolean('discounts', row, table.headerMap, 'stackable', issues),
      expires_at: parseNullableString(row, table.headerMap, 'expires_at'),
      regions,
      eligibility: getCell(row, table.headerMap, 'eligibility'),
      source_url: getCell(row, table.headerMap, 'source_url'),
      last_verified: getCell(row, table.headerMap, 'last_verified'),
      verification_status: getCell(row, table.headerMap, 'verification_status'),
    };

    discountsRaw.push(discountObj);
    discountRows.push(row.rowNumber);
  }

  if (issues.length > 0) {
    throw new SyncValidationError(issues, 'Discounts CSV parsing failed');
  }

  const parsed = DiscountsFileSchema.safeParse(discountsRaw);
  if (!parsed.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(parsed.error, (segments) => {
        const idx = typeof segments[0] === 'number' ? segments[0] : -1;
        const row = idx >= 0 ? (discountRows[idx] ?? null) : null;
        const column = segments.slice(1).map(String).join('.') || '<row>';
        return { sheet: 'discounts', row, column };
      }),
      'Discounts Zod schema validation failed',
    );
  }

  const crossRefIssues = validateDiscountCrossReferences(parsed.data, tools, discountRows);
  if (crossRefIssues.length > 0) {
    throw new SyncValidationError(crossRefIssues, 'Discounts cross-reference validation failed');
  }

  return parsed.data;
}

export function validateDiscountCrossReferences(
  discounts: readonly Discount[],
  tools: readonly Tool[],
  discountRows?: readonly number[],
): SyncValidationIssue[] {
  const validToolSlugs = new Set(tools.map((tool) => tool.slug));
  const validPlanIdsByToolSlug = new Map<string, ReadonlySet<string>>(
    tools.map((tool) => [tool.slug, new Set(tool.plans.map((plan) => plan.plan_id))]),
  );

  const issues: SyncValidationIssue[] = [];
  discounts.forEach((discount, idx) => {
    const row = discountRows?.[idx] ?? idx + 2;
    if (!validToolSlugs.has(discount.tool_slug)) {
      issues.push({
        sheet: 'discounts',
        row,
        column: 'tool_slug',
        reason: `Unknown tool_slug "${discount.tool_slug}" — not found in tools data`,
      });
      return;
    }

    if (discount.applicable_plan_ids !== null) {
      const validPlans = validPlanIdsByToolSlug.get(discount.tool_slug);
      discount.applicable_plan_ids.forEach((planId) => {
        if (!validPlans || !validPlans.has(planId)) {
          issues.push({
            sheet: 'discounts',
            row,
            column: 'applicable_plan_ids',
            reason: `Unknown plan_id "${planId}" for tool "${discount.tool_slug}" — not found in plans data`,
          });
        }
      });
    }
  });

  return issues;
}

export interface FxUpdateResult {
  fx: FxData;
  updated: boolean;
  warning: string | null;
}

export async function fetchUpdatedFx(
  existingFx: FxData,
  options: {
    fetchFn?: typeof fetch;
    timeoutMs?: number;
    url?: string;
    logger?: SyncLogger;
  } = {},
): Promise<FxUpdateResult> {
  const fetchFn = options.fetchFn ?? globalThis.fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_FX_TIMEOUT_MS;
  const url = options.url ?? FRANKFURTER_FX_URL;
  const logger = options.logger ?? defaultLogger;

  const fallback = (reason: string): FxUpdateResult => {
    const warning = `[FX Warning] Keeping existing fx.json (${existingFx.updated_at}): ${reason}`;
    logger.warn(warning);
    return { fx: existingFx, updated: false, warning };
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetchFn(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return fallback(`Network/timeout error calling Frankfurter API: ${message}`);
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    return fallback(`Frankfurter API returned HTTP ${response.status} ${response.statusText}`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return fallback(`Invalid JSON from Frankfurter API: ${message}`);
  }

  if (typeof payload !== 'object' || payload === null) {
    return fallback('Unexpected non-object payload from Frankfurter API');
  }

  const record = payload as Record<string, unknown>;
  if (record.base !== 'USD') {
    return fallback(`Unexpected base currency "${String(record.base)}" (expected "USD")`);
  }

  const dateResult = IsoDateSchema.safeParse(record.date);
  if (!dateResult.success) {
    return fallback(`Invalid date "${String(record.date)}" from Frankfurter API`);
  }

  if (typeof record.rates !== 'object' || record.rates === null) {
    return fallback('Missing rates object in Frankfurter API response');
  }

  const ratesRecord = record.rates as Record<string, unknown>;
  const symbols = ['KRW', 'EUR', 'JPY'] as const;
  const nextRates: Record<(typeof symbols)[number], number> = {
    KRW: 0,
    EUR: 0,
    JPY: 0,
  };

  for (const symbol of symbols) {
    const rawRate = ratesRecord[symbol];
    if (typeof rawRate !== 'number' || !Number.isFinite(rawRate) || rawRate <= 0) {
      return fallback(`Invalid ${symbol} rate (${String(rawRate)}) from Frankfurter API`);
    }

    const oldRate = existingFx.rates[symbol];
    if (typeof oldRate === 'number' && oldRate > 0) {
      const changeRatio = Math.abs(rawRate - oldRate) / oldRate;
      if (changeRatio > MAX_FX_DAILY_CHANGE_RATIO) {
        const pct = (changeRatio * 100).toFixed(2);
        return fallback(
          `Outlier detected for ${symbol}: ${oldRate} -> ${rawRate} (${pct}% change exceeds ${MAX_FX_DAILY_CHANGE_RATIO * 100}% limit)`,
        );
      }
    }

    nextRates[symbol] = rawRate;
  }

  const candidate: FxData = {
    ...existingFx,
    updated_at: dateResult.data,
    rates: nextRates,
    default_vat_rates: { ...existingFx.default_vat_rates },
  };

  const validated = FxSchema.safeParse(candidate);
  if (!validated.success) {
    return fallback(`Candidate fx.json failed schema validation: ${validated.error.message}`);
  }

  logger.info(
    `[FX] Updated rates for ${validated.data.updated_at}: KRW=${validated.data.rates.KRW}, EUR=${validated.data.rates.EUR}, JPY=${validated.data.rates.JPY}`,
  );
  return { fx: validated.data, updated: true, warning: null };
}

async function fetchTextWithTimeout(
  url: string,
  sheetName: string,
  fetchFn: typeof fetch,
  timeoutMs = DEFAULT_CSV_TIMEOUT_MS,
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(url, {
      method: 'GET',
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new SyncValidationError([
        {
          sheet: sheetName,
          row: null,
          column: '<url>',
          reason: `Failed to download CSV (HTTP ${res.status} ${res.statusText})`,
        },
      ]);
    }
    return await res.text();
  } catch (err) {
    if (err instanceof SyncValidationError) {
      throw err;
    }
    const message = err instanceof Error ? err.message : String(err);
    throw new SyncValidationError([
      {
        sheet: sheetName,
        row: null,
        column: '<url>',
        reason: `Network/timeout error downloading CSV: ${message}`,
      },
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function readJsonFile(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as unknown;
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  const dir = path.dirname(filePath);
  const randomSuffix = Math.random().toString(36).slice(2, 10);
  const tmpPath = path.join(dir, `${path.basename(filePath)}.tmp.${process.pid}.${randomSuffix}`);
  const content = `${JSON.stringify(data, null, 2)}\n`;
  try {
    fs.writeFileSync(tmpPath, content, 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) {
        fs.unlinkSync(tmpPath);
      }
    } catch {
      // Ignore cleanup error
    }
    throw err;
  }
}

export interface RunSyncOptions {
  dataDir?: string;
  fxOnly?: boolean;
  skipFx?: boolean;
  dryRun?: boolean;
  env?: NodeJS.ProcessEnv;
  toolsFile?: string;
  plansFile?: string;
  discountsFile?: string;
  fetchFn?: typeof fetch;
  fxTimeoutMs?: number;
  logger?: SyncLogger;
}

export interface RunSyncResult {
  tools: Tool[];
  discounts: Discount[];
  fx: FxData;
  fxUpdated: boolean;
  fxWarning: string | null;
  syncedSheets: boolean;
  wroteFiles: boolean;
}

export async function runSync(options: RunSyncOptions = {}): Promise<RunSyncResult> {
  const dataDir = options.dataDir ?? path.resolve(process.cwd(), 'src/data');
  const env = options.env ?? process.env;
  const fetchFn = options.fetchFn ?? globalThis.fetch;
  const logger = options.logger ?? defaultLogger;
  const fxOnly = Boolean(options.fxOnly);
  const skipFx = Boolean(options.skipFx);
  const dryRun = Boolean(options.dryRun);

  const toolsJsonPath = path.join(dataDir, 'tools.json');
  const discountsJsonPath = path.join(dataDir, 'discounts.json');
  const fxJsonPath = path.join(dataDir, 'fx.json');

  // Always load & validate existing fx.json first (needed for VAT preservation & outlier check)
  const existingFxParsed = FxSchema.safeParse(readJsonFile(fxJsonPath));
  if (!existingFxParsed.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(existingFxParsed.error, (segments) => ({
        sheet: 'fx.json',
        row: null,
        column: segments.map(String).join('.') || '<root>',
      })),
      'Existing src/data/fx.json failed schema validation',
    );
  }
  const existingFx = existingFxParsed.data;

  // Determine CSV sources
  const toolsFile = options.toolsFile;
  const plansFile = options.plansFile;
  const discountsFile = options.discountsFile;
  const toolsUrl = env.SHEETS_TOOLS_CSV_URL?.trim() || '';
  const plansUrl = env.SHEETS_PLANS_CSV_URL?.trim() || '';
  const discountsUrl = env.SHEETS_DISCOUNTS_CSV_URL?.trim() || '';

  const hasToolsSource = Boolean(toolsFile || toolsUrl);
  const hasPlansSource = Boolean(plansFile || plansUrl);
  const hasDiscountsSource = Boolean(discountsFile || discountsUrl);

  const shouldSyncSheets = !fxOnly && (hasToolsSource || hasPlansSource || hasDiscountsSource);

  let nextTools: Tool[];
  let nextDiscounts: Discount[];

  if (shouldSyncSheets) {
    if (hasToolsSource !== hasPlansSource) {
      throw new SyncValidationError(
        [
          {
            sheet: hasToolsSource ? 'plans' : 'tools',
            row: null,
            column: '<env>',
            reason:
              'SHEETS_TOOLS_CSV_URL and SHEETS_PLANS_CSV_URL (or --tools-file and --plans-file) must both be provided together',
          },
        ],
        'Incomplete sheet source configuration',
      );
    }

    if (hasToolsSource && hasPlansSource) {
      const toolsCsv = toolsFile
        ? fs.readFileSync(toolsFile, 'utf8')
        : await fetchTextWithTimeout(toolsUrl, 'tools', fetchFn);
      const plansCsv = plansFile
        ? fs.readFileSync(plansFile, 'utf8')
        : await fetchTextWithTimeout(plansUrl, 'plans', fetchFn);
      nextTools = buildToolsFromCsv(toolsCsv, plansCsv);
    } else {
      const existingToolsParsed = ToolsFileSchema.safeParse(readJsonFile(toolsJsonPath));
      if (!existingToolsParsed.success) {
        throw new SyncValidationError(
          mapZodIssuesToSyncIssues(existingToolsParsed.error, (segments) => ({
            sheet: 'tools.json',
            row: null,
            column: segments.map(String).join('.') || '<root>',
          })),
          'Existing src/data/tools.json failed schema validation',
        );
      }
      nextTools = existingToolsParsed.data;
    }

    if (hasDiscountsSource) {
      const discountsCsv = discountsFile
        ? fs.readFileSync(discountsFile, 'utf8')
        : await fetchTextWithTimeout(discountsUrl, 'discounts', fetchFn);
      nextDiscounts = buildDiscountsFromCsv(discountsCsv, nextTools);
    } else {
      const existingDiscountsParsed = DiscountsFileSchema.safeParse(
        readJsonFile(discountsJsonPath),
      );
      if (!existingDiscountsParsed.success) {
        throw new SyncValidationError(
          mapZodIssuesToSyncIssues(existingDiscountsParsed.error, (segments) => ({
            sheet: 'discounts.json',
            row: null,
            column: segments.map(String).join('.') || '<root>',
          })),
          'Existing src/data/discounts.json failed schema validation',
        );
      }
      const crossRefIssues = validateDiscountCrossReferences(
        existingDiscountsParsed.data,
        nextTools,
      );
      if (crossRefIssues.length > 0) {
        throw new SyncValidationError(
          crossRefIssues,
          'Existing discounts.json conflicts with synced tools/plans',
        );
      }
      nextDiscounts = existingDiscountsParsed.data;
    }
  } else {
    logger.info(
      fxOnly
        ? '[Sync] --fx-only mode: skipping Google Sheets CSV sync, validating existing JSON + updating FX.'
        : '[Sync] No SHEETS_* CSV URLs configured: skipping sheet sync, validating existing JSON + updating FX.',
    );

    const existingToolsParsed = ToolsFileSchema.safeParse(readJsonFile(toolsJsonPath));
    if (!existingToolsParsed.success) {
      throw new SyncValidationError(
        mapZodIssuesToSyncIssues(existingToolsParsed.error, (segments) => ({
          sheet: 'tools.json',
          row: null,
          column: segments.map(String).join('.') || '<root>',
        })),
        'Existing src/data/tools.json failed schema validation',
      );
    }
    nextTools = existingToolsParsed.data;

    const existingDiscountsParsed = DiscountsFileSchema.safeParse(readJsonFile(discountsJsonPath));
    if (!existingDiscountsParsed.success) {
      throw new SyncValidationError(
        mapZodIssuesToSyncIssues(existingDiscountsParsed.error, (segments) => ({
          sheet: 'discounts.json',
          row: null,
          column: segments.map(String).join('.') || '<root>',
        })),
        'Existing src/data/discounts.json failed schema validation',
      );
    }
    const crossRefIssues = validateDiscountCrossReferences(existingDiscountsParsed.data, nextTools);
    if (crossRefIssues.length > 0) {
      throw new SyncValidationError(
        crossRefIssues,
        'Existing discounts.json failed cross-reference validation',
      );
    }
    nextDiscounts = existingDiscountsParsed.data;
  }

  let fxResult: FxUpdateResult;
  if (skipFx) {
    fxResult = { fx: existingFx, updated: false, warning: null };
  } else {
    fxResult = await fetchUpdatedFx(existingFx, {
      fetchFn,
      timeoutMs: options.fxTimeoutMs,
      logger,
    });
  }

  // Final strict validation before atomic writes
  const finalToolsCheck = ToolsFileSchema.safeParse(nextTools);
  if (!finalToolsCheck.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(finalToolsCheck.error, (segments) => ({
        sheet: 'tools.json',
        row: null,
        column: segments.map(String).join('.') || '<root>',
      })),
      'Final tools.json validation failed',
    );
  }
  const finalDiscountsCheck = DiscountsFileSchema.safeParse(nextDiscounts);
  if (!finalDiscountsCheck.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(finalDiscountsCheck.error, (segments) => ({
        sheet: 'discounts.json',
        row: null,
        column: segments.map(String).join('.') || '<root>',
      })),
      'Final discounts.json validation failed',
    );
  }
  const finalFxCheck = FxSchema.safeParse(fxResult.fx);
  if (!finalFxCheck.success) {
    throw new SyncValidationError(
      mapZodIssuesToSyncIssues(finalFxCheck.error, (segments) => ({
        sheet: 'fx.json',
        row: null,
        column: segments.map(String).join('.') || '<root>',
      })),
      'Final fx.json validation failed',
    );
  }

  if (dryRun) {
    logger.info(
      `[Sync] Dry-run succeeded (${nextTools.length} tools, ${nextDiscounts.length} discounts, fx=${finalFxCheck.data.updated_at}). No files written.`,
    );
    return {
      tools: finalToolsCheck.data,
      discounts: finalDiscountsCheck.data,
      fx: finalFxCheck.data,
      fxUpdated: fxResult.updated,
      fxWarning: fxResult.warning,
      syncedSheets: shouldSyncSheets,
      wroteFiles: false,
    };
  }

  // Atomic file replacement (only reached when ALL validations passed)
  if (shouldSyncSheets && hasToolsSource && hasPlansSource) {
    writeJsonAtomic(toolsJsonPath, finalToolsCheck.data);
  }
  if (shouldSyncSheets && hasDiscountsSource) {
    writeJsonAtomic(discountsJsonPath, finalDiscountsCheck.data);
  }
  if (fxResult.updated) {
    writeJsonAtomic(fxJsonPath, finalFxCheck.data);
  }

  logger.info(
    `[Sync] Completed (${nextTools.length} tools, ${nextDiscounts.length} discounts, fxUpdated=${fxResult.updated}).`,
  );

  return {
    tools: finalToolsCheck.data,
    discounts: finalDiscountsCheck.data,
    fx: finalFxCheck.data,
    fxUpdated: fxResult.updated,
    fxWarning: fxResult.warning,
    syncedSheets: shouldSyncSheets,
    wroteFiles:
      (shouldSyncSheets && (hasToolsSource || hasDiscountsSource)) || fxResult.updated,
  };
}

function parseCliArgs(argv: readonly string[]): RunSyncOptions {
  const opts: RunSyncOptions = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--fx-only') {
      opts.fxOnly = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--skip-fx') {
      opts.skipFx = true;
    } else if (arg === '--tools-file') {
      opts.toolsFile = argv[++i];
    } else if (arg === '--plans-file') {
      opts.plansFile = argv[++i];
    } else if (arg === '--discounts-file') {
      opts.discountsFile = argv[++i];
    } else if (arg === '--data-dir') {
      opts.dataDir = argv[++i];
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return opts;
}

const isMain = process.argv[1]
  ? pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
  : false;

if (isMain) {
  try {
    const cliOptions = parseCliArgs(process.argv.slice(2));
    await runSync(cliOptions);
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

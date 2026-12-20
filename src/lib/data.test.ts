import { describe, expect, it } from 'vitest';
import {
  DataValidationError,
  loadAllData,
  parseDiscountsData,
  parseFxData,
  parseToolsData,
} from './data';
import toolsRaw from '../data/tools.json';

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

describe('SSOT Zod schema validation and fail-fast loader', () => {
  it('loads and validates the real 2026-12-20 verified SSOT JSON files', () => {
    const data = loadAllData();
    expect(data.tools.map((tool) => tool.slug)).toEqual([
      'chatgpt',
      'claude',
      'gemini',
      'perplexity',
      'grok',
    ]);
    expect(data.tools.every((tool) => tool.verification_status === 'verified')).toBe(true);
    expect(
      data.tools.every(
        (tool) => tool.change_log.length >= 1 && tool.change_log[0].date === '2026-12-20',
      ),
    ).toBe(true);
    expect(data.discounts).toHaveLength(8);
    expect(
      data.discounts.filter((discount) => discount.verification_status === 'verified'),
    ).toHaveLength(6);
    expect(
      data.discounts.filter(
        (discount) =>
          discount.verification_status === 'pending' && discount.type === 'telecom_kr',
      ),
    ).toHaveLength(2);
    const byId = new Map(data.discounts.map((d) => [d.id, d]));
    expect(byId.get('chatgpt-nonprofit-75')?.applicable_plan_ids).toEqual([]);
    expect(byId.get('chatgpt-teachers-us-free')?.applicable_plan_ids).toEqual([]);
    expect(byId.get('perplexity-startups-credit')?.applicable_plan_ids).toEqual([]);
    expect(byId.get('gemini-student-us-pro-1yr')?.applicable_plan_ids).toEqual([
      'gemini-ai-pro-monthly',
      'gemini-ai-pro-annual',
    ]);
    expect(byId.get('gemini-student-global-plus-1yr')?.applicable_plan_ids).toEqual([
      'gemini-ai-plus-monthly',
    ]);
    expect(byId.get('perplexity-education-pro-50')?.applicable_plan_ids).toEqual([
      'perplexity-pro-monthly',
    ]);
    expect(data.fx.base_currency).toBe('USD');
    expect(data.fx.updated_at).toBe('2026-12-18');
    expect(data.fx.verification_status).toBe('verified');
    expect(data.fx.rates.KRW).toBe(1345.54);
  });

  it('rejects tools.json when usd_base_price is set without usd_vat_included', () => {
    const sample = cloneJson(toolsRaw) as Array<Record<string, unknown>>;
    const plans = sample[0].plans as Array<Record<string, unknown>>;
    plans[0].usd_base_price = 20;
    plans[0].usd_vat_included = null;

    expect(() => parseToolsData(sample)).toThrow(DataValidationError);
    try {
      parseToolsData(sample);
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/tools.json');
      expect(message).toContain('[0].plans[0].usd_vat_included');
    }
  });

  it('rejects tools.json when official_local_prices amount is set without vat_included', () => {
    const sample = cloneJson(toolsRaw) as Array<{
      plans: Array<{
        official_local_prices: { KR: { web: { amount: number | null; vat_included: boolean | null } } };
      }>;
    }>;
    sample[0].plans[0].official_local_prices.KR.web.amount = 29000;
    sample[0].plans[0].official_local_prices.KR.web.vat_included = null;

    try {
      parseToolsData(sample);
      expect.unreachable('Expected parseToolsData to throw');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/tools.json');
      expect(message).toContain('[0].plans[0].official_local_prices.KR.web.vat_included');
    }
  });

  it('rejects unexpected fx_converted_prices key injected into a plan', () => {
    const sample = cloneJson(toolsRaw) as Array<{
      plans: Array<Record<string, unknown>>;
    }>;
    sample[0].plans[0].fx_converted_prices = { KRW: 28000 };

    try {
      parseToolsData(sample);
      expect.unreachable('Expected parseToolsData to throw');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/tools.json');
      expect(message).toContain('[0].plans[0]');
      expect(message).toContain('fx_converted_prices');
    }
  });

  it('rejects invalid billing_cycle and invalid calendar date in tools.json', () => {
    const sample = cloneJson(toolsRaw) as Array<{
      last_verified: string;
      plans: Array<{ billing_cycle: string }>;
    }>;
    sample[0].plans[0].billing_cycle = 'weekly';
    sample[0].last_verified = '2026-02-30';

    try {
      parseToolsData(sample);
      expect.unreachable('Expected parseToolsData to throw');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/tools.json');
      expect(message).toContain('[0].plans[0].billing_cycle');
      expect(message).toContain('[0].last_verified');
    }
  });

  it('accepts a valid pending discount and rejects percent > 100 or unknown tool_slug', () => {
    const validSlugs = new Set(['chatgpt', 'claude']);
    const validDiscount = {
      id: 'sample-student-pending',
      tool_slug: 'chatgpt',
      type: 'student',
      title_en: 'Sample student offer',
      title_ko: '학생 할인 샘플',
      description_en: 'Pending verification placeholder.',
      description_ko: '검증 대기 스켈레톤 항목.',
      discount_kind: 'percent',
      discount_value: null,
      currency: null,
      applicable_plan_ids: null,
      stackable: false,
      expires_at: null,
      regions: ['GLOBAL'],
      eligibility: 'Pending verification',
      source_url: 'https://openai.com/chatgpt/pricing/',
      last_verified: '2026-12-20',
      verification_status: 'pending',
    };

    expect(parseDiscountsData([validDiscount], validSlugs)).toHaveLength(1);

    try {
      parseDiscountsData([{ ...validDiscount, discount_value: 150 }], validSlugs);
      expect.unreachable('Expected parseDiscountsData to throw for percent > 100');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/discounts.json');
      expect(message).toContain('[0].discount_value');
    }

    try {
      parseDiscountsData([{ ...validDiscount, tool_slug: 'nonexistent-tool' }], validSlugs);
      expect.unreachable('Expected parseDiscountsData to throw for unknown tool_slug');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/discounts.json');
      expect(message).toContain('[0].tool_slug');
    }

    const validPlansByTool = new Map<string, ReadonlySet<string>>([
      ['chatgpt', new Set(['chatgpt-plus-monthly'])],
      ['claude', new Set(['claude-pro-monthly'])],
    ]);
    expect(
      parseDiscountsData(
        [{ ...validDiscount, applicable_plan_ids: ['chatgpt-plus-monthly'] }],
        validSlugs,
        'src/data/discounts.json',
        validPlansByTool,
      ),
    ).toHaveLength(1);

    try {
      parseDiscountsData(
        [{ ...validDiscount, applicable_plan_ids: ['nonexistent-plan'] }],
        validSlugs,
        'src/data/discounts.json',
        validPlansByTool,
      );
      expect.unreachable('Expected parseDiscountsData to throw for unknown plan_id');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/discounts.json');
      expect(message).toContain('[0].applicable_plan_ids[0]');
    }
  });

  it('rejects fx.json when verification_status is verified with null rates', () => {
    const badFx = {
      base_currency: 'USD',
      updated_at: '2026-12-20',
      verification_status: 'verified',
      rates: { KRW: null, EUR: 0.9, JPY: 150 },
      default_vat_rates: { US: 0, KR: 0.1, EU: 0.2, JP: 0.1 },
    };

    try {
      parseFxData(badFx);
      expect.unreachable('Expected parseFxData to throw');
    } catch (err) {
      expect(err).toBeInstanceOf(DataValidationError);
      const message = (err as Error).message;
      expect(message).toContain('src/data/fx.json');
      expect(message).toContain('rates.KRW');
    }
  });
});

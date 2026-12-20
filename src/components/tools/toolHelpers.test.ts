import { describe, expect, it } from 'vitest';
import type { FxData } from '../../schemas/fx';
import type { Tool } from '../../schemas/tool';
import {
  buildToolPlanPricingMatrix,
  extractVisibleVerifiedOffers,
  formatTokenCount,
  resolveToolLinkState,
  sortChangeLogDescending,
} from './toolHelpers';

const makeTool = (overrides: Partial<Tool> = {}): Tool => ({
  id: 'chatgpt',
  slug: 'chatgpt',
  name: 'ChatGPT',
  category: 'general_assistant',
  plans: [
    {
      plan_id: 'plus-monthly',
      plan_name: 'Plus',
      billing_cycle: 'monthly',
      usd_base_price: 20,
      usd_vat_included: false,
      official_local_prices: {
        US: { web: { amount: 20, currency: 'USD', vat_included: false } },
        KR: { web: { amount: 29000, currency: 'KRW', vat_included: true } },
        EU: { web: { amount: null, currency: 'EUR', vat_included: null } },
        JP: { web: { amount: null, currency: 'JPY', vat_included: null } },
      },
    },
  ],
  free_limits: {
    summary_en: null,
    summary_ko: null,
    hard_cap_notes: null,
    verification_status: 'pending',
  },
  paid_limits: {
    summary_en: null,
    summary_ko: null,
    hidden_limit_notes: null,
    verification_status: 'pending',
  },
  api_breakeven_note: {
    summary_en: null,
    summary_ko: null,
    verification_status: 'pending',
  },
  context_window: {
    free_tokens: null,
    paid_tokens: null,
    notes_en: null,
    notes_ko: null,
    verification_status: 'pending',
  },
  privacy_opt_out: {
    training_opt_out_available: null,
    default_opt_in: null,
    notes_en: null,
    notes_ko: null,
    verification_status: 'pending',
  },
  localization: {
    korean_ui: null,
    korean_quality_note: null,
    hwp_support: null,
    korean_corporate_card_support: null,
    korean_tax_invoice_available: null,
    verification_status: 'pending',
  },
  cancel_refund_difficulty: {
    rating: null,
    notes_en: null,
    notes_ko: null,
    verification_status: 'pending',
  },
  monetization_type: 'traffic_only',
  last_verified: '2026-12-20',
  verification_status: 'verified',
  source_url: 'https://openai.com/chatgpt/pricing/',
  affiliate_url: null,
  change_log: [
    { date: '2026-10-01', summary_en: 'Older', summary_ko: '이전' },
    { date: '2026-12-20', summary_en: 'Newest', summary_ko: '최신' },
    { date: '2026-11-15', summary_en: 'Middle', summary_ko: '중간' },
  ],
  ...overrides,
});

const sampleFx: FxData = {
  base_currency: 'USD',
  updated_at: '2026-12-20',
  verification_status: 'verified',
  rates: { KRW: 1400, EUR: 0.9, JPY: 150 },
  default_vat_rates: { US: 0, KR: 0.1, EU: 0.2, JP: 0.1 },
};

describe('toolHelpers', () => {
  it('resolves traffic_only and affiliate link states strictly', () => {
    const trafficOnly = resolveToolLinkState({
      monetization_type: 'traffic_only',
      source_url: 'https://openai.com/chatgpt/pricing/',
      affiliate_url: null,
    });
    expect(trafficOnly).toEqual({
      isAffiliate: false,
      href: 'https://openai.com/chatgpt/pricing/',
      rel: 'noopener noreferrer',
      officialUrl: 'https://openai.com/chatgpt/pricing/',
    });

    const affiliate = resolveToolLinkState({
      monetization_type: 'affiliate',
      source_url: 'https://example.com/pricing',
      affiliate_url: 'https://partner.example.com/?ref=abc',
    });
    expect(affiliate).toEqual({
      isAffiliate: true,
      href: 'https://partner.example.com/?ref=abc',
      rel: 'noopener noreferrer sponsored',
      officialUrl: 'https://example.com/pricing',
    });

    const affiliateWithoutUrl = resolveToolLinkState({
      monetization_type: 'affiliate',
      source_url: 'https://example.com/pricing',
      affiliate_url: null,
    });
    expect(affiliateWithoutUrl.isAffiliate).toBe(false);
    expect(affiliateWithoutUrl.href).toBe('https://example.com/pricing');
    expect(affiliateWithoutUrl.rel).toBe('noopener noreferrer');
  });

  it('returns empty offers for pending tools or null prices', () => {
    const pendingTool = makeTool({ verification_status: 'pending' });
    expect(extractVisibleVerifiedOffers(pendingTool, 'en')).toEqual([]);
    expect(extractVisibleVerifiedOffers(pendingTool, 'ko')).toEqual([]);

    const verifiedNullPrices = makeTool({
      verification_status: 'verified',
      plans: [
        {
          plan_id: 'null-plan',
          plan_name: 'Pending Verification',
          billing_cycle: 'monthly',
          usd_base_price: null,
          usd_vat_included: null,
          official_local_prices: {
            US: { web: { amount: null, currency: 'USD', vat_included: null } },
            KR: { web: { amount: null, currency: 'KRW', vat_included: null } },
          },
        },
      ],
    });
    expect(extractVisibleVerifiedOffers(verifiedNullPrices, 'en')).toEqual([]);
    expect(extractVisibleVerifiedOffers(verifiedNullPrices, 'ko')).toEqual([]);
  });

  it('extracts verified locale-matched Offer objects matching visible official prices', () => {
    const verifiedTool = makeTool({});
    const enOffers = extractVisibleVerifiedOffers(verifiedTool, 'en');
    expect(enOffers).toHaveLength(1);
    expect(enOffers[0]).toMatchObject({
      '@type': 'Offer',
      price: 20,
      priceCurrency: 'USD',
    });

    const koOffers = extractVisibleVerifiedOffers(verifiedTool, 'ko');
    expect(koOffers).toHaveLength(1);
    expect(koOffers[0]).toMatchObject({
      '@type': 'Offer',
      price: 29000,
      priceCurrency: 'KRW',
    });
  });

  it('separates official local prices from FX estimates in tool pricing matrix', () => {
    const matrix = buildToolPlanPricingMatrix(makeTool({}), sampleFx, '2026-12-20');
    expect(matrix.US[0].officialWeb?.amount).toBe(20);
    expect(matrix.US[0].fxEstimateWeb).toBeNull();
    expect(matrix.KR[0].officialWeb?.amount).toBe(29000);
    expect(matrix.KR[0].fxEstimateWeb).toBeNull();
    expect(matrix.EU[0].officialWeb).toBeNull();
    expect(matrix.EU[0].fxEstimateWeb?.amount).toBe(18);
    expect(matrix.EU[0].fxEstimateWeb?.currency).toBe('EUR');
    expect(matrix.JP[0].officialWeb).toBeNull();
    expect(matrix.JP[0].fxEstimateWeb?.amount).toBe(3000);
    expect(matrix.JP[0].fxEstimateWeb?.currency).toBe('JPY');
  });

  it('sorts change_log entries descending without mutating input', () => {
    const tool = makeTool({});
    const sorted = sortChangeLogDescending(tool.change_log);
    expect(sorted.map((e) => e.date)).toEqual(['2026-12-20', '2026-11-15', '2026-10-01']);
    expect(tool.change_log.map((e) => e.date)).toEqual(['2026-10-01', '2026-12-20', '2026-11-15']);
  });

  it('formats token counts cleanly', () => {
    expect(formatTokenCount(null, 'en')).toBeNull();
    expect(formatTokenCount(128000, 'en')).toBe('128K');
    expect(formatTokenCount(1000000, 'ko')).toBe('1M');
    expect(formatTokenCount(2500000, 'en')).toBe('2.5M');
  });
});

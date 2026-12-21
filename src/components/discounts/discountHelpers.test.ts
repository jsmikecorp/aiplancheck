import { describe, expect, it } from 'vitest';
import type { Discount } from '../../schemas/discount';
import type { FxData } from '../../schemas/fx';
import type { Tool } from '../../schemas/tool';
import {
  buildRegionalPricingRows,
  formatDiscountBadgeValue,
  isExpiredAtIsoDate,
  matchesDiscountFilterTab,
  matchKoreanChannel,
  sortDiscountsByMode,
} from './discountHelpers';

const makeDiscount = (overrides: Partial<Discount>): Discount => ({
  id: 'd-1',
  tool_slug: 'chatgpt',
  type: 'student',
  title_en: 'Test Offer',
  title_ko: '테스트 할인',
  description_en: 'Desc',
  description_ko: '설명',
  discount_kind: 'percent',
  discount_value: 20,
  currency: null,
  applicable_plan_ids: null,
  stackable: false,
  expires_at: '2026-12-31',
  regions: ['GLOBAL'],
  eligibility: 'Verified student',
  source_url: 'https://example.com/offer',
  last_verified: '2026-12-20',
  verification_status: 'verified',
  ...overrides,
});

const sampleFx: FxData = {
  base_currency: 'USD',
  updated_at: '2026-12-20',
  verification_status: 'verified',
  rates: { KRW: 1400, EUR: 0.9, JPY: 150 },
  default_vat_rates: { US: 0, KR: 0.1, EU: 0.2, JP: 0.1 },
};

const makeTool = (overrides: Partial<Tool>): Tool => ({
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
  change_log: [],
  ...overrides,
});

describe('discountHelpers', () => {
  it('filters correctly across all 7 tabs including grouped kr_partner', () => {
    expect(matchesDiscountFilterTab({ type: 'student' }, 'all')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'student' }, 'student')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'educator' }, 'educator')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'nonprofit' }, 'nonprofit')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'startup' }, 'startup')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'telecom_kr' }, 'kr_partner')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'card_kr' }, 'kr_partner')).toBe(true);
    expect(matchesDiscountFilterTab({ type: 'student' }, 'kr_partner')).toBe(false);
    expect(matchesDiscountFilterTab({ type: 'regional' }, 'kr_partner')).toBe(false);
    expect(matchesDiscountFilterTab({ type: 'regional' }, 'regional')).toBe(true);
  });

  it('sorts by expiring_soon (ongoing last) and by_tool (canonical order then expiration)', () => {
    const items: Discount[] = [
      makeDiscount({ id: 'g-perm', tool_slug: 'gemini', expires_at: null }),
      makeDiscount({ id: 'c-late', tool_slug: 'chatgpt', expires_at: '2027-01-15' }),
      makeDiscount({ id: 'cl-soon', tool_slug: 'claude', expires_at: '2026-12-22' }),
      makeDiscount({ id: 'c-perm', tool_slug: 'chatgpt', expires_at: null }),
      makeDiscount({ id: 'c-soon', tool_slug: 'chatgpt', expires_at: '2026-12-25' }),
    ];

    const byExp = sortDiscountsByMode(items, 'expiring_soon');
    expect(byExp.map((d) => d.id)).toEqual(['cl-soon', 'c-soon', 'c-late', 'c-perm', 'g-perm']);

    const byTool = sortDiscountsByMode(items, 'by_tool');
    expect(byTool.map((d) => d.id)).toEqual(['c-soon', 'c-late', 'c-perm', 'g-perm', 'cl-soon']);
  });

  it('evaluates runtime expiration strictly and inclusively on expiry day', () => {
    expect(isExpiredAtIsoDate(null, '2026-12-20')).toBe(false);
    expect(isExpiredAtIsoDate('2026-12-20', '2026-12-20')).toBe(false);
    expect(isExpiredAtIsoDate('2026-12-21', '2026-12-20')).toBe(false);
    expect(isExpiredAtIsoDate('2026-12-19', '2026-12-20')).toBe(true);
  });

  it('formats verified discount badges and returns null for pending/null values', () => {
    expect(
      formatDiscountBadgeValue(
        makeDiscount({ verification_status: 'pending', discount_value: null }),
        'ko',
      ),
    ).toBeNull();
    expect(
      formatDiscountBadgeValue(makeDiscount({ discount_kind: 'percent', discount_value: 25 }), 'en'),
    ).toBe('25% OFF');
    expect(
      formatDiscountBadgeValue(
        makeDiscount({ discount_kind: 'free_months', discount_value: 2 }),
        'ko',
      ),
    ).toBe('2개월 무료');
    expect(
      formatDiscountBadgeValue(
        makeDiscount({ discount_kind: 'credit', discount_value: 500, currency: 'USD' }),
        'en',
      ),
    ).toBe('$500.00 credit');
    expect(
      formatDiscountBadgeValue(
        makeDiscount({ discount_kind: 'fixed_amount', discount_value: 10000, currency: 'KRW' }),
        'ko',
      ),
    ).toBe('₩10,000 할인');
  });

  it('maps Korean telecom and card offers to their monitored channels', () => {
    expect(
      matchKoreanChannel(makeDiscount({ type: 'telecom_kr', title_ko: 'SKT T우주 구독 할인' })),
    ).toBe('skt_t_universe');
    expect(
      matchKoreanChannel(
        makeDiscount({
          type: 'telecom_kr',
          title_ko: 'SKT 에이닷(A.) Perplexity Pro 12개월 무료 제휴',
          title_en: 'SKT A. (Adot) Perplexity Pro 12-Month Free Partner Offer',
          eligibility: 'SKT 모바일 회선 이용자 대상 에이닷(A.) 앱 연동 시',
          description_ko: 'SKT 에이닷(A.) 앱 연동 혜택',
          description_en: 'SKT A. (Adot) app partner benefit',
        }),
      ),
    ).toBeNull();
    expect(
      matchKoreanChannel(makeDiscount({ type: 'telecom_kr', title_ko: 'KT 콘텐츠페이 제휴' })),
    ).toBe('kt_content_pay');
    expect(
      matchKoreanChannel(makeDiscount({ type: 'telecom_kr', title_ko: 'LG U+ 유독 패키지' })),
    ).toBe('lgu_udok');
    expect(
      matchKoreanChannel(makeDiscount({ type: 'card_kr', title_ko: 'AI 할인카드 캐시백' })),
    ).toBe('ai_cards');
  });

  it('separates official local prices from FX fallback estimates in regional rows', () => {
    const tool = makeTool({});
    const rows = buildRegionalPricingRows([tool], sampleFx, '2026-12-20');
    expect(rows).toHaveLength(1);
    const row = rows[0];

    expect(row.cells.US.officialWeb?.amount).toBe(20);
    expect(row.cells.US.fxFallbackWeb).toBeNull();
    expect(row.cells.KR.officialWeb?.amount).toBe(29000);
    expect(row.cells.KR.officialWeb?.vat_included).toBe(true);
    expect(row.cells.KR.fxFallbackWeb).toBeNull();

    // EU & JP have null official prices, so FX fallback is stored separately (never in officialWeb)
    expect(row.cells.EU.officialWeb).toBeNull();
    expect(row.cells.EU.fxFallbackWeb?.currency).toBe('EUR');
    expect(row.cells.EU.fxFallbackWeb?.amount).toBe(18);
    expect(row.cells.JP.officialWeb).toBeNull();
    expect(row.cells.JP.fxFallbackWeb?.currency).toBe('JPY');
    expect(row.cells.JP.fxFallbackWeb?.amount).toBe(3000);
  });

  it('marks cells as pending when both official prices and FX rates are unavailable', () => {
    const pendingFx: FxData = {
      base_currency: 'USD',
      updated_at: '2026-12-20',
      verification_status: 'pending',
      rates: { KRW: null, EUR: null, JPY: null },
      default_vat_rates: { US: null, KR: null, EU: null, JP: null },
    };
    const pendingTool = makeTool({
      plans: [
        {
          plan_id: 'pending-plan',
          plan_name: 'Pending Verification',
          billing_cycle: 'monthly',
          usd_base_price: null,
          usd_vat_included: null,
          official_local_prices: {
            US: { web: { amount: null, currency: 'USD', vat_included: null } },
            KR: { web: { amount: null, currency: 'KRW', vat_included: null } },
            EU: { web: { amount: null, currency: 'EUR', vat_included: null } },
            JP: { web: { amount: null, currency: 'JPY', vat_included: null } },
          },
        },
      ],
    });

    const [row] = buildRegionalPricingRows([pendingTool], pendingFx, '2026-12-20');
    expect(row.cells.US.isPending).toBe(true);
    expect(row.cells.KR.isPending).toBe(true);
    expect(row.cells.EU.isPending).toBe(true);
    expect(row.cells.JP.isPending).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { assertValidIsoDate } from '../../lib/discounts';
import { loadAllData } from '../../lib/data';
import type { Discount } from '../../schemas/discount';
import type { FxData } from '../../schemas/fx';
import type { Tool } from '../../schemas/tool';
import {
  evaluateCalculatorSelection,
  formatCurrencyAmount,
  formatPercent,
  formatSignedCurrencyDiff,
  formatTokenCount,
  getTodayIsoDate,
  groupToolPlanTiers,
  orderCoreTools,
  parseCompareQueryParams,
  resolvePlanIdForCycle,
} from './compareHelpers';

const VERIFIED_FX: FxData = {
  base_currency: 'USD',
  updated_at: '2026-12-20',
  verification_status: 'verified',
  rates: {
    KRW: 1400,
    EUR: 0.9,
    JPY: 150,
  },
  default_vat_rates: {
    US: 0,
    KR: 0.1,
    EU: 0.2,
    JP: 0.1,
  },
};

function makeVerifiedToolFixture(): Tool {
  return {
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
          US: {
            web: { amount: 20, currency: 'USD', vat_included: false },
            ios: { amount: 20, currency: 'USD', vat_included: false },
            android: { amount: null, currency: 'USD', vat_included: null },
          },
          KR: {
            web: { amount: null, currency: 'KRW', vat_included: null },
            ios: { amount: 30000, currency: 'KRW', vat_included: true },
            android: { amount: null, currency: 'KRW', vat_included: null },
          },
        },
      },
      {
        plan_id: 'plus-annual',
        plan_name: 'Plus',
        billing_cycle: 'annual',
        usd_base_price: 200,
        usd_vat_included: false,
        official_local_prices: {
          US: {
            web: { amount: 200, currency: 'USD', vat_included: false },
          },
        },
      },
    ],
    free_limits: {
      summary_en: 'Limited free tier',
      summary_ko: '제한된 무료 플랜',
      hard_cap_notes: null,
      verification_status: 'verified',
    },
    paid_limits: {
      summary_en: 'Higher rolling cap',
      summary_ko: '상위 롤링 한도',
      hidden_limit_notes: null,
      verification_status: 'verified',
    },
    api_breakeven_note: {
      summary_en: null,
      summary_ko: null,
      verification_status: 'pending',
    },
    context_window: {
      free_tokens: 32000,
      paid_tokens: 128000,
      notes_en: null,
      notes_ko: null,
      verification_status: 'verified',
    },
    privacy_opt_out: {
      training_opt_out_available: true,
      default_opt_in: true,
      notes_en: null,
      notes_ko: null,
      verification_status: 'verified',
    },
    localization: {
      korean_ui: true,
      korean_quality_note: 'Good',
      hwp_support: null,
      korean_corporate_card_support: true,
      korean_tax_invoice_available: false,
      verification_status: 'verified',
    },
    cancel_refund_difficulty: {
      rating: 'easy',
      notes_en: null,
      notes_ko: null,
      verification_status: 'verified',
    },
    monetization_type: 'traffic_only',
    last_verified: '2026-12-20',
    verification_status: 'verified',
    source_url: 'https://example.com/pricing',
    affiliate_url: null,
    change_log: [],
  };
}

function makeDiscountFixture(overrides: Partial<Discount> = {}): Discount {
  return {
    id: 'disc-base',
    tool_slug: 'chatgpt',
    type: 'student',
    title_en: 'Student 10% Off',
    title_ko: '학생 10% 할인',
    description_en: 'Student promo',
    description_ko: '학생 프로모션',
    discount_kind: 'percent',
    discount_value: 10,
    currency: null,
    applicable_plan_ids: null,
    stackable: false,
    expires_at: '2026-12-31',
    regions: ['GLOBAL'],
    eligibility: 'student',
    source_url: 'https://example.com/discount',
    last_verified: '2026-12-01',
    verification_status: 'verified',
    ...overrides,
  };
}

describe('compareHelpers', () => {
  it('formats browser local dates as valid ISO YYYY-MM-DD', () => {
    const iso = getTodayIsoDate(new Date(2026, 0, 5, 12, 30, 0));
    expect(iso).toBe('2026-01-05');
    expect(() => assertValidIsoDate(iso, 'today')).not.toThrow();
  });

  it('orders core 7 tools canonically and groups verified plans cleanly', () => {
    const { tools } = loadAllData();
    const ordered = orderCoreTools(tools);
    expect(ordered.slice(0, 7).map((tool) => tool.slug)).toEqual([
      'chatgpt',
      'gemini',
      'claude',
      'perplexity',
      'microsoft-copilot',
      'grok',
      'midjourney',
    ]);

    const chatgptTiers = groupToolPlanTiers(ordered[0]);
    expect(chatgptTiers.map((tier) => tier.label)).toEqual([
      'Free',
      'Go',
      'Plus',
      'Pro 100',
      'Pro 200',
      'Pro 500',
    ]);
    expect(chatgptTiers.every((tier) => !tier.isPendingPlaceholder)).toBe(true);

    const claudeTiers = groupToolPlanTiers(ordered[2]);
    const claudeProTier = claudeTiers.find((tier) => tier.label === 'Pro');
    expect(claudeProTier).toBeDefined();
    expect(resolvePlanIdForCycle(claudeProTier!, 'monthly')).toBe('claude-pro-monthly');
    expect(resolvePlanIdForCycle(claudeProTier!, 'annual')).toBe('claude-pro-annual');
  });

  it('evaluates real verified SSOT data accurately and excludes pending telecom discounts', () => {
    const { tools, discounts, fx } = loadAllData();
    const ordered = orderCoreTools(tools);
    const chatgpt = ordered[0];
    const gemini = ordered[1];

    const chatgptPlus = groupToolPlanTiers(chatgpt).find((tier) => tier.label === 'Plus');
    expect(chatgptPlus).toBeDefined();
    const chatgptEval = evaluateCalculatorSelection({
      tool: chatgpt,
      tier: chatgptPlus!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'ios',
      eligibility: 'none',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(chatgptEval.calculation.priceSource).toBe('official_local');
    expect(chatgptEval.calculation.effectiveMonthly).toBe(29000);
    expect(chatgptEval.calculation.vatIncludedInSource).toBe(true);
    expect(chatgptEval.calculation.vatAmount).toBe(0);
    expect(chatgptEval.calculation.webVsAppStoreGap).not.toBeNull();
    expect(Number.isNaN(chatgptEval.calculation.totalAnnualDiscountAmount)).toBe(false);

    const geminiPro = groupToolPlanTiers(gemini).find((tier) => tier.label === 'Google AI Pro');
    expect(geminiPro).toBeDefined();
    const geminiEval = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiPro!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'telecom_kr',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiEval.calculation.priceSource).toBe('official_local');
    expect(geminiEval.calculation.effectiveMonthly).toBe(29000);
    expect(geminiEval.calculation.appliedDiscounts).toEqual([]);
    expect(geminiEval.pendingEligibleCount).toBe(1);
    expect(Number.isNaN(geminiEval.calculation.totalAnnualDiscountAmount)).toBe(false);

    const geminiPlus = groupToolPlanTiers(gemini).find((tier) => tier.label === 'Google AI Plus');
    const geminiUltra20x = groupToolPlanTiers(gemini).find(
      (tier) => tier.label === 'Google AI Ultra 20x',
    );
    const perplexity = ordered[3];
    const perplexityPro = groupToolPlanTiers(perplexity).find((tier) => tier.label === 'Pro');
    expect(geminiPlus).toBeDefined();
    expect(geminiUltra20x).toBeDefined();
    expect(perplexityPro).toBeDefined();

    // ChatGPT Plus + nonprofit must NOT deduct org-only 75% discount
    const chatgptNonprofit = evaluateCalculatorSelection({
      tool: chatgpt,
      tier: chatgptPlus!,
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'nonprofit',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(chatgptNonprofit.calculation.appliedDiscounts).toEqual([]);
    expect(chatgptNonprofit.calculation.effectiveMonthly).toBe(20);
    expect(chatgptNonprofit.otherPlanVerifiedCount).toBe(1);

    // Perplexity Pro + startup must NOT deduct $5,000 API/Enterprise credit
    const perplexityStartup = evaluateCalculatorSelection({
      tool: perplexity,
      tier: perplexityPro!,
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'startup',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(perplexityStartup.calculation.appliedDiscounts).toEqual([]);
    expect(perplexityStartup.calculation.effectiveMonthly).toBe(20);
    expect(perplexityStartup.otherPlanVerifiedCount).toBe(1);

    // Gemini AI Ultra 20x + student (US & KR) must NOT receive Pro/Plus student offer
    const geminiUltraUs = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiUltra20x!,
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiUltraUs.calculation.appliedDiscounts).toEqual([]);
    expect(geminiUltraUs.calculation.effectiveMonthly).toBe(199.99);
    expect(geminiUltraUs.otherPlanVerifiedCount).toBe(1);

    const geminiUltraKr = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiUltra20x!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiUltraKr.calculation.appliedDiscounts).toEqual([]);
    expect(geminiUltraKr.calculation.effectiveMonthly).toBe(300000);
    expect(geminiUltraKr.otherPlanVerifiedCount).toBe(1);

    // KR student: applies to Google AI Plus (0 KRW), NOT Google AI Pro (29,000 KRW)
    const geminiPlusStudentKr = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiPlus!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiPlusStudentKr.calculation.appliedDiscountIds).toEqual([
      'gemini-student-global-plus-1yr',
    ]);
    expect(geminiPlusStudentKr.calculation.effectiveMonthly).toBe(0);

    const geminiProStudentKr = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiPro!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiProStudentKr.calculation.appliedDiscounts).toEqual([]);
    expect(geminiProStudentKr.calculation.effectiveMonthly).toBe(29000);
    expect(geminiProStudentKr.otherPlanVerifiedCount).toBe(1);

    // KR telecom_kr on Google AI Plus must show pendingEligibleCount: 0 (pending offer is Pro-only)
    const geminiPlusTelecomKr = evaluateCalculatorSelection({
      tool: gemini,
      tier: geminiPlus!,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'telecom_kr',
      discounts,
      fx,
      referenceDate: '2026-12-20',
    });
    expect(geminiPlusTelecomKr.pendingEligibleCount).toBe(0);
  });

  it('handles pending/null skeleton fixtures safely without throwing or emitting NaN', () => {
    const pendingFx: FxData = {
      base_currency: 'USD',
      updated_at: '2026-12-20',
      verification_status: 'pending',
      rates: { KRW: null, EUR: null, JPY: null },
      default_vat_rates: { US: null, KR: null, EU: null, JP: null },
    };
    const pendingTool: Tool = {
      ...makeVerifiedToolFixture(),
      verification_status: 'pending',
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
          },
        },
      ],
    };
    const [tier] = groupToolPlanTiers(pendingTool);
    expect(tier.isPendingPlaceholder).toBe(true);
    expect(resolvePlanIdForCycle(tier, 'annual')).toBe(tier.fallbackPlanId);

    const { calculation, activeEligibleDiscounts, pendingEligibleCount } =
      evaluateCalculatorSelection({
        tool: pendingTool,
        tier,
        country: 'KR',
        billingCycle: 'monthly',
        platform: 'ios',
        eligibility: 'student',
        discounts: [],
        fx: pendingFx,
        referenceDate: '2026-12-20',
      });

    expect(calculation.priceSource).toBe('unavailable');
    expect(calculation.effectiveMonthly).toBeNull();
    expect(calculation.annualTotal).toBeNull();
    expect(calculation.annualSavings).toBeNull();
    expect(calculation.webVsAppStoreGap).toBeNull();
    expect(calculation.appStoreGaps).toEqual({ ios: null, android: null });
    expect(Number.isNaN(calculation.totalAnnualDiscountAmount)).toBe(false);
    expect(activeEligibleDiscounts).toEqual([]);
    expect(pendingEligibleCount).toBe(0);
  });

  it('groups monthly and annual sibling plans and switches plan_id by cycle', () => {
    const tool = makeVerifiedToolFixture();
    const tiers = groupToolPlanTiers(tool);

    expect(tiers).toHaveLength(1);
    expect(tiers[0].isPendingPlaceholder).toBe(false);
    expect(resolvePlanIdForCycle(tiers[0], 'monthly')).toBe('plus-monthly');
    expect(resolvePlanIdForCycle(tiers[0], 'annual')).toBe('plus-annual');
  });

  it('delegates VAT, FX, annual savings, app store gaps, and optimal discount selection to Stage 3 engines', () => {
    const tool = makeVerifiedToolFixture();
    const [tier] = groupToolPlanTiers(tool);
    const discounts: Discount[] = [
      makeDiscountFixture({ id: 'disc-10', discount_value: 10, stackable: false, expires_at: '2026-12-31' }),
      makeDiscountFixture({ id: 'disc-25', discount_value: 25, stackable: false, expires_at: '2026-12-31' }),
      makeDiscountFixture({ id: 'disc-expired', discount_value: 50, stackable: false, expires_at: '2026-12-19' }),
    ];

    // US web monthly: official local, US state tax excluded, best single non-stackable 25% chosen, expired 50% excluded
    const usWeb = evaluateCalculatorSelection({
      tool,
      tier,
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx: VERIFIED_FX,
      referenceDate: '2026-12-20',
    });
    expect(usWeb.calculation.priceSource).toBe('official_local');
    expect(usWeb.calculation.usStateTaxExcluded).toBe(true);
    expect(usWeb.calculation.effectiveMonthly).toBe(15);
    expect(usWeb.calculation.annualTotal).toBe(180);
    expect(usWeb.calculation.appliedDiscountIds).toEqual(['disc-25']);
    expect(usWeb.calculation.annualSavings?.savingsAmount).toBe(30);
    expect(usWeb.calculation.appStoreGaps.ios).not.toBeNull();
    expect(usWeb.calculation.appStoreGaps.android).toBeNull();

    // KR web monthly: FX estimate + 10% VAT added (20 * 1400 * 1.1 = 30800), iOS official = 30000 VAT incl.
    const krWeb = evaluateCalculatorSelection({
      tool,
      tier,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'none',
      discounts,
      fx: VERIFIED_FX,
      referenceDate: '2026-12-20',
    });
    expect(krWeb.calculation.priceSource).toBe('fx_converted');
    expect(krWeb.calculation.vatIncludedInSource).toBe(false);
    expect(krWeb.calculation.vatAppliedRate).toBe(0.1);
    expect(krWeb.calculation.effectiveMonthly).toBe(30800);
    expect(krWeb.calculation.appStoreGaps.ios?.monthlyDiffAmount).toBe(-800);
    expect(krWeb.calculation.appStoreGaps.android).toBeNull();

    // KR android monthly: official android is null -> falls back without crashing, gap stays null
    const krAndroid = evaluateCalculatorSelection({
      tool,
      tier,
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'android',
      eligibility: 'none',
      discounts,
      fx: VERIFIED_FX,
      referenceDate: '2026-12-20',
    });
    expect(krAndroid.calculation.priceSource).toBe('fx_converted');
    expect(krAndroid.calculation.webVsAppStoreGap).toBeNull();
  });

  it('parses Home quiz query params cleanly and ignores invalid entries', () => {
    const slugs = ['chatgpt', 'claude', 'gemini', 'perplexity', 'grok'];
    expect(parseCompareQueryParams('?use=coding&tools=claude,chatgpt', slugs)).toEqual({
      toolSlug: 'claude',
      tab: 'coding',
    });
    expect(parseCompareQueryParams('?use=multimodal&korean=high&tools=unknown,gemini', slugs)).toEqual({
      toolSlug: 'gemini',
      tab: 'korean',
    });
    expect(parseCompareQueryParams('?use=invalid&tools=foo', slugs)).toEqual({
      toolSlug: null,
      tab: null,
    });
  });

  it('guards formatting helpers against NaN and formats tokens nicely', () => {
    expect(formatCurrencyAmount(Number.NaN, 'USD', 'en')).toBe('');
    expect(formatSignedCurrencyDiff(Number.NaN, 'KRW', 'ko')).toBe('');
    expect(formatPercent(Number.NaN, 'en')).toBe('');
    expect(formatSignedCurrencyDiff(1500, 'KRW', 'ko')).toBe('+₩1,500');
    expect(formatPercent(-16.67, 'en', true)).toBe('-16.67%');
    expect(formatTokenCount(128000, 'en')).toBe('128K');
    expect(formatTokenCount(2000000, 'ko')).toBe('2M');
    expect(formatTokenCount(null, 'en')).toBeNull();
  });
});

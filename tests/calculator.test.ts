import { describe, expect, it } from 'vitest';
import type { Discount } from '../src/schemas/discount';
import type { FxData } from '../src/schemas/fx';
import type { Plan, Tool } from '../src/schemas/tool';
import { calculatePrice } from '../src/lib/calculator';

const TEST_FX: FxData = {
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

function makeTool(plans: Plan[], slug = 'test-ai'): Tool {
  return {
    id: slug,
    slug,
    name: 'Test AI',
    category: 'general_assistant',
    plans,
    free_limits: {
      summary_en: null,
      summary_ko: null,
      hard_cap_notes: null,
      verification_status: 'verified',
    },
    paid_limits: {
      summary_en: null,
      summary_ko: null,
      hidden_limit_notes: null,
      verification_status: 'verified',
    },
    api_breakeven_note: {
      summary_en: null,
      summary_ko: null,
      verification_status: 'verified',
    },
    context_window: {
      free_tokens: null,
      paid_tokens: null,
      notes_en: null,
      notes_ko: null,
      verification_status: 'verified',
    },
    privacy_opt_out: {
      training_opt_out_available: null,
      default_opt_in: null,
      notes_en: null,
      notes_ko: null,
      verification_status: 'verified',
    },
    localization: {
      korean_ui: true,
      korean_quality_note: null,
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

function makeDiscount(overrides: Partial<Discount> = {}): Discount {
  return {
    id: 'disc-1',
    tool_slug: 'test-ai',
    type: 'student',
    title_en: 'Test Discount',
    title_ko: '테스트 할인',
    description_en: 'Fixture discount.',
    description_ko: '픽스처 할인.',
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

describe('pricing calculator engine (src/lib/calculator.ts)', () => {
  it('prioritizes official_local_prices over FX conversion when available', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            web: { amount: 29000, currency: 'KRW', vat_included: true },
          },
        },
      },
    ]);

    const result = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });

    expect(result.priceSource).toBe('official_local');
    expect(result.appliedFxRate).toBeNull();
    expect(result.currency).toBe('KRW');
    expect(result.effectiveMonthly).toBe(29000);
    expect(result.annualTotal).toBe(348000);
    expect(result.vatAppliedRate).toBe(0);
    expect(result.vatAmount).toBe(0);
  });

  it('prevents double VAT calculation on App Store KRW prices with vat_included: true', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            ios: { amount: 33000, currency: 'KRW', vat_included: true },
          },
        },
      },
    ]);

    const result = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'ios',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });

    expect(result.priceSource).toBe('official_local');
    expect(result.vatIncludedInSource).toBe(true);
    expect(result.vatAppliedRate).toBe(0);
    expect(result.vatAmount).toBe(0);
    expect(result.subtotalWithVat).toBe(33000);
    expect(result.effectiveMonthly).toBe(33000);
    expect(result.annualTotal).toBe(396000);
    // Must NOT become 33000 * 1.1 = 36300
    expect(result.effectiveMonthly).not.toBe(36300);
  });

  it('converts USD web price (vat_included: false) via FX and adds country VAT accurately', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {},
      },
    ]);

    const kr = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(kr.priceSource).toBe('fx_converted');
    expect(kr.appliedFxRate).toBe(1400);
    expect(kr.basePriceBeforeVat).toBe(28000);
    expect(kr.vatAppliedRate).toBe(0.1);
    expect(kr.vatAmount).toBe(2800);
    expect(kr.usStateTaxExcluded).toBe(false);
    expect(kr.effectiveMonthly).toBe(30800);
    expect(kr.annualTotal).toBe(369600);

    const eu = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'EU',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(eu.priceSource).toBe('fx_converted');
    expect(eu.currency).toBe('EUR');
    expect(eu.basePriceBeforeVat).toBe(18);
    expect(eu.vatAppliedRate).toBe(0.2);
    expect(eu.vatAmount).toBe(3.6);
    expect(eu.effectiveMonthly).toBe(21.6);

    const jp = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'JP',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(jp.priceSource).toBe('fx_converted');
    expect(jp.currency).toBe('JPY');
    expect(jp.basePriceBeforeVat).toBe(3000);
    expect(jp.vatAppliedRate).toBe(0.1);
    expect(jp.vatAmount).toBe(300);
    expect(jp.effectiveMonthly).toBe(3300);

    const us = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(us.priceSource).toBe('fx_converted');
    expect(us.currency).toBe('USD');
    expect(us.vatAppliedRate).toBe(0);
    expect(us.vatAmount).toBe(0);
    expect(us.usStateTaxExcluded).toBe(true);
    expect(us.effectiveMonthly).toBe(20);
  });

  it('computes monthly-vs-annual savings and web-vs-app-store gaps accurately', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            ios: { amount: 33000, currency: 'KRW', vat_included: true },
          },
        },
      },
      {
        plan_id: 'pro-annual',
        plan_name: 'Pro',
        billing_cycle: 'annual',
        usd_base_price: 200,
        usd_vat_included: false,
        official_local_prices: {},
      },
    ]);

    const usResult = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(usResult.annualSavings).toEqual({
      currency: 'USD',
      monthlyPlanAnnualTotal: 240,
      annualPlanAnnualTotal: 200,
      savingsAmount: 40,
      savingsPercent: 16.67,
    });
    expect(usResult.webVsAppStoreGap).toBeNull();

    const krIos = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'ios',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    // Web KR = 28000 + 10% = 30800, iOS KR = 33000 (VAT included)
    expect(krIos.appStoreGaps.ios).toEqual({
      platform: 'ios',
      currency: 'KRW',
      webEffectiveMonthly: 30800,
      appStoreEffectiveMonthly: 33000,
      monthlyDiffAmount: 2200,
      annualDiffAmount: 26400,
      diffPercent: 7.14,
    });
    expect(krIos.webVsAppStoreGap).toEqual(krIos.appStoreGaps.ios);
    expect(krIos.appStoreGaps.android).toBeNull();
  });

  it('handles free plans (0), missing app store prices (null), and pending FX safely without NaN', () => {
    const freeTool = makeTool([
      {
        plan_id: 'free-monthly',
        plan_name: 'Free',
        billing_cycle: 'monthly',
        usd_base_price: 0,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            web: { amount: 0, currency: 'KRW', vat_included: true },
            ios: { amount: 0, currency: 'KRW', vat_included: true },
            android: { amount: null, currency: 'KRW', vat_included: null },
          },
        },
      },
      {
        plan_id: 'free-annual',
        plan_name: 'Free',
        billing_cycle: 'annual',
        usd_base_price: 0,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            web: { amount: 0, currency: 'KRW', vat_included: true },
          },
        },
      },
    ]);

    const freeResult = calculatePrice({
      tool: freeTool,
      planId: 'free-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });

    expect(freeResult.effectiveMonthly).toBe(0);
    expect(freeResult.annualTotal).toBe(0);
    expect(Number.isNaN(freeResult.effectiveMonthly)).toBe(false);
    expect(freeResult.annualSavings).toEqual({
      currency: 'KRW',
      monthlyPlanAnnualTotal: 0,
      annualPlanAnnualTotal: 0,
      savingsAmount: 0,
      savingsPercent: 0,
    });
    expect(freeResult.appStoreGaps.ios).toEqual({
      platform: 'ios',
      currency: 'KRW',
      webEffectiveMonthly: 0,
      appStoreEffectiveMonthly: 0,
      monthlyDiffAmount: 0,
      annualDiffAmount: 0,
      diffPercent: 0,
    });
    expect(freeResult.appStoreGaps.android).toBeNull();

    // Pending FX / null prices must return unavailable with null numeric fields
    const pendingFx: FxData = {
      base_currency: 'USD',
      updated_at: '2026-12-20',
      verification_status: 'pending',
      rates: { KRW: null, EUR: null, JPY: null },
      default_vat_rates: { US: null, KR: null, EU: null, JP: null },
    };
    const pendingTool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {},
      },
    ]);

    const pendingResult = calculatePrice({
      tool: pendingTool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      discounts: [],
      fx: pendingFx,
      referenceDate: '2026-12-20',
    });
    expect(pendingResult.priceSource).toBe('unavailable');
    expect(pendingResult.effectiveMonthly).toBeNull();
    expect(pendingResult.annualTotal).toBeNull();
    expect(pendingResult.annualSavings).toBeNull();
    expect(pendingResult.appStoreGaps.ios).toBeNull();
    expect(pendingResult.appStoreGaps.android).toBeNull();
  });

  it('picks only the single best discount when multiple non-stackable discounts overlap', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {},
      },
    ]);

    const discounts: Discount[] = [
      makeDiscount({
        id: 'disc-fixed-3000',
        type: 'student',
        discount_kind: 'fixed_amount',
        discount_value: 3000,
        currency: 'KRW',
        stackable: false,
        expires_at: '2026-12-25',
      }),
      makeDiscount({
        id: 'disc-pct-20',
        type: 'student',
        discount_kind: 'percent',
        discount_value: 20,
        currency: null,
        stackable: false,
        expires_at: '2026-12-30',
      }),
      makeDiscount({
        id: 'disc-expired-50',
        type: 'student',
        discount_kind: 'percent',
        discount_value: 50,
        currency: null,
        stackable: false,
        expires_at: '2026-12-19',
      }),
    ];

    // KR web base+VAT = 30,800/mo (369,600/yr)
    // fixed 3,000/mo -> 27,800/mo (333,600/yr)
    // 20% off -> 24,640/mo (295,680/yr) <-- BEST active!
    // 50% off is expired on referenceDate 2026-12-20
    const result = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts,
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });

    expect(result.appliedDiscountIds).toEqual(['disc-pct-20']);
    expect(result.effectiveMonthly).toBe(24640);
    expect(result.annualTotal).toBe(295680);
    expect(result.totalAnnualDiscountAmount).toBe(73920);
  });

  it('combines stackable discounts only when they beat every single non-stackable option', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {},
      },
    ]);

    const discounts: Discount[] = [
      makeDiscount({
        id: 'stack-a',
        type: 'student',
        discount_kind: 'percent',
        discount_value: 10,
        stackable: true,
      }),
      makeDiscount({
        id: 'stack-b',
        type: 'card_kr',
        discount_kind: 'fixed_amount',
        discount_value: 2,
        currency: 'USD',
        stackable: true,
        eligibility: 'card_kr',
      }),
      makeDiscount({
        id: 'nonstack-15',
        type: 'student',
        discount_kind: 'percent',
        discount_value: 15,
        stackable: false,
      }),
    ];

    // US monthly = $20 ($240/yr)
    // stack-a (10%) then stack-b ($2/mo = $24/yr): $240 * 0.9 - $24 = $192/yr ($16/mo)
    // nonstack-15 (15%): $240 * 0.85 = $204/yr ($17/mo)
    const stackedWins = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: ['student', 'card_kr'],
      discounts,
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(stackedWins.appliedDiscountIds).toEqual(['stack-a', 'stack-b']);
    expect(stackedWins.effectiveMonthly).toBe(16);
    expect(stackedWins.annualTotal).toBe(192);

    // If a non-stackable 30% discount exists, it beats the stacked combo ($168/yr < $192/yr)
    const nonStackWins = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: ['student', 'card_kr'],
      discounts: [
        ...discounts,
        makeDiscount({
          id: 'nonstack-30',
          type: 'student',
          discount_kind: 'percent',
          discount_value: 30,
          stackable: false,
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(nonStackWins.appliedDiscountIds).toEqual(['nonstack-30']);
    expect(nonStackWins.effectiveMonthly).toBe(14);
    expect(nonStackWins.annualTotal).toBe(168);
  });

  it('clamps final cost to 0 when fixed_amount, free_months, or credit exceeds the price', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: null,
        usd_vat_included: null,
        official_local_prices: {
          KR: {
            web: { amount: 29000, currency: 'KRW', vat_included: true },
          },
        },
      },
      {
        plan_id: 'pro-annual',
        plan_name: 'Pro',
        billing_cycle: 'annual',
        usd_base_price: null,
        usd_vat_included: null,
        official_local_prices: {
          KR: {
            web: { amount: 200000, currency: 'KRW', vat_included: true },
          },
        },
      },
    ]);

    const overFixedMonthly = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts: [
        makeDiscount({
          id: 'disc-huge-monthly',
          discount_kind: 'fixed_amount',
          discount_value: 50000,
          currency: 'KRW',
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(overFixedMonthly.effectiveMonthly).toBe(0);
    expect(overFixedMonthly.annualTotal).toBe(0);
    expect(overFixedMonthly.totalAnnualDiscountAmount).toBe(348000);

    const overFixedAnnual = calculatePrice({
      tool,
      planId: 'pro-annual',
      country: 'KR',
      billingCycle: 'annual',
      platform: 'web',
      eligibility: 'student',
      discounts: [
        makeDiscount({
          id: 'disc-huge-annual',
          discount_kind: 'fixed_amount',
          discount_value: 250000,
          currency: 'KRW',
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(overFixedAnnual.effectiveMonthly).toBe(0);
    expect(overFixedAnnual.annualTotal).toBe(0);
    expect(overFixedAnnual.totalAnnualDiscountAmount).toBe(200000);

    const overFreeMonths = calculatePrice({
      tool,
      planId: 'pro-annual',
      country: 'KR',
      billingCycle: 'annual',
      platform: 'web',
      eligibility: 'student',
      discounts: [
        makeDiscount({
          id: 'disc-15-months',
          discount_kind: 'free_months',
          discount_value: 15,
          currency: null,
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(overFreeMonths.effectiveMonthly).toBe(0);
    expect(overFreeMonths.annualTotal).toBe(0);

    const twoFreeMonths = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts: [
        makeDiscount({
          id: 'disc-2-months',
          discount_kind: 'free_months',
          discount_value: 2,
          currency: null,
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    // 29,000 * 12 = 348,000; 2 months free = 58,000 off -> 290,000/yr
    expect(twoFreeMonths.annualTotal).toBe(290000);
    expect(twoFreeMonths.totalAnnualDiscountAmount).toBe(58000);

    const overCredit = calculatePrice({
      tool,
      planId: 'pro-annual',
      country: 'KR',
      billingCycle: 'annual',
      platform: 'web',
      eligibility: 'startup',
      discounts: [
        makeDiscount({
          id: 'disc-credit',
          type: 'startup',
          eligibility: 'startup',
          discount_kind: 'credit',
          discount_value: 500,
          currency: 'USD',
        }),
      ],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(overCredit.effectiveMonthly).toBe(0);
    expect(overCredit.annualTotal).toBe(0);
  });

  it('excludes pending discounts from cost math even when discount_value is non-null', () => {
    const tool = makeTool([
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          KR: {
            web: { amount: 29000, currency: 'KRW', vat_included: true },
          },
        },
      },
    ]);

    const pendingDiscount = makeDiscount({
      id: 'disc-pending-telecom',
      type: 'telecom_kr',
      eligibility: 'telecom_kr',
      discount_kind: 'fixed_amount',
      discount_value: 2100,
      currency: 'KRW',
      regions: ['KR'],
      expires_at: null,
      verification_status: 'pending',
    });

    const result = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'KR',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'telecom_kr',
      discounts: [pendingDiscount],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });

    expect(result.appliedDiscountIds).toEqual([]);
    expect(result.appliedDiscounts).toEqual([]);
    expect(result.totalAnnualDiscountAmount).toBe(0);
    expect(result.effectiveMonthly).toBe(29000);
    expect(result.annualTotal).toBe(348000);
  });

  it('never deducts org/B2B-only discounts (applicable_plan_ids: []) from individual plans', () => {
    const tool = makeTool([
      {
        plan_id: 'plus-monthly',
        plan_name: 'Plus',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 20, currency: 'USD', vat_included: false } },
        },
      },
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 200,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 200, currency: 'USD', vat_included: false } },
        },
      },
    ]);

    const nonprofitOrgOnly = makeDiscount({
      id: 'nonprofit-75',
      type: 'nonprofit',
      eligibility: 'Verified nonprofit orgs (Business/Enterprise only)',
      discount_kind: 'percent',
      discount_value: 75,
      applicable_plan_ids: [],
      expires_at: null,
    });
    const startupCreditOrgOnly = makeDiscount({
      id: 'startup-5000',
      type: 'startup',
      eligibility: 'Eligible startups (API credit + Enterprise Pro)',
      discount_kind: 'credit',
      discount_value: 5000,
      currency: 'USD',
      applicable_plan_ids: [],
      expires_at: null,
    });

    const plusResult = calculatePrice({
      tool,
      planId: 'plus-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'nonprofit',
      discounts: [nonprofitOrgOnly, startupCreditOrgOnly],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(plusResult.appliedDiscountIds).toEqual([]);
    expect(plusResult.effectiveMonthly).toBe(20);
    expect(plusResult.annualTotal).toBe(240);

    const proResult = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'startup',
      discounts: [nonprofitOrgOnly, startupCreditOrgOnly],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(proResult.appliedDiscountIds).toEqual([]);
    expect(proResult.effectiveMonthly).toBe(200);
    expect(proResult.annualTotal).toBe(2400);
  });

  it('applies plan-scoped discounts only to matching plan_ids and keeps counterpart annual savings accurate', () => {
    const tool = makeTool([
      {
        plan_id: 'plus-monthly',
        plan_name: 'Plus',
        billing_cycle: 'monthly',
        usd_base_price: 5,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 5, currency: 'USD', vat_included: false } },
        },
      },
      {
        plan_id: 'pro-monthly',
        plan_name: 'Pro',
        billing_cycle: 'monthly',
        usd_base_price: 20,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 20, currency: 'USD', vat_included: false } },
        },
      },
      {
        plan_id: 'pro-annual',
        plan_name: 'Pro',
        billing_cycle: 'annual',
        usd_base_price: 200,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 200, currency: 'USD', vat_included: false } },
        },
      },
      {
        plan_id: 'ultra-monthly',
        plan_name: 'Ultra',
        billing_cycle: 'monthly',
        usd_base_price: 200,
        usd_vat_included: false,
        official_local_prices: {
          US: { web: { amount: 200, currency: 'USD', vat_included: false } },
        },
      },
    ]);

    const proMonthlyOnlyDiscount = makeDiscount({
      id: 'pro-monthly-50',
      type: 'student',
      discount_kind: 'percent',
      discount_value: 50,
      applicable_plan_ids: ['pro-monthly'],
      expires_at: null,
    });

    const proMonthly = calculatePrice({
      tool,
      planId: 'pro-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts: [proMonthlyOnlyDiscount],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(proMonthly.appliedDiscountIds).toEqual(['pro-monthly-50']);
    expect(proMonthly.effectiveMonthly).toBe(10);
    expect(proMonthly.annualTotal).toBe(120);
    // Annual counterpart (pro-annual) must NOT receive the monthly-only 50% discount:
    // monthly discounted annual total = $120 vs annual undiscounted = $200 -> savings = -$80
    expect(proMonthly.annualSavings?.monthlyPlanAnnualTotal).toBe(120);
    expect(proMonthly.annualSavings?.annualPlanAnnualTotal).toBe(200);
    expect(proMonthly.annualSavings?.savingsAmount).toBe(-80);

    const plusMonthly = calculatePrice({
      tool,
      planId: 'plus-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts: [proMonthlyOnlyDiscount],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(plusMonthly.appliedDiscountIds).toEqual([]);
    expect(plusMonthly.effectiveMonthly).toBe(5);

    const ultraMonthly = calculatePrice({
      tool,
      planId: 'ultra-monthly',
      country: 'US',
      billingCycle: 'monthly',
      platform: 'web',
      eligibility: 'student',
      discounts: [proMonthlyOnlyDiscount],
      fx: TEST_FX,
      referenceDate: '2026-12-20',
    });
    expect(ultraMonthly.appliedDiscountIds).toEqual([]);
    expect(ultraMonthly.effectiveMonthly).toBe(200);
  });
});

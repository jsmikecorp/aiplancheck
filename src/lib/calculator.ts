import type { Discount } from '../schemas/discount';
import type { CurrencyCode, FxData, RegionCode } from '../schemas/fx';
import type { Plan, Tool } from '../schemas/tool';
import {
  assertValidIsoDate,
  filterDiscounts,
  sortDiscountsByExpiration,
  type EligibilityInput,
} from './discounts';

export type Platform = 'web' | 'ios' | 'android';
export type BillingCycle = 'monthly' | 'annual';
export type PriceSource = 'official_local' | 'fx_converted' | 'unavailable';

export const COUNTRY_CURRENCY_MAP: Readonly<Record<RegionCode, CurrencyCode>> = {
  US: 'USD',
  KR: 'KRW',
  EU: 'EUR',
  JP: 'JPY',
};

const CURRENCY_DECIMALS: Readonly<Record<CurrencyCode, number>> = {
  USD: 2,
  KRW: 0,
  EUR: 2,
  JPY: 0,
};

const DISCOUNT_KIND_ORDER: Readonly<Record<Discount['discount_kind'], number>> = {
  percent: 0,
  free_months: 1,
  fixed_amount: 2,
  credit: 3,
};

const EPSILON = 1e-9;

export interface CalculatePriceInput {
  tool: Tool;
  planId: string;
  country: RegionCode;
  billingCycle: BillingCycle;
  platform: Platform;
  eligibility?: EligibilityInput;
  discounts: readonly Discount[];
  fx: FxData;
  referenceDate: string;
}

export interface AppliedDiscountDetail {
  id: string;
  titleEn: string;
  titleKo: string;
  type: Discount['type'];
  discountKind: Discount['discount_kind'];
  discountValue: number;
  currency: CurrencyCode | null;
  stackable: boolean;
  expiresAt: string | null;
  annualDiscountAmount: number;
}

export interface AnnualSavingsComparison {
  currency: CurrencyCode;
  monthlyPlanAnnualTotal: number;
  annualPlanAnnualTotal: number;
  savingsAmount: number;
  savingsPercent: number;
}

export interface AppStoreGap {
  platform: 'ios' | 'android';
  currency: CurrencyCode;
  webEffectiveMonthly: number;
  appStoreEffectiveMonthly: number;
  monthlyDiffAmount: number;
  annualDiffAmount: number;
  diffPercent: number | null;
}

export interface PriceCalculationResult {
  toolSlug: string;
  planId: string;
  planName: string;
  country: RegionCode;
  billingCycle: BillingCycle;
  platform: Platform;
  currency: CurrencyCode;
  priceSource: PriceSource;
  appliedFxRate: number | null;
  basePriceBeforeVat: number | null;
  vatIncludedInSource: boolean | null;
  vatAppliedRate: number | null;
  vatAmount: number | null;
  usStateTaxExcluded: boolean;
  subtotalWithVat: number | null;
  effectiveMonthly: number | null;
  annualTotal: number | null;
  appliedDiscountIds: string[];
  appliedDiscounts: AppliedDiscountDetail[];
  totalAnnualDiscountAmount: number;
  annualSavings: AnnualSavingsComparison | null;
  appStoreGaps: {
    ios: AppStoreGap | null;
    android: AppStoreGap | null;
  };
  webVsAppStoreGap: AppStoreGap | null;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  const sign = value < 0 ? -1 : 1;
  const rounded = (sign * Math.round(Math.abs(value) * factor + EPSILON)) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function roundCurrency(value: number, currency: CurrencyCode): number {
  return roundTo(value, CURRENCY_DECIMALS[currency]);
}

function normalizePlanBaseId(planId: string): string {
  return planId.trim().toLowerCase().replace(/[-_](monthly|annual)$/i, '');
}

function findSiblingPlan(
  plans: readonly Plan[],
  sourcePlan: Plan,
  targetCycle: BillingCycle,
): Plan | null {
  const targetName = sourcePlan.plan_name.trim().toLowerCase();
  const targetBaseId = normalizePlanBaseId(sourcePlan.plan_id);

  return (
    plans.find(
      (candidate) =>
        candidate.billing_cycle === targetCycle &&
        candidate.plan_name.trim().toLowerCase() === targetName,
    ) ??
    plans.find(
      (candidate) =>
        candidate.billing_cycle === targetCycle &&
        normalizePlanBaseId(candidate.plan_id) === targetBaseId,
    ) ??
    null
  );
}

function convertCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
  fx: FxData,
): number | null {
  if (fromCurrency === toCurrency) {
    return amount;
  }
  const fromRate = fromCurrency === 'USD' ? 1 : fx.rates[fromCurrency];
  if (fromRate === null || fromRate <= 0) {
    return null;
  }
  const toRate = toCurrency === 'USD' ? 1 : fx.rates[toCurrency];
  if (toRate === null || toRate <= 0) {
    return null;
  }
  return (amount / fromRate) * toRate;
}

interface RawDiscountSelectionItem {
  discount: Discount;
  discountValue: number;
  rawReduction: number;
}

interface DiscountOptimizationResult {
  finalAnnual: number;
  items: RawDiscountSelectionItem[];
}

function comparePortfolios(
  candidate: DiscountOptimizationResult,
  best: DiscountOptimizationResult,
): number {
  if (Math.abs(candidate.finalAnnual - best.finalAnnual) > EPSILON) {
    return candidate.finalAnnual < best.finalAnnual ? -1 : 1;
  }
  if (candidate.items.length !== best.items.length) {
    return candidate.items.length < best.items.length ? -1 : 1;
  }
  const candidateFirst = candidate.items[0]?.discount;
  const bestFirst = best.items[0]?.discount;
  if (candidateFirst && bestFirst) {
    if (candidateFirst.expires_at === null && bestFirst.expires_at !== null) {
      return 1;
    }
    if (candidateFirst.expires_at !== null && bestFirst.expires_at === null) {
      return -1;
    }
    if (candidateFirst.expires_at !== null && bestFirst.expires_at !== null) {
      const dateCmp = candidateFirst.expires_at.localeCompare(bestFirst.expires_at);
      if (dateCmp !== 0) {
        return dateCmp;
      }
    }
    return candidateFirst.id.localeCompare(bestFirst.id);
  }
  return 0;
}

function evaluateDiscountPortfolio(
  portfolio: readonly Discount[],
  rawAnnualBeforeDiscount: number,
  billingCycle: BillingCycle,
  currency: CurrencyCode,
  fx: FxData,
): DiscountOptimizationResult {
  let remainingAnnual = rawAnnualBeforeDiscount;
  const items: RawDiscountSelectionItem[] = [];

  for (const discount of portfolio) {
    const value = discount.discount_value;
    if (value === null || value <= 0) {
      continue;
    }

    let rawReduction = 0;

    switch (discount.discount_kind) {
      case 'percent': {
        rawReduction = remainingAnnual * (value / 100);
        break;
      }
      case 'free_months': {
        const fraction = Math.min(1, value / 12);
        rawReduction = remainingAnnual * fraction;
        break;
      }
      case 'fixed_amount': {
        if (discount.currency === null) {
          continue;
        }
        const converted = convertCurrency(value, discount.currency, currency, fx);
        if (converted === null) {
          continue;
        }
        const annualEquivalent = billingCycle === 'monthly' ? converted * 12 : converted;
        rawReduction = Math.min(remainingAnnual, annualEquivalent);
        break;
      }
      case 'credit': {
        if (discount.currency === null) {
          continue;
        }
        const converted = convertCurrency(value, discount.currency, currency, fx);
        if (converted === null) {
          continue;
        }
        rawReduction = Math.min(remainingAnnual, converted);
        break;
      }
    }

    rawReduction = Math.max(0, Math.min(remainingAnnual, rawReduction));
    if (rawReduction > EPSILON) {
      remainingAnnual = Math.max(0, remainingAnnual - rawReduction);
      items.push({
        discount,
        discountValue: value,
        rawReduction,
      });
    }
  }

  return {
    finalAnnual: Math.max(0, remainingAnnual),
    items,
  };
}

function selectOptimalDiscounts(
  eligibleDiscounts: readonly Discount[],
  rawAnnualBeforeDiscount: number,
  billingCycle: BillingCycle,
  currency: CurrencyCode,
  fx: FxData,
): DiscountOptimizationResult {
  if (rawAnnualBeforeDiscount <= 0 || eligibleDiscounts.length === 0) {
    return { finalAnnual: Math.max(0, rawAnnualBeforeDiscount), items: [] };
  }

  const evaluable = eligibleDiscounts.filter((discount) => {
    if (discount.discount_value === null || discount.discount_value <= 0) {
      return false;
    }
    if (discount.discount_kind === 'fixed_amount' || discount.discount_kind === 'credit') {
      if (discount.currency === null) {
        return false;
      }
      return convertCurrency(discount.discount_value, discount.currency, currency, fx) !== null;
    }
    return true;
  });

  if (evaluable.length === 0) {
    return { finalAnnual: Math.max(0, rawAnnualBeforeDiscount), items: [] };
  }

  const nonStackable = evaluable.filter((discount) => !discount.stackable);
  const stackable = sortDiscountsByExpiration(
    evaluable.filter((discount) => discount.stackable),
  ).sort((a, b) => {
    const kindCmp = DISCOUNT_KIND_ORDER[a.discount_kind] - DISCOUNT_KIND_ORDER[b.discount_kind];
    if (kindCmp !== 0) {
      return kindCmp;
    }
    if (a.expires_at === null && b.expires_at !== null) {
      return 1;
    }
    if (a.expires_at !== null && b.expires_at === null) {
      return -1;
    }
    if (a.expires_at !== null && b.expires_at !== null) {
      const dateCmp = a.expires_at.localeCompare(b.expires_at);
      if (dateCmp !== 0) {
        return dateCmp;
      }
    }
    return a.id.localeCompare(b.id);
  });

  const candidatePortfolios: Discount[][] = [];
  for (const discount of nonStackable) {
    candidatePortfolios.push([discount]);
  }
  if (stackable.length > 0) {
    candidatePortfolios.push(stackable);
  }

  let best: DiscountOptimizationResult = {
    finalAnnual: Math.max(0, rawAnnualBeforeDiscount),
    items: [],
  };

  for (const portfolio of candidatePortfolios) {
    const evaluated = evaluateDiscountPortfolio(
      portfolio,
      rawAnnualBeforeDiscount,
      billingCycle,
      currency,
      fx,
    );
    if (
      evaluated.finalAnnual < rawAnnualBeforeDiscount - EPSILON &&
      comparePortfolios(evaluated, best) < 0
    ) {
      best = evaluated;
    }
  }

  return best;
}

interface UnavailableEvaluation {
  priceSource: 'unavailable';
  currency: CurrencyCode;
}

interface AvailableEvaluation {
  priceSource: 'official_local' | 'fx_converted';
  currency: CurrencyCode;
  appliedFxRate: number | null;
  rawBaseAmount: number;
  vatIncludedInSource: boolean;
  vatAppliedRate: number;
  rawVatAmount: number;
  usStateTaxExcluded: boolean;
  rawSubtotalWithVat: number;
  rawAnnualBeforeDiscount: number;
  rawFinalAnnual: number;
  rawFinalMonthly: number;
  appliedDiscountIds: string[];
  appliedDiscounts: AppliedDiscountDetail[];
  rawTotalAnnualDiscount: number;
}

type PlanEvaluation = UnavailableEvaluation | AvailableEvaluation;

function evaluatePlanForPlatform(
  plan: Plan,
  country: RegionCode,
  platform: Platform,
  fx: FxData,
  eligibleDiscounts: readonly Discount[],
  requireOfficialLocal = false,
): PlanEvaluation {
  const targetCurrency = COUNTRY_CURRENCY_MAP[country];
  const officialEntry = plan.official_local_prices[country]?.[platform];

  let priceSource: 'official_local' | 'fx_converted';
  let currency: CurrencyCode;
  let rawBaseAmount: number;
  let vatIncludedInSource: boolean;
  let appliedFxRate: number | null;

  if (officialEntry && officialEntry.amount !== null && officialEntry.vat_included !== null) {
    priceSource = 'official_local';
    currency = officialEntry.currency;
    rawBaseAmount = officialEntry.amount;
    vatIncludedInSource = officialEntry.vat_included;
    appliedFxRate = null;
  } else if (requireOfficialLocal) {
    return { priceSource: 'unavailable', currency: targetCurrency };
  } else if (plan.usd_base_price !== null && plan.usd_vat_included !== null) {
    if (targetCurrency === 'USD') {
      appliedFxRate = 1;
      rawBaseAmount = plan.usd_base_price;
    } else {
      const fxRate = fx.rates[targetCurrency];
      if (fxRate === null || fxRate <= 0) {
        return { priceSource: 'unavailable', currency: targetCurrency };
      }
      appliedFxRate = fxRate;
      rawBaseAmount = plan.usd_base_price * fxRate;
    }
    priceSource = 'fx_converted';
    currency = targetCurrency;
    vatIncludedInSource = plan.usd_vat_included;
  } else {
    return { priceSource: 'unavailable', currency: targetCurrency };
  }

  let vatAppliedRate: number;
  let rawVatAmount: number;
  let rawSubtotalWithVat: number;
  let usStateTaxExcluded: boolean;

  if (vatIncludedInSource) {
    vatAppliedRate = 0;
    rawVatAmount = 0;
    rawSubtotalWithVat = rawBaseAmount;
    usStateTaxExcluded = false;
  } else if (country === 'US') {
    usStateTaxExcluded = true;
    vatAppliedRate = fx.default_vat_rates.US ?? 0;
    rawVatAmount = rawBaseAmount * vatAppliedRate;
    rawSubtotalWithVat = rawBaseAmount + rawVatAmount;
  } else {
    usStateTaxExcluded = false;
    const defaultRate = fx.default_vat_rates[country];
    if (rawBaseAmount === 0) {
      vatAppliedRate = defaultRate ?? 0;
      rawVatAmount = 0;
      rawSubtotalWithVat = 0;
    } else if (defaultRate === null) {
      return { priceSource: 'unavailable', currency };
    } else {
      vatAppliedRate = defaultRate;
      rawVatAmount = rawBaseAmount * defaultRate;
      rawSubtotalWithVat = rawBaseAmount + rawVatAmount;
    }
  }

  const rawAnnualBeforeDiscount =
    plan.billing_cycle === 'monthly' ? rawSubtotalWithVat * 12 : rawSubtotalWithVat;

  const optimization = selectOptimalDiscounts(
    eligibleDiscounts,
    rawAnnualBeforeDiscount,
    plan.billing_cycle,
    currency,
    fx,
  );

  const rawFinalAnnual = Math.max(0, optimization.finalAnnual);
  const rawFinalMonthly = Math.max(0, rawFinalAnnual / 12);
  const rawTotalAnnualDiscount = Math.max(0, rawAnnualBeforeDiscount - rawFinalAnnual);

  const appliedDiscounts: AppliedDiscountDetail[] = optimization.items.map((item) => ({
    id: item.discount.id,
    titleEn: item.discount.title_en,
    titleKo: item.discount.title_ko,
    type: item.discount.type,
    discountKind: item.discount.discount_kind,
    discountValue: item.discountValue,
    currency: item.discount.currency,
    stackable: item.discount.stackable,
    expiresAt: item.discount.expires_at,
    annualDiscountAmount: roundCurrency(item.rawReduction, currency),
  }));

  return {
    priceSource,
    currency,
    appliedFxRate,
    rawBaseAmount,
    vatIncludedInSource,
    vatAppliedRate,
    rawVatAmount,
    usStateTaxExcluded,
    rawSubtotalWithVat,
    rawAnnualBeforeDiscount,
    rawFinalAnnual,
    rawFinalMonthly,
    appliedDiscountIds: appliedDiscounts.map((detail) => detail.id),
    appliedDiscounts,
    rawTotalAnnualDiscount,
  };
}

function buildUnavailableResult(
  toolSlug: string,
  planId: string,
  planName: string,
  country: RegionCode,
  billingCycle: BillingCycle,
  platform: Platform,
  currency: CurrencyCode,
): PriceCalculationResult {
  return {
    toolSlug,
    planId,
    planName,
    country,
    billingCycle,
    platform,
    currency,
    priceSource: 'unavailable',
    appliedFxRate: null,
    basePriceBeforeVat: null,
    vatIncludedInSource: null,
    vatAppliedRate: null,
    vatAmount: null,
    usStateTaxExcluded: country === 'US',
    subtotalWithVat: null,
    effectiveMonthly: null,
    annualTotal: null,
    appliedDiscountIds: [],
    appliedDiscounts: [],
    totalAnnualDiscountAmount: 0,
    annualSavings: null,
    appStoreGaps: {
      ios: null,
      android: null,
    },
    webVsAppStoreGap: null,
  };
}

/**
 * Calculates effective monthly/annual cost, VAT handling, optimal discount
 * selection, monthly-vs-annual savings, and web-vs-app-store price gaps.
 *
 * Strictly deterministic: uses `input.referenceDate` (`YYYY-MM-DD`) and never
 * calls `new Date()`. Never emits `NaN` for free or missing price entries.
 */
export function calculatePrice(input: CalculatePriceInput): PriceCalculationResult {
  assertValidIsoDate(input.referenceDate, 'referenceDate');

  const { tool, planId, country, billingCycle, platform, eligibility, discounts, fx, referenceDate } =
    input;
  const fallbackCurrency = COUNTRY_CURRENCY_MAP[country];

  let resolvedPlan: Plan | undefined;
  const directPlan = tool.plans.find((plan) => plan.plan_id === planId);

  if (directPlan) {
    if (directPlan.billing_cycle === billingCycle) {
      resolvedPlan = directPlan;
    } else {
      const sibling = findSiblingPlan(tool.plans, directPlan, billingCycle);
      if (!sibling) {
        return buildUnavailableResult(
          tool.slug,
          directPlan.plan_id,
          directPlan.plan_name,
          country,
          billingCycle,
          platform,
          fallbackCurrency,
        );
      }
      resolvedPlan = sibling;
    }
  } else {
    const normalizedPlanId = planId.trim().toLowerCase();
    resolvedPlan =
      tool.plans.find((plan) => plan.plan_id === `${planId}-${billingCycle}`) ??
      tool.plans.find(
        (plan) =>
          plan.plan_name.trim().toLowerCase() === normalizedPlanId &&
          plan.billing_cycle === billingCycle,
      );

    if (!resolvedPlan) {
      throw new Error(`Plan "${planId}" not found in tool "${tool.slug}"`);
    }
  }

  const normalizedEligibility: EligibilityInput =
    eligibility === undefined ||
    eligibility === null ||
    (typeof eligibility === 'string' && eligibility.trim().toLowerCase() === 'none') ||
    (Array.isArray(eligibility) && eligibility.length === 0)
      ? 'none'
      : eligibility;

  const eligibleDiscounts = filterDiscounts(discounts, {
    referenceDate,
    region: country,
    toolSlug: tool.slug,
    planId: resolvedPlan.plan_id,
    eligibility: normalizedEligibility,
    verifiedOnly: true,
  });

  const primaryEval = evaluatePlanForPlatform(
    resolvedPlan,
    country,
    platform,
    fx,
    eligibleDiscounts,
    false,
  );

  // Comparison 1: Same-platform annual vs monthly savings
  let annualSavings: AnnualSavingsComparison | null = null;
  const oppositeCycle: BillingCycle = billingCycle === 'monthly' ? 'annual' : 'monthly';
  const counterpartPlan = findSiblingPlan(tool.plans, resolvedPlan, oppositeCycle);

  if (counterpartPlan) {
    const counterpartDiscounts = filterDiscounts(discounts, {
      referenceDate,
      region: country,
      toolSlug: tool.slug,
      planId: counterpartPlan.plan_id,
      eligibility: normalizedEligibility,
      verifiedOnly: true,
    });
    const monthlyEval =
      billingCycle === 'monthly'
        ? primaryEval
        : evaluatePlanForPlatform(counterpartPlan, country, platform, fx, counterpartDiscounts, false);
    const annualEval =
      billingCycle === 'annual'
        ? primaryEval
        : evaluatePlanForPlatform(counterpartPlan, country, platform, fx, counterpartDiscounts, false);

    if (monthlyEval.priceSource !== 'unavailable' && annualEval.priceSource !== 'unavailable') {
      const annualTotalInMonthlyCurrency = convertCurrency(
        annualEval.rawFinalAnnual,
        annualEval.currency,
        monthlyEval.currency,
        fx,
      );

      if (annualTotalInMonthlyCurrency !== null) {
        if (monthlyEval.rawFinalAnnual <= 0) {
          annualSavings = {
            currency: monthlyEval.currency,
            monthlyPlanAnnualTotal: 0,
            annualPlanAnnualTotal: 0,
            savingsAmount: 0,
            savingsPercent: 0,
          };
        } else {
          const rawDiff = monthlyEval.rawFinalAnnual - annualTotalInMonthlyCurrency;
          annualSavings = {
            currency: monthlyEval.currency,
            monthlyPlanAnnualTotal: roundCurrency(monthlyEval.rawFinalAnnual, monthlyEval.currency),
            annualPlanAnnualTotal: roundCurrency(
              annualTotalInMonthlyCurrency,
              monthlyEval.currency,
            ),
            savingsAmount: roundCurrency(rawDiff, monthlyEval.currency),
            savingsPercent: roundTo((rawDiff / monthlyEval.rawFinalAnnual) * 100, 2),
          };
        }
      }
    }
  }

  // Comparison 2: Same-country web vs official app store price gaps (no FX fallback for app stores)
  const webEval =
    platform === 'web'
      ? primaryEval
      : evaluatePlanForPlatform(resolvedPlan, country, 'web', fx, eligibleDiscounts, false);

  const computeAppStoreGap = (appPlatform: 'ios' | 'android'): AppStoreGap | null => {
    if (webEval.priceSource === 'unavailable') {
      return null;
    }
    const appEval = evaluatePlanForPlatform(
      resolvedPlan,
      country,
      appPlatform,
      fx,
      eligibleDiscounts,
      true,
    );
    if (appEval.priceSource === 'unavailable') {
      return null;
    }

    const appMonthlyInWebCurrency = convertCurrency(
      appEval.rawFinalMonthly,
      appEval.currency,
      webEval.currency,
      fx,
    );
    const appAnnualInWebCurrency = convertCurrency(
      appEval.rawFinalAnnual,
      appEval.currency,
      webEval.currency,
      fx,
    );
    if (appMonthlyInWebCurrency === null || appAnnualInWebCurrency === null) {
      return null;
    }

    const rawMonthlyDiff = appMonthlyInWebCurrency - webEval.rawFinalMonthly;
    const rawAnnualDiff = appAnnualInWebCurrency - webEval.rawFinalAnnual;

    let diffPercent: number | null;
    if (webEval.rawFinalMonthly <= 0) {
      diffPercent = appMonthlyInWebCurrency <= 0 ? 0 : null;
    } else {
      diffPercent = roundTo((rawMonthlyDiff / webEval.rawFinalMonthly) * 100, 2);
    }

    return {
      platform: appPlatform,
      currency: webEval.currency,
      webEffectiveMonthly: roundCurrency(webEval.rawFinalMonthly, webEval.currency),
      appStoreEffectiveMonthly: roundCurrency(appMonthlyInWebCurrency, webEval.currency),
      monthlyDiffAmount: roundCurrency(rawMonthlyDiff, webEval.currency),
      annualDiffAmount: roundCurrency(rawAnnualDiff, webEval.currency),
      diffPercent,
    };
  };

  const appStoreGaps = {
    ios: computeAppStoreGap('ios'),
    android: computeAppStoreGap('android'),
  };
  const webVsAppStoreGap =
    platform === 'ios' ? appStoreGaps.ios : platform === 'android' ? appStoreGaps.android : null;

  if (primaryEval.priceSource === 'unavailable') {
    return {
      ...buildUnavailableResult(
        tool.slug,
        resolvedPlan.plan_id,
        resolvedPlan.plan_name,
        country,
        billingCycle,
        platform,
        primaryEval.currency,
      ),
      annualSavings,
      appStoreGaps,
      webVsAppStoreGap,
    };
  }

  return {
    toolSlug: tool.slug,
    planId: resolvedPlan.plan_id,
    planName: resolvedPlan.plan_name,
    country,
    billingCycle,
    platform,
    currency: primaryEval.currency,
    priceSource: primaryEval.priceSource,
    appliedFxRate: primaryEval.appliedFxRate,
    basePriceBeforeVat: roundCurrency(primaryEval.rawBaseAmount, primaryEval.currency),
    vatIncludedInSource: primaryEval.vatIncludedInSource,
    vatAppliedRate: primaryEval.vatAppliedRate,
    vatAmount: roundCurrency(primaryEval.rawVatAmount, primaryEval.currency),
    usStateTaxExcluded: primaryEval.usStateTaxExcluded,
    subtotalWithVat: roundCurrency(primaryEval.rawSubtotalWithVat, primaryEval.currency),
    effectiveMonthly: Math.max(0, roundCurrency(primaryEval.rawFinalMonthly, primaryEval.currency)),
    annualTotal: Math.max(0, roundCurrency(primaryEval.rawFinalAnnual, primaryEval.currency)),
    appliedDiscountIds: primaryEval.appliedDiscountIds,
    appliedDiscounts: primaryEval.appliedDiscounts,
    totalAnnualDiscountAmount: roundCurrency(
      primaryEval.rawTotalAnnualDiscount,
      primaryEval.currency,
    ),
    annualSavings,
    appStoreGaps,
    webVsAppStoreGap,
  };
}

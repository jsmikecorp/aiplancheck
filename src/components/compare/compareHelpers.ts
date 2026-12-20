import { CORE_TOOL_SLUGS, type Locale } from '../../i18n/common';
import type { EligibilityOptionKey, UseCaseTabKey } from '../../i18n/compare';
import {
  calculatePrice,
  type BillingCycle,
  type Platform,
  type PriceCalculationResult,
} from '../../lib/calculator';
import { filterDiscounts, matchesDiscountPlan } from '../../lib/discounts';
import type { Discount } from '../../schemas/discount';
import type { CurrencyCode, FxData, RegionCode } from '../../schemas/fx';
import type { Plan, Tool } from '../../schemas/tool';

export interface PlanTierOption {
  tierKey: string;
  label: string;
  monthlyPlanId: string | null;
  annualPlanId: string | null;
  fallbackPlanId: string;
  isPendingPlaceholder: boolean;
}

export interface CalculatorEvaluationParams {
  tool: Tool;
  tier: PlanTierOption;
  country: RegionCode;
  billingCycle: BillingCycle;
  platform: Platform;
  eligibility: EligibilityOptionKey;
  discounts: readonly Discount[];
  fx: FxData;
  referenceDate: string;
}

export interface CalculatorEvaluationResult {
  resolvedPlanId: string;
  calculation: PriceCalculationResult;
  activeEligibleDiscounts: Discount[];
  pendingEligibleCount: number;
  otherPlanVerifiedCount: number;
}

/**
 * Formats a Date as local calendar `YYYY-MM-DD`, matching `IsoDateSchema`.
 */
export function getTodayIsoDate(now: Date = new Date()): string {
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Orders the 5 core tools first in canonical order, keeping any extras afterward.
 */
export function orderCoreTools(tools: readonly Tool[]): Tool[] {
  const bySlug = new Map<string, Tool>(tools.map((tool) => [tool.slug, tool]));
  const ordered: Tool[] = [];
  const seen = new Set<string>();

  for (const slug of CORE_TOOL_SLUGS) {
    const found = bySlug.get(slug);
    if (found) {
      ordered.push(found);
      seen.add(found.slug);
    }
  }

  for (const tool of tools) {
    if (!seen.has(tool.slug)) {
      ordered.push(tool);
    }
  }

  return ordered;
}

function normalizePlanBaseId(planId: string): string {
  return planId.trim().toLowerCase().replace(/[-_](monthly|annual)$/i, '');
}

function isPlanAllPricesNull(plan: Plan): boolean {
  if (plan.usd_base_price !== null) {
    return false;
  }
  return !Object.values(plan.official_local_prices).some((platforms) =>
    platforms
      ? Object.values(platforms).some((entry) => entry !== undefined && entry.amount !== null)
      : false,
  );
}

/**
 * Groups monthly/annual sibling plans for display in the plan tier dropdown.
 */
export function groupToolPlanTiers(tool: Tool): PlanTierOption[] {
  const groups = new Map<string, PlanTierOption>();
  const keyByBaseId = new Map<string, string>();
  const keyByName = new Map<string, string>();

  for (const plan of tool.plans) {
    const normalizedName = plan.plan_name.trim().toLowerCase();
    const baseId = normalizePlanBaseId(plan.plan_id);
    const existingKey = keyByName.get(normalizedName) ?? keyByBaseId.get(baseId);
    const tierKey = existingKey ?? (normalizedName || baseId);

    const isPending =
      normalizedName === 'pending verification' || isPlanAllPricesNull(plan);

    const existing = groups.get(tierKey);
    if (existing) {
      if (plan.billing_cycle === 'monthly' && existing.monthlyPlanId === null) {
        existing.monthlyPlanId = plan.plan_id;
      }
      if (plan.billing_cycle === 'annual' && existing.annualPlanId === null) {
        existing.annualPlanId = plan.plan_id;
      }
      existing.isPendingPlaceholder = existing.isPendingPlaceholder && isPending;
    } else {
      groups.set(tierKey, {
        tierKey,
        label: plan.plan_name,
        monthlyPlanId: plan.billing_cycle === 'monthly' ? plan.plan_id : null,
        annualPlanId: plan.billing_cycle === 'annual' ? plan.plan_id : null,
        fallbackPlanId: plan.plan_id,
        isPendingPlaceholder: isPending,
      });
    }

    keyByBaseId.set(baseId, tierKey);
    if (normalizedName.length > 0) {
      keyByName.set(normalizedName, tierKey);
    }
  }

  return Array.from(groups.values());
}

/**
 * Picks the plan_id matching the requested billing cycle, falling back cleanly
 * when only one cycle exists for a tier.
 */
export function resolvePlanIdForCycle(
  tier: PlanTierOption,
  billingCycle: BillingCycle,
): string {
  if (billingCycle === 'monthly' && tier.monthlyPlanId !== null) {
    return tier.monthlyPlanId;
  }
  if (billingCycle === 'annual' && tier.annualPlanId !== null) {
    return tier.annualPlanId;
  }
  return tier.fallbackPlanId;
}

/**
 * Selects the representative plan used for Axis ① pricing in the matrix table.
 */
export function selectRepresentativePlan(tool: Tool): Plan {
  const monthlyPaid = tool.plans.find(
    (plan) =>
      plan.billing_cycle === 'monthly' &&
      plan.usd_base_price !== null &&
      plan.usd_base_price > 0,
  );
  if (monthlyPaid) {
    return monthlyPaid;
  }

  const monthlyAny = tool.plans.find((plan) => plan.billing_cycle === 'monthly');
  if (monthlyAny) {
    return monthlyAny;
  }

  return tool.plans[0];
}

export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode,
  locale: Locale,
): string {
  if (!Number.isFinite(amount)) {
    return '';
  }
  const decimals = currency === 'KRW' || currency === 'JPY' ? 0 : 2;
  return new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatSignedCurrencyDiff(
  amount: number,
  currency: CurrencyCode,
  locale: Locale,
): string {
  if (!Number.isFinite(amount)) {
    return '';
  }
  const absFormatted = formatCurrencyAmount(Math.abs(amount), currency, locale);
  if (amount > 0) {
    return `+${absFormatted}`;
  }
  if (amount < 0) {
    return `-${absFormatted}`;
  }
  return absFormatted;
}

export function formatPercent(
  percent: number,
  locale: Locale,
  signed = false,
): string {
  if (!Number.isFinite(percent)) {
    return '';
  }
  const formattedAbs = new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Math.abs(percent));
  if (percent < 0) {
    return `-${formattedAbs}%`;
  }
  if (signed && percent > 0) {
    return `+${formattedAbs}%`;
  }
  return `${formattedAbs}%`;
}

export function formatTokenCount(
  tokens: number | null,
  locale: Locale,
): string | null {
  if (tokens === null || !Number.isFinite(tokens) || tokens <= 0) {
    return null;
  }
  if (tokens >= 1_000_000) {
    const val = tokens / 1_000_000;
    const formatted = new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
    }).format(val);
    return `${formatted}M`;
  }
  if (tokens >= 1_000) {
    return `${Math.round(tokens / 1_000)}K`;
  }
  return String(tokens);
}

/**
 * Parses URL query params emitted by the Home quiz (`?use=...&korean=...&tools=...`)
 * into safe initial selections for the compare matrix and calculator.
 */
export function parseCompareQueryParams(
  search: string,
  availableSlugs: readonly string[],
): {
  toolSlug: string | null;
  tab: UseCaseTabKey | null;
} {
  const params = new URLSearchParams(search);
  const slugSet = new Set(availableSlugs.map((slug) => slug.toLowerCase()));

  let toolSlug: string | null = null;
  const toolsRaw = params.get('tools');
  if (toolsRaw) {
    const candidates = toolsRaw
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter((item) => item.length > 0);
    const match = candidates.find((candidate) => slugSet.has(candidate));
    if (match) {
      toolSlug = match;
    }
  }

  const useParam = params.get('use')?.trim().toLowerCase() ?? null;
  const koreanParam = params.get('korean')?.trim().toLowerCase() ?? null;

  let tab: UseCaseTabKey | null = null;
  if (useParam === 'writing' || useParam === 'coding' || useParam === 'research') {
    tab = useParam;
  } else if (koreanParam === 'high') {
    tab = 'korean';
  } else if (useParam === 'all' || useParam === 'korean') {
    tab = useParam;
  }

  return { toolSlug, tab };
}

/**
 * Evaluates a calculator selection strictly via the unit-tested Stage 3 engines
 * (`calculatePrice` and `filterDiscounts`). Contains zero duplicate pricing logic.
 */
export function evaluateCalculatorSelection(
  params: CalculatorEvaluationParams,
): CalculatorEvaluationResult {
  const resolvedPlanId = resolvePlanIdForCycle(params.tier, params.billingCycle);

  const calculation = calculatePrice({
    tool: params.tool,
    planId: resolvedPlanId,
    country: params.country,
    billingCycle: params.billingCycle,
    platform: params.platform,
    eligibility: params.eligibility,
    discounts: params.discounts,
    fx: params.fx,
    referenceDate: params.referenceDate,
  });

  const activeEligibleDiscounts =
    params.eligibility === 'none'
      ? []
      : filterDiscounts(params.discounts, {
          referenceDate: params.referenceDate,
          region: params.country,
          toolSlug: params.tool.slug,
          planId: resolvedPlanId,
          eligibility: params.eligibility,
        });

  const pendingEligibleCount = activeEligibleDiscounts.filter(
    (discount) =>
      discount.verification_status === 'pending' || discount.discount_value === null,
  ).length;

  const otherPlanVerifiedCount =
    params.eligibility === 'none'
      ? 0
      : filterDiscounts(params.discounts, {
          referenceDate: params.referenceDate,
          region: params.country,
          toolSlug: params.tool.slug,
          eligibility: params.eligibility,
          verifiedOnly: true,
        }).filter((discount) => !matchesDiscountPlan(discount, resolvedPlanId)).length;

  return {
    resolvedPlanId,
    calculation,
    activeEligibleDiscounts,
    pendingEligibleCount,
    otherPlanVerifiedCount,
  };
}

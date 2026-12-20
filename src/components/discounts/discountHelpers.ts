import { CORE_TOOL_SLUGS, REGIONS, type Locale } from '../../i18n/common';
import type {
  DiscountFilterTabKey,
  DiscountSortMode,
  KrLocalChannelKey,
} from '../../i18n/discounts';
import { calculatePrice } from '../../lib/calculator';
import { sortDiscountsByExpiration } from '../../lib/discounts';
import type { Discount } from '../../schemas/discount';
import { IsoDateSchema, type CurrencyCode, type FxData, type RegionCode } from '../../schemas/fx';
import type { OfficialLocalPriceEntry, Plan, Tool } from '../../schemas/tool';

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
 * Orders core tools in canonical order (`CORE_TOOL_SLUGS`), keeping any extras afterward.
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

/**
 * Matches a discount against one of the 7 Discounts Hub filter tabs.
 * `kr_partner` groups both Korean telecom bundles (`telecom_kr`) and AI discount cards (`card_kr`).
 */
export function matchesDiscountFilterTab(
  discount: Pick<Discount, 'type'>,
  tab: DiscountFilterTabKey,
): boolean {
  if (tab === 'all') {
    return true;
  }
  if (tab === 'kr_partner') {
    return discount.type === 'telecom_kr' || discount.type === 'card_kr';
  }
  return discount.type === tab;
}

function compareExpirationOrder(a: Discount, b: Discount): number {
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
}

/**
 * Non-mutating sort by user-selected mode:
 * - `expiring_soon`: soonest expiration first, ongoing (`null`) last.
 * - `by_tool`: canonical tool order, then expiration order within each tool.
 */
export function sortDiscountsByMode(
  discounts: readonly Discount[],
  mode: DiscountSortMode,
  orderedToolSlugs: readonly string[] = CORE_TOOL_SLUGS,
): Discount[] {
  if (mode === 'expiring_soon') {
    return sortDiscountsByExpiration(discounts);
  }

  const rankBySlug = new Map<string, number>();
  orderedToolSlugs.forEach((slug, index) => {
    rankBySlug.set(slug, index);
  });

  return [...discounts].sort((a, b) => {
    const rankA = rankBySlug.get(a.tool_slug) ?? Number.MAX_SAFE_INTEGER;
    const rankB = rankBySlug.get(b.tool_slug) ?? Number.MAX_SAFE_INTEGER;
    if (rankA !== rankB) {
      return rankA - rankB;
    }
    const slugCmp = a.tool_slug.localeCompare(b.tool_slug);
    if (slugCmp !== 0) {
      return slugCmp;
    }
    return compareExpirationOrder(a, b);
  });
}

/**
 * Checks whether an ISO expiration date is strictly earlier than `referenceDate`.
 * - `expiresAt === null`: ongoing (never expired).
 * - `expiresAt === referenceDate`: still active on the expiry date (inclusive).
 * - `expiresAt < referenceDate`: expired.
 */
export function isExpiredAtIsoDate(
  expiresAt: string | null | undefined,
  referenceDate: string,
): boolean {
  if (!expiresAt) {
    return false;
  }
  if (!IsoDateSchema.safeParse(referenceDate).success) {
    return false;
  }
  if (!IsoDateSchema.safeParse(expiresAt).success) {
    return false;
  }
  return expiresAt < referenceDate;
}

/**
 * Formats a currency amount deterministically with zero decimal places for KRW/JPY.
 */
export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode,
  locale: Locale,
): string {
  const decimals = currency === 'KRW' || currency === 'JPY' ? 0 : 2;
  return new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/**
 * Formats a verified discount value badge string.
 * Returns `null` for `pending` discounts or `null` values (never guesses numbers).
 */
export function formatDiscountBadgeValue(
  discount: Discount,
  locale: Locale,
): string | null {
  if (discount.verification_status !== 'verified' || discount.discount_value === null) {
    return null;
  }

  switch (discount.discount_kind) {
    case 'percent':
      return `${discount.discount_value}% OFF`;
    case 'free_months':
      return locale === 'ko'
        ? `${discount.discount_value}개월 무료`
        : `${discount.discount_value} mo free`;
    case 'fixed_amount':
    case 'credit': {
      if (!discount.currency) {
        return null;
      }
      const formatted = formatCurrencyAmount(discount.discount_value, discount.currency, locale);
      if (discount.discount_kind === 'credit') {
        return locale === 'ko' ? `${formatted} 크레딧` : `${formatted} credit`;
      }
      return locale === 'ko' ? `${formatted} 할인` : `${formatted} off`;
    }
  }
}

/**
 * Maps a Korean telecom/card discount entry to one of the 4 monitored channel cards.
 */
export function matchKoreanChannel(discount: Discount): KrLocalChannelKey | null {
  if (discount.type === 'card_kr') {
    return 'ai_cards';
  }
  if (discount.type !== 'telecom_kr') {
    return null;
  }

  const haystack = [
    discount.title_ko,
    discount.title_en,
    discount.eligibility,
    discount.description_ko,
    discount.description_en,
  ]
    .join(' ')
    .toLowerCase();

  if (
    haystack.includes('t우주') ||
    haystack.includes('t-universe') ||
    haystack.includes('t universe')
  ) {
    return 'skt_t_universe';
  }
  if (haystack.includes('유독') || haystack.includes('udok') || haystack.includes('lg u+') || haystack.includes('lgu')) {
    return 'lgu_udok';
  }
  if (
    /\bkt\b/.test(haystack) ||
    haystack.includes('콘텐츠페이') ||
    haystack.includes('content pay')
  ) {
    return 'kt_content_pay';
  }
  return null;
}

export function selectRepresentativePlan(tool: Tool): Plan {
  const paidMonthly = tool.plans.find(
    (plan) =>
      plan.billing_cycle === 'monthly' &&
      plan.usd_base_price !== null &&
      plan.usd_base_price > 0,
  );
  if (paidMonthly) {
    return paidMonthly;
  }
  const anyMonthly = tool.plans.find((plan) => plan.billing_cycle === 'monthly');
  if (anyMonthly) {
    return anyMonthly;
  }
  return tool.plans[0];
}

export interface RegionalPriceCell {
  region: RegionCode;
  officialWeb: OfficialLocalPriceEntry | null;
  fxFallbackWeb: {
    amount: number;
    currency: CurrencyCode;
    vatIncludedInSource: boolean | null;
    usStateTaxExcluded: boolean;
    appliedFxRate: number | null;
  } | null;
  isPending: boolean;
}

export interface RegionalPricingRow {
  toolSlug: string;
  toolName: string;
  planName: string;
  billingCycle: Plan['billing_cycle'];
  lastVerified: string;
  cells: Record<RegionCode, RegionalPriceCell>;
}

/**
 * Builds the `US | KR | EU | JP` regional official price comparison rows.
 * Strictly separates `official_local_prices` from `fx_converted` fallback estimates.
 */
export function buildRegionalPricingRows(
  tools: readonly Tool[],
  fx: FxData,
  referenceDate: string,
): RegionalPricingRow[] {
  const ordered = orderCoreTools(tools);

  return ordered.map((tool) => {
    const plan = selectRepresentativePlan(tool);
    const cells = {} as Record<RegionCode, RegionalPriceCell>;

    for (const region of REGIONS) {
      const rawWeb = plan.official_local_prices[region]?.web ?? null;
      const hasOfficial = rawWeb !== null && rawWeb.amount !== null && rawWeb.vat_included !== null;

      let fxFallbackWeb: RegionalPriceCell['fxFallbackWeb'] = null;
      if (!hasOfficial) {
        const calc = calculatePrice({
          tool,
          planId: plan.plan_id,
          country: region,
          billingCycle: plan.billing_cycle,
          platform: 'web',
          eligibility: 'none',
          discounts: [],
          fx,
          referenceDate,
        });
        if (calc.priceSource === 'fx_converted' && calc.basePriceBeforeVat !== null) {
          fxFallbackWeb = {
            amount: calc.basePriceBeforeVat,
            currency: calc.currency,
            vatIncludedInSource: calc.vatIncludedInSource,
            usStateTaxExcluded: calc.usStateTaxExcluded,
            appliedFxRate: calc.appliedFxRate,
          };
        }
      }

      cells[region] = {
        region,
        officialWeb: hasOfficial ? rawWeb : null,
        fxFallbackWeb,
        isPending: !hasOfficial && fxFallbackWeb === null,
      };
    }

    return {
      toolSlug: tool.slug,
      toolName: tool.name,
      planName: plan.plan_name,
      billingCycle: plan.billing_cycle,
      lastVerified: tool.last_verified,
      cells,
    };
  });
}

import { REGIONS, type Locale } from '../../i18n/common';
import { calculatePrice } from '../../lib/calculator';
import type { CurrencyCode, FxData, RegionCode } from '../../schemas/fx';
import type { OfficialLocalPriceEntry, Plan, Tool } from '../../schemas/tool';
import { buildOfferSchema, type OfferSchema } from '../seo/jsonLdHelpers';

export interface ToolLinkState {
  isAffiliate: boolean;
  href: string;
  rel: 'noopener noreferrer' | 'noopener noreferrer sponsored';
  officialUrl: string;
}

/**
 * Resolves the primary CTA link state strictly per compliance rules:
 * - Uses `affiliate_url` with FTC/KFTC disclosure ONLY when
 *   `monetization_type === 'affiliate'` AND `affiliate_url` is non-null.
 * - Otherwise uses `source_url` as a plain editorial link (`rel="noopener noreferrer"`).
 */
export function resolveToolLinkState(
  tool: Pick<Tool, 'monetization_type' | 'source_url' | 'affiliate_url'>,
): ToolLinkState {
  if (tool.monetization_type === 'affiliate' && tool.affiliate_url !== null) {
    return {
      isAffiliate: true,
      href: tool.affiliate_url,
      rel: 'noopener noreferrer sponsored',
      officialUrl: tool.source_url,
    };
  }

  return {
    isAffiliate: false,
    href: tool.source_url,
    rel: 'noopener noreferrer',
    officialUrl: tool.source_url,
  };
}

export interface ToolPlanRegionPricingRow {
  planId: string;
  planName: string;
  billingCycle: Plan['billing_cycle'];
  officialWeb: OfficialLocalPriceEntry | null;
  officialIos: OfficialLocalPriceEntry | null;
  officialAndroid: OfficialLocalPriceEntry | null;
  fxEstimateWeb: {
    amount: number;
    currency: CurrencyCode;
    vatIncludedInSource: boolean | null;
    usStateTaxExcluded: boolean;
    appliedFxRate: number | null;
    fxUpdatedAt: string;
  } | null;
}

function getVerifiedOfficialEntry(
  entry: OfficialLocalPriceEntry | undefined,
): OfficialLocalPriceEntry | null {
  if (!entry || entry.amount === null || entry.vat_included === null) {
    return null;
  }
  return entry;
}

/**
 * Builds plan-by-region pricing matrices separating fixed official local prices
 * from FX-converted Web estimates calculated via `calculatePrice`.
 */
export function buildToolPlanPricingMatrix(
  tool: Tool,
  fx: FxData,
  referenceDate: string,
): Record<RegionCode, ToolPlanRegionPricingRow[]> {
  const matrix = {} as Record<RegionCode, ToolPlanRegionPricingRow[]>;

  for (const region of REGIONS) {
    matrix[region] = tool.plans.map((plan) => {
      const local = plan.official_local_prices[region];
      const officialWeb = getVerifiedOfficialEntry(local?.web);
      const officialIos = getVerifiedOfficialEntry(local?.ios);
      const officialAndroid = getVerifiedOfficialEntry(local?.android);

      let fxEstimateWeb: ToolPlanRegionPricingRow['fxEstimateWeb'] = null;
      if (!officialWeb) {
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
          fxEstimateWeb = {
            amount: calc.basePriceBeforeVat,
            currency: calc.currency,
            vatIncludedInSource: calc.vatIncludedInSource,
            usStateTaxExcluded: calc.usStateTaxExcluded,
            appliedFxRate: calc.appliedFxRate,
            fxUpdatedAt: fx.updated_at,
          };
        }
      }

      return {
        planId: plan.plan_id,
        planName: plan.plan_name,
        billingCycle: plan.billing_cycle,
        officialWeb,
        officialIos,
        officialAndroid,
        fxEstimateWeb,
      };
    });
  }

  return matrix;
}

/**
 * Extracts verified `Offer` entries strictly matching the primary visible Web price
 * for the page's locale (`KR` for `ko`, `US` for `en`).
 * Returns `[]` for `pending` tools or null prices so `SoftwareApplication` omits `offers`.
 */
export function extractVisibleVerifiedOffers(
  tool: Tool,
  locale: Locale,
): OfferSchema[] {
  if (tool.verification_status !== 'verified') {
    return [];
  }

  const primaryRegion: RegionCode = locale === 'ko' ? 'KR' : 'US';
  const offers: OfferSchema[] = [];

  for (const plan of tool.plans) {
    const officialWeb = getVerifiedOfficialEntry(plan.official_local_prices[primaryRegion]?.web);

    let price: number | null = null;
    let currency: CurrencyCode | null = null;

    if (officialWeb && officialWeb.amount !== null) {
      price = officialWeb.amount;
      currency = officialWeb.currency;
    } else if (
      primaryRegion === 'US' &&
      plan.usd_base_price !== null &&
      plan.usd_vat_included !== null
    ) {
      price = plan.usd_base_price;
      currency = 'USD';
    }

    const offer = buildOfferSchema({
      price,
      priceCurrency: currency,
      name: `${plan.plan_name} (${plan.billing_cycle})`,
      url: tool.source_url,
    });

    if (offer) {
      offers.push(offer);
    }
  }

  return offers;
}

/**
 * Non-mutating descending sort for `change_log` entries (newest date first).
 */
export function sortChangeLogDescending(
  entries: Tool['change_log'],
): Tool['change_log'] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Formats positive integer token counts (`128K`, `1M`) or returns `null` when unavailable.
 */
export function formatTokenCount(
  tokens: number | null,
  locale: Locale,
): string | null {
  if (tokens === null || !Number.isFinite(tokens) || tokens <= 0) {
    return null;
  }
  if (tokens >= 1_000_000) {
    const formatted = new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
    }).format(tokens / 1_000_000);
    return `${formatted}M`;
  }
  if (tokens >= 1_000) {
    return `${Math.round(tokens / 1_000)}K`;
  }
  return String(tokens);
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

import type { Discount } from '../schemas/discount';
import { IsoDateSchema, type RegionCode } from '../schemas/fx';

const MS_PER_DAY = 86_400_000;

export type EligibilityInput = string | readonly string[] | null | undefined;

export interface DiscountFilterOptions {
  referenceDate: string;
  region?: RegionCode;
  toolSlug?: string;
  planId?: string;
  eligibility?: EligibilityInput;
  verifiedOnly?: boolean;
}

/**
 * Validates that a string is a real ISO calendar date (YYYY-MM-DD).
 * Throws an explicit Error on malformed or impossible dates (e.g. 2026-02-30).
 */
export function assertValidIsoDate(value: string, label = 'referenceDate'): void {
  const result = IsoDateSchema.safeParse(value);
  if (!result.success) {
    throw new Error(
      `Invalid ${label}: "${value}". Expected valid ISO calendar date (YYYY-MM-DD).`,
    );
  }
}

function parseIsoDateToUtcMs(isoDate: string, label: string): number {
  assertValidIsoDate(isoDate, label);
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  return Date.UTC(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
}

/**
 * Returns true if the discount is active on `referenceDate`.
 * - `expires_at === null`: always active (permanent).
 * - `expires_at === referenceDate`: active (expiry-day boundary is inclusive).
 * - `expires_at < referenceDate`: expired (excluded).
 *
 * Strictly deterministic: never reads current system time (`new Date()`).
 */
export function isDiscountActive(
  discount: Pick<Discount, 'expires_at'>,
  referenceDate: string,
): boolean {
  assertValidIsoDate(referenceDate, 'referenceDate');
  if (discount.expires_at === null) {
    return true;
  }
  assertValidIsoDate(discount.expires_at, 'discount.expires_at');
  return discount.expires_at >= referenceDate;
}

/**
 * Returns true if the discount has strictly expired before `referenceDate`.
 */
export function isDiscountExpired(
  discount: Pick<Discount, 'expires_at'>,
  referenceDate: string,
): boolean {
  return !isDiscountActive(discount, referenceDate);
}

/**
 * Returns the signed integer day difference (`expires_at - referenceDate`).
 * - Positive: days remaining before expiration.
 * - `0`: expires on `referenceDate` (still active).
 * - Negative: days past expiration.
 * - `null`: permanent discount (`expires_at === null`).
 */
export function getDaysUntilExpiration(
  discount: Pick<Discount, 'expires_at'>,
  referenceDate: string,
): number | null {
  const referenceMs = parseIsoDateToUtcMs(referenceDate, 'referenceDate');
  if (discount.expires_at === null) {
    return null;
  }
  const expiresMs = parseIsoDateToUtcMs(discount.expires_at, 'discount.expires_at');
  return Math.round((expiresMs - referenceMs) / MS_PER_DAY);
}

/**
 * Returns true if the discount applies to the requested region.
 * Discounts tagged with `GLOBAL` match every region (`US`, `KR`, `EU`, `JP`).
 */
export function matchesDiscountRegion(
  discount: Pick<Discount, 'regions'>,
  region: RegionCode,
): boolean {
  return discount.regions.includes('GLOBAL') || discount.regions.includes(region);
}

/**
 * Returns true if the discount applies to the requested `planId`.
 * - `applicable_plan_ids === null`: applies to all plans of `tool_slug`.
 * - `applicable_plan_ids` is `[]`: applies to none of the individual plans in `tools.json`.
 * - Otherwise matches only when `planId` is explicitly included.
 */
export function matchesDiscountPlan(
  discount: Pick<Discount, 'applicable_plan_ids'>,
  planId: string,
): boolean {
  if (discount.applicable_plan_ids === null) {
    return true;
  }
  if (discount.applicable_plan_ids.length === 0) {
    return false;
  }
  return discount.applicable_plan_ids.includes(planId);
}

/**
 * Matches a discount against user eligibility input.
 * - `undefined`: no eligibility filter applied (matches all).
 * - `null`, `''`, `[]`, or `'none'` only: matches nothing.
 * - `'all'` included in tokens: matches all.
 * - Otherwise matches if any normalized token equals `discount.type`,
 *   equals `discount.eligibility`, or is a substring of `discount.eligibility`
 *   (case-insensitive).
 */
export function matchesDiscountEligibility(
  discount: Pick<Discount, 'type' | 'eligibility'>,
  eligibility: EligibilityInput,
): boolean {
  if (eligibility === undefined) {
    return true;
  }
  if (eligibility === null) {
    return false;
  }

  const rawTokens = typeof eligibility === 'string' ? [eligibility] : [...eligibility];
  const tokens = rawTokens
    .map((token) => token.trim().toLowerCase())
    .filter((token) => token.length > 0);

  if (tokens.length === 0 || tokens.every((token) => token === 'none')) {
    return false;
  }

  if (tokens.includes('all')) {
    return true;
  }

  const activeTokens = tokens.filter((token) => token !== 'none');
  const discountTypeLower = discount.type.toLowerCase();
  const discountEligibilityLower = discount.eligibility.trim().toLowerCase();

  return activeTokens.some(
    (token) =>
      discountTypeLower === token ||
      discountEligibilityLower === token ||
      discountEligibilityLower.includes(token),
  );
}

/**
 * Non-mutating sort: soonest expiration first, permanent (`expires_at === null`) last.
 * Ties are broken deterministically by `id` ascending.
 */
export function sortDiscountsByExpiration(discounts: readonly Discount[]): Discount[] {
  return [...discounts].sort((a, b) => {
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
}

/**
 * Filters discounts deterministically by expiration (`referenceDate`), region,
 * toolSlug, eligibility, and optional verification status, then sorts by
 * soonest expiration (permanent discounts last).
 */
export function filterDiscounts(
  discounts: readonly Discount[],
  options: DiscountFilterOptions,
): Discount[] {
  assertValidIsoDate(options.referenceDate, 'referenceDate');

  const filtered = discounts.filter((discount) => {
    if (!isDiscountActive(discount, options.referenceDate)) {
      return false;
    }
    if (options.region !== undefined && !matchesDiscountRegion(discount, options.region)) {
      return false;
    }
    if (options.toolSlug !== undefined && discount.tool_slug !== options.toolSlug) {
      return false;
    }
    if (options.planId !== undefined && !matchesDiscountPlan(discount, options.planId)) {
      return false;
    }
    if (
      options.eligibility !== undefined &&
      !matchesDiscountEligibility(discount, options.eligibility)
    ) {
      return false;
    }
    if (
      options.verifiedOnly === true &&
      !(discount.verification_status === 'verified' && discount.discount_value !== null)
    ) {
      return false;
    }
    return true;
  });

  return sortDiscountsByExpiration(filtered);
}

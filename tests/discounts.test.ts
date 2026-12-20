import { describe, expect, it } from 'vitest';
import type { Discount } from '../src/schemas/discount';
import {
  filterDiscounts,
  getDaysUntilExpiration,
  isDiscountActive,
  isDiscountExpired,
  matchesDiscountEligibility,
  matchesDiscountPlan,
  matchesDiscountRegion,
  sortDiscountsByExpiration,
} from '../src/lib/discounts';

function makeDiscount(overrides: Partial<Discount> = {}): Discount {
  return {
    id: 'disc-default',
    tool_slug: 'chatgpt',
    type: 'student',
    title_en: 'Sample Discount',
    title_ko: '샘플 할인',
    description_en: 'Deterministic test fixture.',
    description_ko: '결정론적 테스트 픽스처.',
    discount_kind: 'percent',
    discount_value: 20,
    currency: null,
    applicable_plan_ids: null,
    stackable: false,
    expires_at: '2026-12-31',
    regions: ['GLOBAL'],
    eligibility: 'Verified university student',
    source_url: 'https://example.com/discount',
    last_verified: '2026-12-01',
    verification_status: 'verified',
    ...overrides,
  };
}

describe('discounts engine (src/lib/discounts.ts)', () => {
  describe('deterministic expiration boundaries', () => {
    const expiring = makeDiscount({ id: 'disc-exp', expires_at: '2026-12-20' });
    const permanent = makeDiscount({ id: 'disc-perm', expires_at: null });

    it('treats the day before expiry as active with 1 day remaining', () => {
      expect(isDiscountActive(expiring, '2026-12-19')).toBe(true);
      expect(isDiscountExpired(expiring, '2026-12-19')).toBe(false);
      expect(getDaysUntilExpiration(expiring, '2026-12-19')).toBe(1);
    });

    it('treats the exact expiry day as active (inclusive boundary) with 0 days remaining', () => {
      expect(isDiscountActive(expiring, '2026-12-20')).toBe(true);
      expect(isDiscountExpired(expiring, '2026-12-20')).toBe(false);
      expect(getDaysUntilExpiration(expiring, '2026-12-20')).toBe(0);
    });

    it('treats the day after expiry as expired with -1 days remaining', () => {
      expect(isDiscountActive(expiring, '2026-12-21')).toBe(false);
      expect(isDiscountExpired(expiring, '2026-12-21')).toBe(true);
      expect(getDaysUntilExpiration(expiring, '2026-12-21')).toBe(-1);
    });

    it('treats permanent discounts (expires_at === null) as always active', () => {
      expect(isDiscountActive(permanent, '2020-01-01')).toBe(true);
      expect(isDiscountActive(permanent, '2099-12-31')).toBe(true);
      expect(isDiscountExpired(permanent, '2099-12-31')).toBe(false);
      expect(getDaysUntilExpiration(permanent, '2026-12-20')).toBeNull();
    });

    it('throws an explicit error on invalid referenceDate values', () => {
      expect(() => isDiscountActive(expiring, '2026-02-30')).toThrow(/Invalid referenceDate/);
      expect(() => filterDiscounts([], { referenceDate: 'not-a-date' })).toThrow(
        /Invalid referenceDate/,
      );
    });
  });

  describe('region filtering', () => {
    const globalDiscount = makeDiscount({ id: 'disc-global', regions: ['GLOBAL'] });
    const krOnlyDiscount = makeDiscount({ id: 'disc-kr', regions: ['KR'] });
    const euJpDiscount = makeDiscount({ id: 'disc-eu-jp', regions: ['EU', 'JP'] });

    it('matches GLOBAL discounts across all supported regions', () => {
      expect(matchesDiscountRegion(globalDiscount, 'US')).toBe(true);
      expect(matchesDiscountRegion(globalDiscount, 'KR')).toBe(true);
      expect(matchesDiscountRegion(globalDiscount, 'EU')).toBe(true);
      expect(matchesDiscountRegion(globalDiscount, 'JP')).toBe(true);
    });

    it('restricts regional discounts strictly to listed regions', () => {
      expect(matchesDiscountRegion(krOnlyDiscount, 'KR')).toBe(true);
      expect(matchesDiscountRegion(krOnlyDiscount, 'US')).toBe(false);
      expect(matchesDiscountRegion(euJpDiscount, 'EU')).toBe(true);
      expect(matchesDiscountRegion(euJpDiscount, 'JP')).toBe(true);
      expect(matchesDiscountRegion(euJpDiscount, 'KR')).toBe(false);
    });
  });

  describe('plan scope filtering (applicable_plan_ids)', () => {
    const allPlansDiscount = makeDiscount({ id: 'disc-all', applicable_plan_ids: null });
    const orgOnlyDiscount = makeDiscount({ id: 'disc-org', applicable_plan_ids: [] });
    const proOnlyDiscount = makeDiscount({
      id: 'disc-pro',
      applicable_plan_ids: ['pro-monthly', 'pro-annual'],
    });

    it('matches null for all plans, [] for none, and explicit list only when planId matches', () => {
      expect(matchesDiscountPlan(allPlansDiscount, 'plus-monthly')).toBe(true);
      expect(matchesDiscountPlan(orgOnlyDiscount, 'plus-monthly')).toBe(false);
      expect(matchesDiscountPlan(orgOnlyDiscount, 'pro-monthly')).toBe(false);
      expect(matchesDiscountPlan(proOnlyDiscount, 'pro-monthly')).toBe(true);
      expect(matchesDiscountPlan(proOnlyDiscount, 'pro-annual')).toBe(true);
      expect(matchesDiscountPlan(proOnlyDiscount, 'ultra-monthly')).toBe(false);
    });

    it('filters discounts by planId inside filterDiscounts', () => {
      const list = [allPlansDiscount, orgOnlyDiscount, proOnlyDiscount];
      expect(
        filterDiscounts(list, { referenceDate: '2026-12-20', planId: 'pro-monthly' }).map(
          (d) => d.id,
        ),
      ).toEqual(['disc-all', 'disc-pro']);
      expect(
        filterDiscounts(list, { referenceDate: '2026-12-20', planId: 'ultra-monthly' }).map(
          (d) => d.id,
        ),
      ).toEqual(['disc-all']);
    });
  });

  describe('eligibility filtering', () => {
    const studentDiscount = makeDiscount({
      id: 'disc-student',
      type: 'student',
      eligibility: 'Enrolled university student (.edu email)',
    });
    const telecomDiscount = makeDiscount({
      id: 'disc-telecom',
      type: 'telecom_kr',
      eligibility: 'SKT T-Membership VIP',
    });

    it('matches by discount type and case-insensitive eligibility keyword', () => {
      expect(matchesDiscountEligibility(studentDiscount, 'student')).toBe(true);
      expect(matchesDiscountEligibility(studentDiscount, 'UNIVERSITY')).toBe(true);
      expect(matchesDiscountEligibility(telecomDiscount, 'telecom_kr')).toBe(true);
      expect(matchesDiscountEligibility(telecomDiscount, 't-membership')).toBe(true);
      expect(matchesDiscountEligibility(telecomDiscount, 'student')).toBe(false);
    });

    it('supports array eligibility tokens, "all", and excludes everything on "none"/empty/null', () => {
      expect(matchesDiscountEligibility(telecomDiscount, ['student', 'telecom_kr'])).toBe(true);
      expect(matchesDiscountEligibility(studentDiscount, 'all')).toBe(true);
      expect(matchesDiscountEligibility(studentDiscount, 'none')).toBe(false);
      expect(matchesDiscountEligibility(studentDiscount, [])).toBe(false);
      expect(matchesDiscountEligibility(studentDiscount, null)).toBe(false);
    });
  });

  describe('sorting and combined filterDiscounts', () => {
    it('sorts soonest expiration first, permanent discounts last, breaks ties by id, without mutating input', () => {
      const input: Discount[] = [
        makeDiscount({ id: 'disc-perm-b', expires_at: null }),
        makeDiscount({ id: 'disc-later', expires_at: '2027-03-01' }),
        makeDiscount({ id: 'disc-soon-b', expires_at: '2026-12-20' }),
        makeDiscount({ id: 'disc-perm-a', expires_at: null }),
        makeDiscount({ id: 'disc-soon-a', expires_at: '2026-12-20' }),
      ];
      const originalIds = input.map((d) => d.id);

      const sorted = sortDiscountsByExpiration(input);
      expect(sorted.map((d) => d.id)).toEqual([
        'disc-soon-a',
        'disc-soon-b',
        'disc-later',
        'disc-perm-a',
        'disc-perm-b',
      ]);
      // Input array must remain unmutated
      expect(input.map((d) => d.id)).toEqual(originalIds);
    });

    it('filters by referenceDate boundary, region, toolSlug, eligibility, and verifiedOnly together', () => {
      const discounts: Discount[] = [
        makeDiscount({
          id: 'expired-yesterday',
          tool_slug: 'chatgpt',
          expires_at: '2026-12-19',
          regions: ['KR'],
          type: 'student',
        }),
        makeDiscount({
          id: 'valid-today',
          tool_slug: 'chatgpt',
          expires_at: '2026-12-20',
          regions: ['KR'],
          type: 'student',
        }),
        makeDiscount({
          id: 'valid-global-perm',
          tool_slug: 'chatgpt',
          expires_at: null,
          regions: ['GLOBAL'],
          type: 'student',
        }),
        makeDiscount({
          id: 'wrong-region',
          tool_slug: 'chatgpt',
          expires_at: '2026-12-25',
          regions: ['US'],
          type: 'student',
        }),
        makeDiscount({
          id: 'wrong-tool',
          tool_slug: 'claude',
          expires_at: '2026-12-25',
          regions: ['KR'],
          type: 'student',
        }),
        makeDiscount({
          id: 'pending-discount',
          tool_slug: 'chatgpt',
          expires_at: '2026-12-22',
          regions: ['KR'],
          type: 'student',
          discount_value: null,
          verification_status: 'pending',
        }),
      ];

      const filtered = filterDiscounts(discounts, {
        referenceDate: '2026-12-20',
        region: 'KR',
        toolSlug: 'chatgpt',
        eligibility: 'student',
      });
      expect(filtered.map((d) => d.id)).toEqual([
        'valid-today',
        'pending-discount',
        'valid-global-perm',
      ]);

      const verifiedOnly = filterDiscounts(discounts, {
        referenceDate: '2026-12-20',
        region: 'KR',
        toolSlug: 'chatgpt',
        eligibility: 'student',
        verifiedOnly: true,
      });
      expect(verifiedOnly.map((d) => d.id)).toEqual(['valid-today', 'valid-global-perm']);
    });
  });
});

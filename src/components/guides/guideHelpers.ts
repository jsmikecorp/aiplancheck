import { z } from 'zod';
import { IsoDateSchema } from '../../schemas/fx';
import type { Locale } from '../../i18n/common';

export const GuideIsoDateSchema = z.preprocess((val) => {
  if (val instanceof Date && !Number.isNaN(val.getTime())) {
    return val.toISOString().slice(0, 10);
  }
  return val;
}, IsoDateSchema);

export const GuideCategorySchema = z.enum([
  'pricing_billing',
  'usage_limits',
  'discounts',
  'privacy_compliance',
  'comparison_methodology',
]);

export type GuideCategory = z.infer<typeof GuideCategorySchema>;

export const GuideScreenshotSlotSchema = z.strictObject({
  id: z.string().min(1),
  label: z.string().min(1),
  caption: z.string().min(1),
  alt: z.string().min(1),
  src: z.string().min(1).nullable(),
  capturedAt: GuideIsoDateSchema.nullable(),
  platformNote: z.string().min(1).optional(),
});

export type GuideScreenshotSlot = z.infer<typeof GuideScreenshotSlotSchema>;

export const GuideFrontmatterSchema = z
  .strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
    seoTitle: z.string().min(1).optional(),
    seoDescription: z.string().min(1).optional(),
    locale: z.enum(['en', 'ko']),
    translationKey: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'translationKey must be lowercase alphanumeric kebab-case'),
    publishedAt: GuideIsoDateSchema,
    updatedAt: GuideIsoDateSchema,
    lastVerified: GuideIsoDateSchema,
    category: GuideCategorySchema,
    isDraft: z.boolean(),
    hasOriginalScreenshots: z.boolean(),
    summaryPoints: z.array(z.string().min(1)).default([]),
    screenshotSlots: z.array(GuideScreenshotSlotSchema).default([]),
  })
  .superRefine((data, ctx) => {
    if (data.updatedAt < data.publishedAt) {
      ctx.addIssue({
        code: 'custom',
        path: ['updatedAt'],
        message: `updatedAt (${data.updatedAt}) must not be earlier than publishedAt (${data.publishedAt})`,
      });
    }
  });

export type GuideFrontmatter = z.infer<typeof GuideFrontmatterSchema>;

export interface GuideEntryLike {
  id: string;
  data: GuideFrontmatter;
}

export interface GuideTocItem {
  depth: number;
  slug: string;
  text: string;
}

export interface GuideAlternatePaths {
  enPath: string;
  koPath: string;
  hasPairedTranslation: boolean;
}

/**
 * Strips the locale folder prefix (`en/` or `ko/`) and optional `.md` extension
 * from a content collection entry id (handling both POSIX and Windows separators).
 */
export function extractGuideSlug(entryId: string, locale: Locale): string {
  const normalized = entryId.trim().replace(/\\/g, '/').replace(/^\/+/, '');
  const localePrefix = `${locale}/`;
  const withoutLocale = normalized.startsWith(localePrefix)
    ? normalized.slice(localePrefix.length)
    : normalized;
  const slug = withoutLocale.replace(/\.md$/i, '').replace(/\/+$/, '');

  if (slug.length === 0) {
    throw new Error(`[Guides] Invalid guide entry id "${entryId}" for locale "${locale}"`);
  }

  return slug;
}

/**
 * Filters out draft entries (`isDraft: true`), optionally restricts to a locale,
 * and sorts newest first by `updatedAt`, then `publishedAt`, then `id`.
 */
export function filterPublishedGuides<T extends GuideEntryLike>(
  entries: readonly T[],
  locale?: Locale,
): T[] {
  return entries
    .filter((entry) => !entry.data.isDraft)
    .filter((entry) => (locale === undefined ? true : entry.data.locale === locale))
    .slice()
    .sort((a, b) => {
      const updatedDiff = b.data.updatedAt.localeCompare(a.data.updatedAt);
      if (updatedDiff !== 0) {
        return updatedDiff;
      }
      const publishedDiff = b.data.publishedAt.localeCompare(a.data.publishedAt);
      if (publishedDiff !== 0) {
        return publishedDiff;
      }
      return a.id.localeCompare(b.id);
    });
}

/**
 * Fails the build immediately if duplicate `(locale, slug)` or
 * duplicate `(locale, translationKey)` entries exist among guides.
 */
export function assertUniqueGuideKeys(entries: readonly GuideEntryLike[]): void {
  const seenSlugs = new Set<string>();
  const seenTranslationKeys = new Set<string>();

  for (const entry of entries) {
    const slug = extractGuideSlug(entry.id, entry.data.locale);
    const slugKey = `${entry.data.locale}:${slug}`;
    if (seenSlugs.has(slugKey)) {
      throw new Error(
        `[Guides] Duplicate slug "${slug}" detected for locale "${entry.data.locale}" (entry "${entry.id}")`,
      );
    }
    seenSlugs.add(slugKey);

    const translationKey = `${entry.data.locale}:${entry.data.translationKey}`;
    if (seenTranslationKeys.has(translationKey)) {
      throw new Error(
        `[Guides] Duplicate translationKey "${entry.data.translationKey}" detected for locale "${entry.data.locale}" (entry "${entry.id}")`,
      );
    }
    seenTranslationKeys.add(translationKey);
  }
}

/**
 * Resolves exact EN <-> KO alternate paths strictly by `translationKey`.
 * Falls back to the counterpart guide index (`/guides` or `/ko/guides`) when unpaired.
 */
export function resolveGuideAlternatePaths(
  entry: GuideEntryLike,
  allPublishedEntries: readonly GuideEntryLike[],
): GuideAlternatePaths {
  const enMatch = allPublishedEntries.find(
    (candidate) =>
      candidate.data.locale === 'en' &&
      candidate.data.translationKey === entry.data.translationKey,
  );
  const koMatch = allPublishedEntries.find(
    (candidate) =>
      candidate.data.locale === 'ko' &&
      candidate.data.translationKey === entry.data.translationKey,
  );

  const enPath = enMatch ? `/guides/${extractGuideSlug(enMatch.id, 'en')}/` : '/guides/';
  const koPath = koMatch ? `/ko/guides/${extractGuideSlug(koMatch.id, 'ko')}/` : '/ko/guides/';

  return {
    enPath,
    koPath,
    hasPairedTranslation: Boolean(enMatch && koMatch),
  };
}

/**
 * Builds the article Table of Contents keeping only H2 and H3 headings.
 */
export function buildGuideToc(headings: readonly GuideTocItem[]): GuideTocItem[] {
  return headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
}

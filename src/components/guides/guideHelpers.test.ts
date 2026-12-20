import { describe, expect, it } from 'vitest';
import {
  assertUniqueGuideKeys,
  buildGuideToc,
  extractGuideSlug,
  filterPublishedGuides,
  GuideFrontmatterSchema,
  resolveGuideAlternatePaths,
  type GuideEntryLike,
  type GuideFrontmatter,
} from './guideHelpers';

const baseFrontmatter: GuideFrontmatter = {
  title: 'Test Guide',
  description: 'Structured checklist description',
  locale: 'en',
  translationKey: 'test-guide-key',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-20',
  lastVerified: '2026-12-20',
  category: 'pricing_billing',
  isDraft: false,
  hasOriginalScreenshots: false,
  summaryPoints: [],
  screenshotSlots: [],
};

function makeEntry(
  id: string,
  overrides: Partial<typeof baseFrontmatter> = {},
): GuideEntryLike {
  return {
    id,
    data: GuideFrontmatterSchema.parse({
      ...baseFrontmatter,
      ...overrides,
    }),
  };
}

describe('guideHelpers', () => {
  it('validates GuideFrontmatterSchema with ISO string and Date inputs', () => {
    const parsedFromStrings = GuideFrontmatterSchema.parse(baseFrontmatter);
    expect(parsedFromStrings.publishedAt).toBe('2026-12-01');
    expect(parsedFromStrings.updatedAt).toBe('2026-12-20');
    expect(parsedFromStrings.summaryPoints).toEqual([]);
    expect(parsedFromStrings.screenshotSlots).toEqual([]);

    const parsedFromDates = GuideFrontmatterSchema.parse({
      ...baseFrontmatter,
      locale: 'ko',
      publishedAt: new Date('2026-12-05T00:00:00Z'),
      updatedAt: new Date('2026-12-10T00:00:00Z'),
      lastVerified: new Date('2026-12-15T00:00:00Z'),
    });
    expect(parsedFromDates.publishedAt).toBe('2026-12-05');
    expect(parsedFromDates.updatedAt).toBe('2026-12-10');
    expect(parsedFromDates.lastVerified).toBe('2026-12-15');
  });

  it('rejects invalid frontmatter strictly', () => {
    expect(() =>
      GuideFrontmatterSchema.parse({ ...baseFrontmatter, locale: 'ja' }),
    ).toThrow();

    expect(() =>
      GuideFrontmatterSchema.parse({
        ...baseFrontmatter,
        publishedAt: '2026-12-20',
        updatedAt: '2026-12-19',
      }),
    ).toThrow(/updatedAt/);

    expect(() =>
      GuideFrontmatterSchema.parse({
        ...baseFrontmatter,
        translationKey: 'Invalid_Key!',
      }),
    ).toThrow();

    expect(() =>
      GuideFrontmatterSchema.parse({
        ...baseFrontmatter,
        unexpectedExtraField: true,
      }),
    ).toThrow();
  });

  it('extracts slugs cleanly across POSIX and Windows paths', () => {
    expect(extractGuideSlug('en/check-hidden-limits.md', 'en')).toBe('check-hidden-limits');
    expect(extractGuideSlug('ko\\check-hidden-limits.md', 'ko')).toBe('check-hidden-limits');
    expect(extractGuideSlug('en/nested/guide-slug', 'en')).toBe('nested/guide-slug');
  });

  it('excludes draft entries and sorts published entries newest first', () => {
    const older = makeEntry('en/older', {
      translationKey: 'older-key',
      publishedAt: '2026-12-01',
      updatedAt: '2026-12-01',
    });
    const newer = makeEntry('en/newer', {
      translationKey: 'newer-key',
      publishedAt: '2026-12-10',
      updatedAt: '2026-12-15',
    });
    const draft = makeEntry('en/draft', {
      translationKey: 'draft-key',
      isDraft: true,
      publishedAt: '2026-12-20',
      updatedAt: '2026-12-20',
    });
    const koEntry = makeEntry('ko/ko-guide', {
      locale: 'ko',
      translationKey: 'newer-key',
      publishedAt: '2026-12-10',
      updatedAt: '2026-12-15',
    });

    const allPublished = filterPublishedGuides([older, draft, newer, koEntry]);
    expect(allPublished.map((entry) => entry.id)).toEqual([
      'en/newer',
      'ko/ko-guide',
      'en/older',
    ]);

    const enOnly = filterPublishedGuides([older, draft, newer, koEntry], 'en');
    expect(enOnly.map((entry) => entry.id)).toEqual(['en/newer', 'en/older']);
  });

  it('pairs EN and KO alternate paths strictly by translationKey even with different slugs', () => {
    const enGuide = makeEntry('en/web-vs-app-store-en', {
      locale: 'en',
      translationKey: 'web-vs-app-store',
    });
    const koGuide = makeEntry('ko/web-vs-app-store-kr', {
      locale: 'ko',
      translationKey: 'web-vs-app-store',
    });
    const unpairedEn = makeEntry('en/en-only', {
      locale: 'en',
      translationKey: 'en-only-key',
    });

    const allPublished = [enGuide, koGuide, unpairedEn];

    expect(resolveGuideAlternatePaths(enGuide, allPublished)).toEqual({
      enPath: '/guides/web-vs-app-store-en/',
      koPath: '/ko/guides/web-vs-app-store-kr/',
      hasPairedTranslation: true,
    });

    expect(resolveGuideAlternatePaths(koGuide, allPublished)).toEqual({
      enPath: '/guides/web-vs-app-store-en/',
      koPath: '/ko/guides/web-vs-app-store-kr/',
      hasPairedTranslation: true,
    });

    expect(resolveGuideAlternatePaths(unpairedEn, allPublished)).toEqual({
      enPath: '/guides/en-only/',
      koPath: '/ko/guides/',
      hasPairedTranslation: false,
    });
  });

  it('throws on duplicate slug or duplicate translationKey per locale', () => {
    const first = makeEntry('en/guide-a', {
      locale: 'en',
      translationKey: 'shared-key',
    });
    const dupSlug = makeEntry('en/guide-a.md', {
      locale: 'en',
      translationKey: 'other-key',
    });
    expect(() => assertUniqueGuideKeys([first, dupSlug])).toThrow(/Duplicate slug/);

    const dupTranslationKey = makeEntry('en/guide-b', {
      locale: 'en',
      translationKey: 'shared-key',
    });
    expect(() => assertUniqueGuideKeys([first, dupTranslationKey])).toThrow(
      /Duplicate translationKey/,
    );
  });

  it('filters TOC items to H2 and H3 headings only', () => {
    const toc = buildGuideToc([
      { depth: 1, slug: 'title', text: 'Title' },
      { depth: 2, slug: 'sec-1', text: 'Section 1' },
      { depth: 3, slug: 'sub-1', text: 'Sub 1' },
      { depth: 4, slug: 'deep-1', text: 'Deep 1' },
    ]);
    expect(toc).toEqual([
      { depth: 2, slug: 'sec-1', text: 'Section 1' },
      { depth: 3, slug: 'sub-1', text: 'Sub 1' },
    ]);
  });
});

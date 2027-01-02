import type { Locale } from '../../i18n/common';
import { IsoDateSchema, type CurrencyCode } from '../../schemas/fx';

export const ALLOWED_ROOT_SCHEMA_TYPES = new Set([
  'SoftwareApplication',
  'Offer',
  'BreadcrumbList',
  'Article',
]);

export const ALLOWED_NESTED_SCHEMA_TYPES = new Set([
  'SoftwareApplication',
  'Offer',
  'BreadcrumbList',
  'Article',
  'ListItem',
  'Organization',
  'Person',
]);

export const FORBIDDEN_SCHEMA_TYPES = new Set([
  'FAQPage',
  'Question',
  'Answer',
]);

const VALID_CURRENCY_CODES = new Set<string>(['USD', 'KRW', 'EUR', 'JPY']);

export interface ListItemSchema {
  '@type': 'ListItem';
  position: number;
  name: string;
  item: string;
}

export interface BreadcrumbListSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: ListItemSchema[];
}

export interface OfferSchema {
  '@context'?: 'https://schema.org';
  '@type': 'Offer';
  price: number;
  priceCurrency: CurrencyCode;
  name?: string;
  url?: string;
  priceValidUntil?: string;
  availability?: string;
}

export interface SoftwareApplicationSchema {
  '@context': 'https://schema.org';
  '@type': 'SoftwareApplication';
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
  inLanguage?: Locale;
  sameAs?: string;
  dateModified?: string;
  offers?: OfferSchema | OfferSchema[];
}

export interface OrganizationSchema {
  '@type': 'Organization';
  name: string;
  sameAs?: string[];
}

export interface PersonSchema {
  '@type': 'Person';
  name: string;
}

export interface ArticleSchema {
  '@context': 'https://schema.org';
  '@type': 'Article';
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: Locale;
  author?: PersonSchema | OrganizationSchema;
  publisher?: OrganizationSchema;
}

export type AllowedJsonLdSchema =
  | SoftwareApplicationSchema
  | OfferSchema
  | BreadcrumbListSchema
  | ArticleSchema;

function assertSafeSchemaType(typeValue: unknown, isRoot: boolean, path: string): void {
  if (typeof typeValue !== 'string' || typeValue.trim().length === 0) {
    throw new Error(`[JsonLd] Missing or invalid "@type" at ${path}`);
  }

  if (FORBIDDEN_SCHEMA_TYPES.has(typeValue)) {
    throw new Error(`[JsonLd] Forbidden schema "@type": "${typeValue}" at ${path}`);
  }

  if (isRoot) {
    if (!ALLOWED_ROOT_SCHEMA_TYPES.has(typeValue)) {
      throw new Error(
        `[JsonLd] Disallowed root "@type": "${typeValue}" at ${path}. Allowed: ${Array.from(ALLOWED_ROOT_SCHEMA_TYPES).join(', ')}`,
      );
    }
  } else if (!ALLOWED_NESTED_SCHEMA_TYPES.has(typeValue)) {
    throw new Error(
      `[JsonLd] Disallowed nested "@type": "${typeValue}" at ${path}. Allowed: ${Array.from(ALLOWED_NESTED_SCHEMA_TYPES).join(', ')}`,
    );
  }
}

function validateOfferFields(node: Record<string, unknown>, path: string): void {
  const { price, priceCurrency, priceValidUntil } = node;

  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    throw new Error(
      `[JsonLd] Invalid Offer.price at ${path}: expected finite non-negative number, received ${JSON.stringify(price)}`,
    );
  }

  if (typeof priceCurrency !== 'string' || !VALID_CURRENCY_CODES.has(priceCurrency)) {
    throw new Error(
      `[JsonLd] Invalid Offer.priceCurrency at ${path}: expected one of USD|KRW|EUR|JPY, received ${JSON.stringify(priceCurrency)}`,
    );
  }

  if (priceValidUntil !== undefined) {
    const parsed = IsoDateSchema.safeParse(priceValidUntil);
    if (!parsed.success) {
      throw new Error(
        `[JsonLd] Invalid Offer.priceValidUntil at ${path}: expected YYYY-MM-DD, received ${JSON.stringify(priceValidUntil)}`,
      );
    }
  }
}

/**
 * Recursively validates a JSON-LD node against project SEO rules:
 * - Only allows 4 root types (`SoftwareApplication`, `Offer`, `BreadcrumbList`, `Article`).
 * - Strictly rejects `FAQPage` (`Question`, `Answer`) anywhere in the tree.
 * - Rejects `Offer` nodes with missing/non-numeric/null/pending prices or invalid dates.
 */
export function validateJsonLdNode(node: unknown, isRoot: boolean, path = '<root>'): void {
  if (Array.isArray(node)) {
    if (isRoot) {
      throw new Error(`[JsonLd] Root schema at ${path} must be an object, not an array`);
    }
    node.forEach((item, index) => {
      validateJsonLdNode(item, false, `${path}[${index}]`);
    });
    return;
  }

  if (node === null || typeof node !== 'object') {
    if (isRoot) {
      throw new Error(`[JsonLd] Root schema at ${path} must be an object`);
    }
    return;
  }

  const record = node as Record<string, unknown>;

  if (isRoot) {
    if (record['@context'] !== 'https://schema.org') {
      throw new Error(
        `[JsonLd] Root schema at ${path} must set "@context": "https://schema.org"`,
      );
    }
    assertSafeSchemaType(record['@type'], true, path);
  } else if ('@type' in record) {
    assertSafeSchemaType(record['@type'], false, path);
  }

  if (record['@type'] === 'Offer') {
    validateOfferFields(record, path);
  }

  for (const [key, value] of Object.entries(record)) {
    if (value !== null && typeof value === 'object') {
      validateJsonLdNode(value, false, `${path}.${key}`);
    }
  }
}

/**
 * Validates and safely serializes a JSON-LD object for `<script type="application/ld+json">`.
 * Escapes `<` as `\u003c` to prevent closing-tag injection.
 */
export function serializeJsonLd(schema: AllowedJsonLdSchema): string {
  validateJsonLdNode(schema, true);
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export interface BreadcrumbEntryInput {
  name: string;
  path: string;
}

export function buildBreadcrumbListSchema(
  items: readonly BreadcrumbEntryInput[],
  siteBase: URL,
): BreadcrumbListSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: new URL(entry.path, siteBase).href,
    })),
  };
}

export interface BuildOfferInput {
  price: number | null | undefined;
  priceCurrency: CurrencyCode | null | undefined;
  name?: string;
  url?: string;
  priceValidUntil?: string | null;
  availability?: string;
  includeContext?: boolean;
}

/**
 * Builds a verified `Offer` schema object only when price and currency are valid.
 * Returns `null` when price is `null`, `undefined`, non-finite, negative, or currency is missing.
 */
export function buildOfferSchema(input: BuildOfferInput): OfferSchema | null {
  if (
    typeof input.price !== 'number' ||
    !Number.isFinite(input.price) ||
    input.price < 0 ||
    !input.priceCurrency ||
    !VALID_CURRENCY_CODES.has(input.priceCurrency)
  ) {
    return null;
  }

  const offer: OfferSchema = {
    ...(input.includeContext ? { '@context': 'https://schema.org' as const } : {}),
    '@type': 'Offer',
    price: input.price,
    priceCurrency: input.priceCurrency,
  };

  if (input.name && input.name.trim().length > 0) {
    offer.name = input.name.trim();
  }
  if (input.url && input.url.trim().length > 0) {
    offer.url = input.url.trim();
  }
  if (input.priceValidUntil && IsoDateSchema.safeParse(input.priceValidUntil).success) {
    offer.priceValidUntil = input.priceValidUntil;
  }
  if (input.availability && input.availability.trim().length > 0) {
    offer.availability = input.availability.trim();
  }

  return offer;
}

export interface BuildSoftwareApplicationInput {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
  inLanguage?: Locale;
  sameAs?: string;
  dateModified?: string;
  offers?: readonly (OfferSchema | null | undefined)[];
}

/**
 * Builds a `SoftwareApplication` schema object.
 * Strictly omits `offers` when no valid verified offers exist (never inserts placeholders).
 */
export function buildSoftwareApplicationSchema(
  input: BuildSoftwareApplicationInput,
): SoftwareApplicationSchema {
  const schema: SoftwareApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: input.name,
    description: input.description,
    url: input.url,
  };

  if (input.applicationCategory) {
    schema.applicationCategory = input.applicationCategory;
  }
  if (input.operatingSystem) {
    schema.operatingSystem = input.operatingSystem;
  }
  if (input.inLanguage) {
    schema.inLanguage = input.inLanguage;
  }
  if (input.sameAs) {
    schema.sameAs = input.sameAs;
  }
  if (input.dateModified && IsoDateSchema.safeParse(input.dateModified).success) {
    schema.dateModified = input.dateModified;
  }

  if (input.offers && input.offers.length > 0) {
    const validOffers: OfferSchema[] = [];
    for (const candidate of input.offers) {
      if (
        candidate &&
        candidate['@type'] === 'Offer' &&
        typeof candidate.price === 'number' &&
        Number.isFinite(candidate.price) &&
        candidate.price >= 0 &&
        VALID_CURRENCY_CODES.has(candidate.priceCurrency)
      ) {
        validOffers.push(candidate);
      }
    }

    if (validOffers.length === 1) {
      schema.offers = validOffers[0];
    } else if (validOffers.length > 1) {
      schema.offers = validOffers;
    }
  }

  return schema;
}

export interface BuildArticleInput {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: Locale;
  authorName?: string;
  publisherName?: string;
}

export function buildArticleSchema(input: BuildArticleInput): ArticleSchema {
  if (!IsoDateSchema.safeParse(input.datePublished).success) {
    throw new Error(
      `[JsonLd] Invalid Article.datePublished: expected YYYY-MM-DD, received ${JSON.stringify(input.datePublished)}`,
    );
  }

  const schema: ArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished,
  };

  if (input.dateModified && IsoDateSchema.safeParse(input.dateModified).success) {
    schema.dateModified = input.dateModified;
  }
  if (input.inLanguage) {
    schema.inLanguage = input.inLanguage;
  }
  if (input.authorName) {
    schema.author = {
      '@type': 'Organization',
      name: input.authorName,
      sameAs: ['https://blog.naver.com/hardworkworks', 'https://x.com/6to23worker', 'https://www.tiktok.com/@seoulbopglow'],
    };
  }
  if (input.publisherName) {
    schema.publisher = {
      '@type': 'Organization',
      name: input.publisherName,
      sameAs: ['https://blog.naver.com/hardworkworks', 'https://x.com/6to23worker', 'https://www.tiktok.com/@seoulbopglow'],
    };
  }

  return schema;
}

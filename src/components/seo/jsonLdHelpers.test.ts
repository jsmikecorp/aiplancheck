import { describe, expect, it } from 'vitest';
import {
  buildArticleSchema,
  buildBreadcrumbListSchema,
  buildOfferSchema,
  buildSoftwareApplicationSchema,
  serializeJsonLd,
  type AllowedJsonLdSchema,
} from './jsonLdHelpers';

describe('jsonLdHelpers', () => {
  const siteBase = new URL('https://example.com');

  it('serializes all 4 allowed root types validly', () => {
    const breadcrumb = buildBreadcrumbListSchema(
      [
        { name: 'Home', path: '/' },
        { name: 'Discounts', path: '/discounts' },
      ],
      siteBase,
    );
    const parsedBreadcrumb = JSON.parse(serializeJsonLd(breadcrumb));
    expect(parsedBreadcrumb['@type']).toBe('BreadcrumbList');
    expect(parsedBreadcrumb.itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://example.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Discounts',
        item: 'https://example.com/discounts',
      },
    ]);

    const offer = buildOfferSchema({
      price: 20,
      priceCurrency: 'USD',
      name: 'Plus',
      url: 'https://openai.com/chatgpt/pricing/',
      priceValidUntil: '2026-12-31',
      includeContext: true,
    });
    expect(offer).not.toBeNull();
    const parsedOffer = JSON.parse(serializeJsonLd(offer!));
    expect(parsedOffer['@type']).toBe('Offer');
    expect(parsedOffer.price).toBe(20);
    expect(parsedOffer.priceCurrency).toBe('USD');
    expect(parsedOffer.priceValidUntil).toBe('2026-12-31');

    const app = buildSoftwareApplicationSchema({
      name: 'ChatGPT',
      description: 'Official pricing overview',
      url: 'https://example.com/tools/chatgpt',
      applicationCategory: 'WebApplication',
      inLanguage: 'en',
      offers: [offer],
    });
    const parsedApp = JSON.parse(serializeJsonLd(app));
    expect(parsedApp['@type']).toBe('SoftwareApplication');
    expect(parsedApp.offers['@type']).toBe('Offer');
    expect(parsedApp.offers.price).toBe(20);

    const article = buildArticleSchema({
      headline: 'AI Subscription Pricing Guide',
      description: 'Neutral pricing guide',
      url: 'https://example.com/guides/pricing',
      datePublished: '2026-12-20',
      inLanguage: 'en',
      publisherName: 'AI Pricing Compare',
    });
    const parsedArticle = JSON.parse(serializeJsonLd(article));
    expect(parsedArticle['@type']).toBe('Article');
    expect(parsedArticle.datePublished).toBe('2026-12-20');
  });

  it('rejects FAQPage at root and nested levels', () => {
    const rootFaq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [],
    } as unknown as AllowedJsonLdSchema;

    expect(() => serializeJsonLd(rootFaq)).toThrow(/Forbidden schema "@type": "FAQPage"/);

    const nestedFaq = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Test',
      description: 'Desc',
      url: 'https://example.com/tools/test',
      hasPart: {
        '@type': 'FAQPage',
        mainEntity: [],
      },
    } as unknown as AllowedJsonLdSchema;

    expect(() => serializeJsonLd(nestedFaq)).toThrow(/Forbidden schema "@type": "FAQPage"/);
  });

  it('rejects disallowed root @type values', () => {
    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Test',
    } as unknown as AllowedJsonLdSchema;

    expect(() => serializeJsonLd(productSchema)).toThrow(/Disallowed root "@type": "Product"/);
  });

  it('returns null from buildOfferSchema for null, undefined, NaN, or negative prices', () => {
    expect(buildOfferSchema({ price: null, priceCurrency: 'USD' })).toBeNull();
    expect(buildOfferSchema({ price: undefined, priceCurrency: 'USD' })).toBeNull();
    expect(buildOfferSchema({ price: Number.NaN, priceCurrency: 'USD' })).toBeNull();
    expect(buildOfferSchema({ price: -1, priceCurrency: 'USD' })).toBeNull();
    expect(buildOfferSchema({ price: 20, priceCurrency: null })).toBeNull();
  });

  it('omits offers key completely when no verified offers exist', () => {
    const app = buildSoftwareApplicationSchema({
      name: 'Claude',
      description: 'Pending pricing verification',
      url: 'https://example.com/tools/claude',
      offers: [null, undefined],
    });
    expect('offers' in app).toBe(false);

    const parsed = JSON.parse(serializeJsonLd(app));
    expect('offers' in parsed).toBe(false);
  });

  it('keeps multiple verified offers as an array', () => {
    const monthly = buildOfferSchema({ price: 20, priceCurrency: 'USD', name: 'Pro Monthly' });
    const annual = buildOfferSchema({ price: 200, priceCurrency: 'USD', name: 'Pro Annual' });
    const app = buildSoftwareApplicationSchema({
      name: 'Perplexity',
      description: 'Verified plans',
      url: 'https://example.com/tools/perplexity',
      offers: [monthly, annual],
    });
    expect(Array.isArray(app.offers)).toBe(true);
    expect((app.offers as unknown[]).length).toBe(2);
  });

  it('rejects raw Offer nodes with null, pending string price, or invalid priceValidUntil', () => {
    const nullPriceOffer = {
      '@context': 'https://schema.org',
      '@type': 'Offer',
      price: null,
      priceCurrency: 'USD',
    } as unknown as AllowedJsonLdSchema;
    expect(() => serializeJsonLd(nullPriceOffer)).toThrow(/Invalid Offer\.price/);

    const pendingPriceOffer = {
      '@context': 'https://schema.org',
      '@type': 'Offer',
      price: 'pending',
      priceCurrency: 'KRW',
    } as unknown as AllowedJsonLdSchema;
    expect(() => serializeJsonLd(pendingPriceOffer)).toThrow(/Invalid Offer\.price/);

    const badDateOffer = {
      '@context': 'https://schema.org',
      '@type': 'Offer',
      price: 20,
      priceCurrency: 'USD',
      priceValidUntil: '2026-02-30',
    } as unknown as AllowedJsonLdSchema;
    expect(() => serializeJsonLd(badDateOffer)).toThrow(/Invalid Offer\.priceValidUntil/);
  });

  it('escapes "<" characters to prevent script tag breakout', () => {
    const app = buildSoftwareApplicationSchema({
      name: 'Test </script><script>alert(1)</script>',
      description: 'Safe escaping',
      url: 'https://example.com/tools/test',
    });
    const raw = serializeJsonLd(app);
    expect(raw).not.toContain('<');
    expect(raw).toContain('\\u003c/script>');
    expect(JSON.parse(raw).name).toBe('Test </script><script>alert(1)</script>');
  });
});

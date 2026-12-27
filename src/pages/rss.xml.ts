import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import rssPages from '../data/rss-pages.json';
import { extractGuideSlug, filterPublishedGuides } from '../components/guides/guideHelpers';

interface RssPage {
  path: string;
  title: string;
  description: string;
  date: string;
}

interface RssItem {
  title: string;
  link: string;
  description: string;
  date: string;
}

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const toRfc822 = (isoDate: string): string => new Date(isoDate + 'T09:00:00+09:00').toUTCString();

/**
 * RSS 2.0 feed for Naver Search Advisor (and other feed readers).
 * Korean pages are listed first; published guides use their own title,
 * description, and updatedAt so newly published guides appear automatically.
 */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://aiplancheck.net');
  const guides = filterPublishedGuides(await getCollection('guides'));
  const guideByPath = new Map<string, { title: string; description: string; date: string }>();
  for (const entry of guides) {
    const locale = entry.data.locale;
    const slug = extractGuideSlug(entry.id, locale);
    const path = locale === 'ko' ? '/ko/guides/' + slug + '/' : '/guides/' + slug + '/';
    guideByPath.set(path, {
      title: entry.data.title + (locale === 'ko' ? ' | AI가격비교' : ' — aiplancheck'),
      description: entry.data.description,
      date: entry.data.updatedAt ?? entry.data.publishedAt,
    });
  }

  const seen = new Set<string>();
  const items: RssItem[] = [];
  for (const page of rssPages as RssPage[]) {
    const guide = guideByPath.get(page.path);
    seen.add(page.path);
    items.push({
      title: guide?.title ?? page.title,
      link: new URL(page.path, base).href,
      description: guide?.description ?? page.description,
      date: guide?.date ?? page.date,
    });
  }
  for (const [path, guide] of guideByPath) {
    if (seen.has(path)) continue;
    items.unshift({
      title: guide.title,
      link: new URL(path, base).href,
      description: guide.description,
      date: guide.date,
    });
  }

  const selfUrl = new URL('rss.xml', base).href;
  const renderedItems = items
    .map((item) =>
      [
        '    <item>',
        '      <title>' + escapeXml(item.title) + '</title>',
        '      <link>' + escapeXml(item.link) + '</link>',
        '      <guid isPermaLink="true">' + escapeXml(item.link) + '</guid>',
        '      <description>' + escapeXml(item.description) + '</description>',
        '      <pubDate>' + toRfc822(item.date) + '</pubDate>',
        '    </item>',
      ].join('\n'),
    )
    .join('\n');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>AI가격비교 (AIPlanCheck) — AI 요금 비교·AI 가격 비교·AI 할인 정보</title>',
    '    <link>' + escapeXml(new URL('/ko/', base).href) + '</link>',
    '    <description>ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, Midjourney 공식 요금제·할인 비교와 AI 에이전트 비교, 검증 가이드 피드</description>',
    '    <language>ko</language>',
    '    <lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>',
    '    <atom:link href="' + escapeXml(selfUrl) + '" rel="self" type="application/rss+xml" />',
    renderedItems,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};

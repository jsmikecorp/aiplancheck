import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://aiplancheck.net');
  const sitemapUrl = new URL('sitemap-index.xml', base).href;
  const body = [
    '# Allow all search engine crawlers',
    'User-agent: *',
    'Allow: /',

    'User-agent: Yeti',
    'Allow: /',
    '',
    '# AI search crawlers may also access public pages (same rule as User-agent: *)',
    '# Googlebot, Bingbot, Yeti, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

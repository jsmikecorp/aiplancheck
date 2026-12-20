import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://aiplancheck.net';

export default defineConfig({
  output: 'static',
  site,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ko'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ko: 'ko',
        },
      },
      serialize(item) {
        if (item.links && item.links.length > 0) {
          const hasXDefault = item.links.some((link) => link.lang === 'x-default');
          const enLink = item.links.find((link) => link.lang === 'en');
          if (!hasXDefault && enLink) {
            item.links = [...item.links, { lang: 'x-default', url: enLink.url }];
          }
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

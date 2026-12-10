// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` when the final domain is chosen. Canonical URLs, the sitemap
// and structured data all read from it.
export default defineConfig({
  site: 'https://danprice.uk',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // The games moved from /tools/ to /games/. Old links and shared results still work.
  redirects: {
    '/tools/the-door/': '/games/the-door/',
    '/tools/beat-the-bot/': '/games/beat-the-bot/',
    '/tools/beat-the-bot/write-your-own/': '/games/beat-the-bot/write-your-own/',
  },
  build: { inlineStylesheets: 'auto' },
});

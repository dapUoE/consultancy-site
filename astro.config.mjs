// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` when the final domain is chosen. Canonical URLs, the sitemap
// and structured data all read from it.
export default defineConfig({
  site: 'https://danprice.uk',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});

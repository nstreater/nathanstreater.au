// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://nathanstreater.au',
  // Clean addresses (/work, not /work/), matching every link on the site
  trailingSlash: 'never',
  integrations: [sitemap()],
  // Small site: inline CSS so the first paint doesn't wait on a stylesheet request
  build: { inlineStylesheets: 'always', format: 'file' },
});

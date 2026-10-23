// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.js';

export default defineConfig({
  site: SITE.website,
  base: SITE.basePathname,
  trailingSlash: SITE.trailingSlash ? 'always' : 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Astro 7 defaults to JSX whitespace rules, which drop the space between
  // inline elements and text on the next line. Keep HTML-style whitespace.
  compressHTML: true,
  scopedStyleStrategy: 'where',
});

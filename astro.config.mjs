import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ammunitionmedia.ai',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/geo-website') &&
        !page.includes('/industries/healthcare-pharma') &&
        !page.includes('/case-studies'),
    }),
  ],
  build: {
    format: 'directory',
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
});

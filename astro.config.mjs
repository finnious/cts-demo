// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static site. Deployed to Cloudflare (Workers static assets) from ./dist.
// trailingSlash 'always' keeps every URL identical to the WordPress site (/about-us/, /lawn-turf/, ...).
export default defineConfig({
  site: 'https://www.ctsoftexas.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you-page/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

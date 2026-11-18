// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Defaults serve the GitHub Pages project site (https://praveen7j7.github.io/my-portfolio/).
// For a custom domain or Cloudflare Pages, set SITE_URL (e.g. https://praveenjha.dev) and BASE_PATH=/.
const site = process.env.SITE_URL || 'https://praveen7j7.github.io';
const base = process.env.BASE_PATH || '/my-portfolio';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { plugins: [tailwindcss()] },
});

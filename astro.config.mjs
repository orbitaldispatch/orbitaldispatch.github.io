// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Hosted on GitHub Pages. Set SITE_URL (repo Settings → Secrets and variables → Actions → Variables) if you add a custom domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://orbitaldispatch.github.io',
  integrations: [sitemap()],
});

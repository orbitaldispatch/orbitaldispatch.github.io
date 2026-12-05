// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Hosted on GitHub Pages. Set SITE_URL (repo Settings → Secrets and variables → Actions → Variables) if you add a custom domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://orbitaldispatch.github.io',
  integrations: [sitemap()],
  // Photos inside articles get several sizes too. The column is 700px wide, so 1400px covers sharp screens.
  image: { layout: 'constrained', responsiveStyles: false, breakpoints: [480, 700, 1000, 1400] },
});

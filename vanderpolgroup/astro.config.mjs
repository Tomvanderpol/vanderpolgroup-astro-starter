import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://vanderpolgroup.nl',
  output: 'static',
  integrations: [sitemap()]
});
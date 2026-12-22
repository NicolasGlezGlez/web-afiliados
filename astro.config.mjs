import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitio } from './src/sitio.ts';

export default defineConfig({
  site: sitio.url,
  base: sitio.base,
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (p) => !p.includes('/buscar/') })],
});

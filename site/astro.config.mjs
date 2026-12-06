import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kustertech.com',
  // Uma página por arquivo (agroflow.html): o endereço fica sem barra no fim, igual ao canônico e ao mapa do site.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [react(), sitemap()],
  server: { port: 4331 },
  vite: { resolve: { alias: { '@site': new URL('./src', import.meta.url).pathname } } },
});

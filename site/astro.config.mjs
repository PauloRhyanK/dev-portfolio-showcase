import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.kustertech.com',
  // Uma página por arquivo (agroflow.html): o endereço fica sem barra no fim, igual ao canônico e ao mapa do site.
  // O CSS vai dentro do HTML: uma ida ao servidor a menos antes da primeira pintura.
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'never',
  integrations: [react(), sitemap()],
  server: { port: 4331 },
  vite: { resolve: { alias: { '@site': new URL('./src', import.meta.url).pathname } } },
});

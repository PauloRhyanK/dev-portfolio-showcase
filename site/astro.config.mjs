import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kustertech.com',
  integrations: [react(), sitemap()],
  server: { port: 4321 },
  vite: { resolve: { alias: { '@site': new URL('./src', import.meta.url).pathname } } },
});

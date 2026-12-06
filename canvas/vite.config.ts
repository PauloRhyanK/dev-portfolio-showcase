/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';

const SITE = fileURLToPath(new URL('../site/src', import.meta.url));
const AQUI = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '');

export default defineConfig({
  plugins: [react()],
  // Os módulos compartilhados moram em ../site/src: sem isto, eles carregariam outra cópia do React e das bibliotecas.
  resolve: {
    alias: [
      { find: '@site', replacement: SITE },
      ...['react', 'react-dom', 'react-router-dom', 'gsap', 'lenis'].map(pacote => ({ find: new RegExp(`^${pacote}(/.*)?$`), replacement: `${AQUI}/node_modules/${pacote}$1` })),
    ],
  },
  publicDir: `${SITE}/assets`, // as capturas (/telas/...) vivem no site
  server: { port: 5180, strictPort: true, fs: { allow: ['..'] } },
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/preparo-testes.ts'], include: ['src/**/*.test.{ts,tsx}'], css: false },
});

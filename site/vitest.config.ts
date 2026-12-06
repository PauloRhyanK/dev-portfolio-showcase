import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@site': fileURLToPath(new URL('./src', import.meta.url)) } },
  esbuild: { jsx: 'automatic' },
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/preparo-testes.ts'], include: ['src/**/*.test.{ts,tsx}'], css: false },
});

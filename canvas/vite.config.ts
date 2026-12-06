/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5180, strictPort: true },
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/preparo-testes.ts'], include: ['src/**/*.test.{ts,tsx}'], css: false },
});

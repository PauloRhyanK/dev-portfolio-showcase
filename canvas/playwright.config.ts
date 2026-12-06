import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 4, // o quadro carrega dezenas de páginas com imagens; mais que isso faz testes concorrerem por CPU
  reporter: 'line',
  use: { baseURL: 'http://localhost:5180' },
  // O quadro mostra as páginas do site: os testes sobem o canvas e o site construído.
  webServer: [
    { command: 'pnpm dev', url: 'http://localhost:5180', reuseExistingServer: true },
    { command: 'pnpm --dir ../site build && pnpm --dir ../site servir', url: 'http://localhost:4331', reuseExistingServer: true, timeout: 180_000 },
  ],
  projects: [
    { name: 'computador', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});

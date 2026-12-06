import { defineConfig } from '@playwright/test';

// Os testes rodam contra o site construído (HTML estático), não contra o servidor de desenvolvimento.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 4,
  reporter: 'line',
  use: { baseURL: 'http://localhost:4331' },
  webServer: { command: 'pnpm build && pnpm servir', url: 'http://localhost:4331', reuseExistingServer: false, timeout: 180_000 },
  projects: [
    { name: 'computador', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});

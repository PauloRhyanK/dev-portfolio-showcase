import { expect, test } from '@playwright/test';

test('home do protótipo abre com o título', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

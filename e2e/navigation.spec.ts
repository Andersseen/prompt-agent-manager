import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/AI Prompt Manager/);
});

test('can navigate to dashboard', async ({ page }) => {
  await page.goto('/');
  
  // Find the dashboard link and click it
  const dashboardLink = page.getByRole('link', { name: /Dashboard/i }).first();
  if (await dashboardLink.isVisible()) {
    await dashboardLink.click();
    await expect(page).toHaveURL(/\/dashboard/);
  }
});

import { test, expect } from '@playwright/test';

test('the inventory opens with the saved session', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/inventory\.html/);
  });
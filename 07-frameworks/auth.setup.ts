import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './login.page';

const authFile = 'playwright/.auth/standard-user.json';

setup('save the standard user session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});
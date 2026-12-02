import { test, expect } from '@playwright/test';

test('the inventory opens with the saved session', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  /**
   * Respuestas: 
   * 1. la sesión sale de ir a ejecutar primero setup que guarda la cookie en standard-user.json
   * 2. falla la prueba con el usuario locked_out_user por que en la sesion de chromium ya estaria tomando
   * la cookie
   * 3. Se ve el login. Sin la cookie, Sauce Demo no deja /inventory.html y falla 
   * toHaveURL porque la URL vuelve a https://www.saucedemo.com/.
   */
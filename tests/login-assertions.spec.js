
import { test, expect } from '@playwright/test';

test('SauceDemo Login - Hard and Soft Assertions', async ({ page }) => {

  // Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // HARD ASSERTIONS
  // 1. Verify page title
  await expect(page).toHaveTitle('Swag Labs');

  // 2. Verify URL
  await expect(page).toHaveURL('https://www.saucedemo.com/');

  // 3. Verify username field visibility
  const username = page.locator('#user-name');
  await expect(username).toBeVisible();

  // 4. Verify password field visibility
  const password = page.locator('#password');
  await expect(password).toBeVisible();

  // 5. Verify login button is enabled
  const loginButton = page.locator('#login-button');
  await expect(loginButton).toBeEnabled();

  // SOFT ASSERTIONS
  // 6. Verify login button text
  await expect.soft(loginButton).toHaveValue('Login');

  // 7. Verify username placeholder
  await expect.soft(username).toHaveAttribute('placeholder', 'Username');

  // 8. Verify password placeholder
  await expect.soft(password).toHaveAttribute('placeholder', 'Password');

  // NEGATIVE ASSERTION
  // 9. Error message should not be visible initially
  await expect(page.locator('[data-test="error"]')).toBeHidden();

  // LOGIN WITH VALID CREDENTIALS
  await username.fill('standard_user');
  await password.fill('secret_sauce');
  await loginButton.click();

  // Verify successful login
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

});

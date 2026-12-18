
import { test, expect } from '@playwright/test';

test('SauceDemo - Playwright Assertions Practice', async ({ page }) => {

  // Open SauceDemo website
  await page.goto('https://www.saucedemo.com/');

  // 1. URL Assertion (Hard)
  await expect(page).toHaveURL('https://www.saucedemo.com/');

  // 2. Title Assertion (Hard)
  await expect(page).toHaveTitle('Swag Labs');

  // 3. Visibility Assertion (Hard)
  const loginButton = page.locator('#login-button');
  await expect(loginButton).toBeVisible();

  // 4. Enabled / Disabled Assertion
  await expect(loginButton).toBeEnabled();

  const usernameInput = page.locator('#user-name');
  await expect(usernameInput).toBeEnabled();

  // 5. Checked Assertion
  // Check the login page for the absence of a checked checkbox
  const checkedCheckbox = page.locator('input[type="checkbox"]:checked');
  await expect(checkedCheckbox).toHaveCount(0);

  // 6. Attribute Assertion
  await expect(usernameInput).toHaveAttribute('placeholder', 'Username');

  // 7. Text Assertion
  await expect(page.locator('.login_logo')).toHaveText('Swag Labs');

  // 8. Value Assertion
  await usernameInput.fill('standard_user');
  await expect(usernameInput).toHaveValue('standard_user');

  // Fill password and log in
  await page.locator('#password').fill('secret_sauce');
  await loginButton.click();

  // 9. Count Assertion
  const inventoryItems = page.locator('.inventory_item');
  await expect(inventoryItems).toHaveCount(6);

  // Negative Assertion (Hard)
  await expect(page.locator('.error-message-container')).toBeHidden();

  // 10. Soft Assertions
  await expect.soft(page.locator('.title')).toHaveText('Products');

  await expect.soft(inventoryItems.first()).toBeVisible();

  await expect.soft(page.locator('.shopping_cart_link')).toBeVisible();

});

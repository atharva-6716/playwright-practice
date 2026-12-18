
const { test, expect } = require('@playwright/test');

test('Verify Playwright homepage', async ({ page }) => {

  // Open Playwright website
  await page.goto('https://playwright.dev/');

  // 1. Verify homepage title
  await expect(page).toHaveTitle(/Playwright/);

  // 2. Verify homepage URL
  await expect(page).toHaveURL('https://playwright.dev/');

  // 3. Verify Get Started link is visible
  await expect(
    page.getByRole('link', { name: /get started/i }).first()
  ).toBeVisible();

});

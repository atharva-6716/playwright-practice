
import { test, expect } from '@playwright/test';

test('Playwright Codegen Navigation Test', async ({ page }) => {

  // 1. Open Playwright homepage
  await page.goto('https://playwright.dev/');

  // 2. Verify homepage title
  await expect(page).toHaveTitle(/Playwright/);

  // 3. Verify homepage URL
  await expect(page).toHaveURL('https://playwright.dev/');

  // 4. Click Get Started
  await page.getByRole('link', { name: 'Get started' }).click();

  // 5. Verify Installation page
  await expect(page).toHaveURL(/.*intro/);

  // 6. Click Installation
  await page.getByRole('link', { name: 'Installation' }).click();

  // 7. Verify installation content
  await expect(
    page.getByRole('heading', { name: 'Installation' }).first()
  ).toBeVisible();

  // 8. Navigate to Writing tests
  await page.getByRole('link', {
    name: 'Writing tests',
    exact: true
  }).click();

  // 9. Verify Writing tests heading
  await expect(
    page.getByRole('heading', { name: 'Writing tests' }).first()
  ).toBeVisible();

});


import { test, expect } from '@playwright/test';

test('Verify Example.com page title and URL', async ({ page }) => {

  // Navigate to Example.com
  await page.goto('https://example.com');

  // Verify page title
  await expect(page).toHaveTitle('Example Domain');

  // Verify URL
  await expect(page).toHaveURL('https://example.com/');

// Verify the main page content
const paragraph = page.locator('p').first();

await expect(paragraph).toBeVisible();

await expect(paragraph).toContainText(
  'This domain is for use in documentation examples'
);

});

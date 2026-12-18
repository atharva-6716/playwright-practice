
import { test, expect } from '@playwright/test';

test('Handle autocomplete dropdown using Playwright', async ({ page }) => {

  // Open jQuery UI autocomplete demo
  await page.goto('https://jqueryui.com/autocomplete/');

  // Locate the iframe
  const demoFrame = page.frameLocator('.demo-frame');

  // Locate the autocomplete input
  const searchInput = demoFrame.locator('#tags');

  // Enter search text
  await searchInput.fill('Ja');

  // Wait for suggestions
  const suggestion = demoFrame.locator('.ui-menu');

  await expect(suggestion).toBeVisible();

  // Print available suggestions
  console.log(
    'Suggestions:',
    await demoFrame.locator('.ui-menu-item').allTextContents()
  );

  // Select JavaScript from suggestions
  await demoFrame.locator('.ui-menu-item')
    .filter({ hasText: 'JavaScript' })
    .click();

  // Verify selected value
  await expect(searchInput).toHaveValue('JavaScript');

});


import { test, expect } from '@playwright/test';

test('Verify hidden element appears on mouse hover', async ({ page }) => {

  // Open hover practice page
  await page.goto('https://the-internet.herokuapp.com/hovers');

  // Locate the first user profile
  const firstFigure = page.locator('.figure').first();

  // Hover over the profile image
  await firstFigure.locator('img').hover();

  // Verify hidden caption becomes visible
  await expect(firstFigure.locator('.figcaption')).toBeVisible();

  // Verify the displayed username
  await expect(firstFigure.locator('.figcaption')).toContainText('name: user1');

});

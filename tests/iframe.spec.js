
import { test, expect } from '@playwright/test';

test('Handle nested iFrames using Playwright', async ({ page }) => {

  // Navigate to DemoQA Nested Frames
  await page.goto('https://demoqa.com/nestedframes');

  // Locate the parent iframe
  const parentFrame = page.frameLocator('#frame1');

  // Verify parent frame text
  await expect(
    parentFrame.locator('body')
  ).toContainText('Parent frame');

  // Locate the child iframe inside the parent
  const childFrame = parentFrame.frameLocator('iframe');

  // Verify child frame text
  await expect(
    childFrame.locator('body')
  ).toContainText('Child Iframe');

});

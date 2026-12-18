
import { test, expect } from '@playwright/test';

test('Select multiple checkboxes on DemoQA', async ({ page }) => {

  await page.goto('https://demoqa.com/checkbox');

  // Expand Home using the actual tree switcher
  await page.locator('.rc-tree-switcher').first().click();

  // Select Desktop checkbox
  await page.getByRole('checkbox', { name: 'Select Desktop' }).check();

  // Select Documents checkbox
  await page.getByRole('checkbox', { name: 'Select Documents' }).check();

  // Verify both selections
  await expect(
    page.getByRole('checkbox', { name: 'Select Desktop' })
  ).toBeChecked();

  await expect(
    page.getByRole('checkbox', { name: 'Select Documents' })
  ).toBeChecked();

  // Verify result text
  await expect(page.locator('#result')).toContainText('desktop');
  await expect(page.locator('#result')).toContainText('documents');


  // TASK 2B: DROPDOWN TESTING

  // Navigate to DemoQA Select Menu
  await page.goto('https://demoqa.com/select-menu');

  // Locate the standard dropdown
  const dropdown = page.locator('#oldSelectMenu');

  // Select Blue
  await dropdown.selectOption({ label: 'Blue' });

  // Verify Blue is selected
  await expect(dropdown).toHaveValue('1');

  // Select Green
  await dropdown.selectOption({ label: 'Green' });

  // Verify the updated selection
  await expect(dropdown).toHaveValue('2');

});

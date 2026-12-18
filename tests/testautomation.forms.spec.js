
import { test, expect } from '@playwright/test';

test('Test Automation Practice - Form Elements', async ({ page }) => {

  // Open website
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Verify page title
  await expect(page).toHaveTitle(/Automation Testing Practice/);

  // 1. TEXT BOX
  await page.locator('#name').fill('Atharva Lohar');
  await page.locator('#email').fill('atharva@example.com');
  await page.locator('#phone').fill('9876543210');
  await page.locator('#textarea').fill('This is a Playwright automation practice test.');

  // Verify text box values
  await expect(page.locator('#name')).toHaveValue('Atharva Lohar');
  await expect(page.locator('#email')).toHaveValue('atharva@example.com');
  await expect(page.locator('#phone')).toHaveValue('9876543210');
  await expect(page.locator('#textarea')).toHaveValue(
    'This is a Playwright automation practice test.'
  );

  // 2. RADIO BUTTONS
  await page.locator('#male').check();
  await expect(page.locator('#male')).toBeChecked();

  await page.locator('#female').check();
  await expect(page.locator('#female')).toBeChecked();
  await expect(page.locator('#male')).not.toBeChecked();

  // 3. SINGLE SELECT DROPDOWN - COUNTRY
  await page.locator('#country').selectOption('india');
  await expect(page.locator('#country')).toHaveValue('india');

  await page.locator('#country').selectOption('canada');
  await expect(page.locator('#country')).toHaveValue('canada');

  // 4. MULTI-SELECT DROPDOWN - COLOURS
  const colors = page.locator('#colors');

  await colors.selectOption(['red', 'blue', 'green']);

  // Verify selected options
  await expect(colors).toHaveValues(['red', 'blue', 'green']);

  // 5. MULTI-SELECT DROPDOWN - ANIMALS
  const animals = page.locator('#animals');

  await animals.selectOption(['cat', 'dog']);

  // Verify selected options
  await expect(animals).toHaveValues(['cat', 'dog']);

});


const { test, expect } = require('@playwright/test');

test('Verify Playwright homepage and locators', async ({ page }) => {

  // 1. Verify homepage title and URL
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
  await expect(page).toHaveURL('https://playwright.dev/');

  // 2. Locate and click Get Started using getByRole()
  await page.getByRole('link', { name: 'Get started' }).first().click();

  // 3. Validate text using getByText()
  await expect(
    page.getByText('Installation', { exact: true }).first()
  ).toBeVisible();

  // 4. Interact with an input using getByPlaceholder()
  
// 4. Interact with the documentation search input
await page.goto('https://playwright.dev/docs/intro');

await page.getByRole('button', { name: /search/i }).click();

const searchInput = page.getByPlaceholder(/search/i);
await searchInput.fill('locators');
await expect(searchInput).toHaveValue('locators');


  // 5. Verify an image using getByAltText()
  const logo = page.getByAltText('Playwright logo');
  await expect(logo).toBeVisible();

 
  // 6. Find an existing element using getByTitle()
  await page.goto('https://playwright.dev/');

  const titledElement = page.locator('[title]:visible').first();
  const actualTitle = await titledElement.getAttribute('title');

  expect(actualTitle).not.toBeNull();

  const titleElement = page.getByTitle(actualTitle).first();
  await expect(titleElement).toBeVisible();


  
  // 7. Find elements using getByTestId()
  const header = page.locator('header').first();

  // Add a test ID to the header for this locator demonstration
  await header.evaluate(element => {
    element.setAttribute('data-testid', 'site-header');
  });

  const testIdElement = page.getByTestId('site-header');
  await expect(testIdElement).toBeVisible();


  // 8. Find elements using page.$()
  const cssElement = await page.$('nav');
  expect(cssElement).not.toBeNull();

  // 9. Find elements using XPath
  const xpathElement = await page.$('//nav');
  expect(xpathElement).not.toBeNull();

  // 10. Find elements using CSS selector
  const cssSelectorElement = page.locator('header');
  await expect(cssSelectorElement).toBeVisible();

});

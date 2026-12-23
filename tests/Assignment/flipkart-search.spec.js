const { test, expect } = require('@playwright/test');
const data = require('../../test-data/flipkart-search.json');

for (const search of data.searches) {
  test(`Flipkart - search for "${search.term}"`, async ({ page, context }) => {
    test.setTimeout(120000); // Flipkart is slow; the default 30s is not enough
    await page.goto(data.baseUrl, { waitUntil: 'domcontentloaded' });

    // Close the login pop-up if it shows up
    const closeLogin = page.getByRole('button', { name: '✕' });
    if (await closeLogin.isVisible({ timeout: 5000 }).catch(() => false)) await closeLogin.click();

    // Search
    const searchBox = page.getByRole('textbox', { name: 'Search for Products, Brands and More' });
    await searchBox.fill(search.term);
    await searchBox.press('Enter');
    await expect(page).toHaveURL(/\/search\?/);

    // Results: product links contain /p/. The very first /p/ link can be an image-only or ad link,
    // so check for the first product link whose text contains the expected product name.
    await expect(page.getByText(/Showing .* results for/).first()).toContainText(search.term, { ignoreCase: true });
    const firstProduct = page
      .locator('a[href*="/p/"]')
      .filter({ hasText: new RegExp(search.expectedInResults, 'i') })
      .first();
    await expect(firstProduct).toBeVisible();

   
  });
}

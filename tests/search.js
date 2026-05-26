// Reusable search helper: performs search and selects first product
/** @param {import('@playwright/test').Page} page */
export async function searchAndSelectAirpods(page, term = 'airpods') {
  // Accept cookies/popups if present using HomePage logic lightly here
  try {
    const cookie = page.locator('.onetrust-close-btn-handler');
    if (await cookie.count()) {
      const c = cookie.first();
      try {
        await c.waitFor({ state: 'visible', timeout: 2000 });
        await c.click({ timeout: 2000 }).catch(() => {});
      } catch (e) {
        // If the element disappears or can't be clicked, remove common cookie elements from DOM
        await page.evaluate(() => {
          const selectors = ['.onetrust-close-btn-handler', '.onetrust-pc-dark-filter', '.onetrust-banner-sdk', '.onetrust-pc-sdk', '.cookie-banner', '.cc-window'];
          selectors.forEach(s => document.querySelectorAll(s).forEach(el => el.remove()));
        }).catch(() => {});
      }
    }
  } catch (e) {}

  // Wait for search input to be visible and enabled
  await page.waitForSelector('[data-testid="search-input"]', { timeout: 5000 });
  const input = page.getByTestId('search-input');
  await input.click({ timeout: 2000 }).catch(() => {});
  await input.fill(term, { timeout: 5000 });
  await input.press('Enter');
  await page.waitForSelector('text=Results for', { timeout: 10000 }).catch(() => {});

  // Click first product tile
  const first = page.locator('[data-testid="product-tile"] a').first();
  if (await first.count()) {
    await first.scrollIntoViewIfNeeded();
    await first.click({ timeout: 5000 }).catch(() => {});
    return true;
  }

  // fallback
  const fallback = page.locator('article a').first();
  if (await fallback.count()) {
    await fallback.click().catch(() => {});
    return true;
  }
  return false;
}

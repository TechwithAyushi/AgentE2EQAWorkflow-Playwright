// Page Object for Search / Results interactions
export default class SearchPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.selectors = {
      results: '[data-testid="search-results"]',
      firstResultLink: 'article a',
    };
  }

  async openResultByTitle(title) {
    await this.page.getByRole('link', { name: title, exact: true }).click().catch(() => {});
  }

  async clickFirstResult() {
    // Wait for search results to appear
    await this.page.waitForSelector(this.selectors.results, { timeout: 10000 }).catch(() => {});

    // Try a list of candidate selectors for product tiles/links
    const candidates = [
      '[data-testid="product-tile"] a',
      '.product-tile a',
      '.product a',
      'article a',
      '[data-testid="search-results"] a',
      'a:has(img)'
    ];

    for (const sel of candidates) {
      const loc = this.page.locator(sel).filter({ has: this.page.locator(this.selectors.results) }).first();
      try {
        if (await loc.count() && await loc.isVisible()) {
          await loc.scrollIntoViewIfNeeded();
          await loc.click({ timeout: 5000 });
          return;
        }
      } catch (e) {
        // continue to next selector
      }
    }

    // Fallback: click first link in results container
    try {
      const fallback = this.page.locator(this.selectors.results + ' a').first();
      if (await fallback.count()) {
        await fallback.click().catch(() => {});
      }
    } catch (e) {}
  }
}

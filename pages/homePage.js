// Page Object for Home page
export default class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.selectors = {
      cookieBanner: '.onetrust-pc-dark-filter',
      cookieClose: 'button:has-text("Close")',
      searchInput: '[data-testid="search-input"]',
    };
  }

  async goto() {
    const base = process.env.BASE_URL || 'https://www.bestbuy.ca/en-ca';
    try {
      const origin = new URL(base).origin;
      await this.page.context().grantPermissions(['geolocation'], { origin });
      await this.page.context().setGeolocation({ latitude: 43.6532, longitude: -79.3832 });
    } catch (e) {
      // ignore if context doesn't support geolocation
    }
    await this.page.goto(base);
  }

  async acceptCookiesIfPresent() {
    const candidates = [
      this.selectors.cookieBanner,
      '.onetrust-close-btn-handler',
      'button[aria-label="Close"]',
      'button:has-text("Close")',
      'button:has-text("×")',
      'text=Close',
      'text=I Accept',
      '.cookie-banner button',
      '.privacy button'
    ];

    for (const sel of candidates) {
      try {
        const locator = this.page.locator(sel).first();
        if (await locator.count() && await locator.isVisible()) {
          await locator.click().catch(() => {});
          await this.page.waitForTimeout(300).catch(() => {});
        }
      } catch (e) {
        // continue trying other selectors
      }
    }

    // Fallback: try role-based Close button
    try {
      const closeBtn = this.page.getByRole('button', { name: 'Close' });
      if (await closeBtn.count()) await closeBtn.first().click().catch(() => {});
    } catch (e) {}
  }

  async search(term) {
    const input = this.page.getByTestId('search-input');
    await input.click();
    await input.fill(term);
    // Submit search reliably by pressing Enter and wait for results page
    await input.press('Enter');
    // wait for results heading or results container
    await Promise.race([
      this.page.waitForSelector('text=Results for', { timeout: 5000 }).catch(() => {}),
      this.page.waitForSelector('[data-testid="search-results"]', { timeout: 5000 }).catch(() => {}),
      this.page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {}),
    ]).catch(() => {});
  }
}

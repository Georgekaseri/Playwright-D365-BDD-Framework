const { Env } = require('../support/env');

class AccountsPage {
  constructor(page) {
    this.page = page;
    this.appFrameSelector = '#PowerAppsSharedAppHostIframe';

    // Top-level nav/left pane selectors (keep a small set of sensible fallbacks)
    this.topNavSelectors = [
      'a[aria-label*=\"Accounts\"]',
      'a:has-text("Accounts")',
      'button:has-text("Accounts")',
      'a[title*=\"Accounts\"]',
      'a[data-id*=\"Accounts\"]'
    ];

    // Header text we expect on the Accounts view
    this.accountsHeaderText = /My Active Accounts/i;
  }

  get defaultTimeout() {
    return (Env.defaultTimeoutMs || 60000);
  }

  // Try clicking a top-level navigation item using a list of selectors.
  async clickTopNav() {
    for (const sel of this.topNavSelectors) {
      try {
        const loc = this.page.locator(sel).first();
        await loc.waitFor({ state: 'visible', timeout: 3000 });
        await loc.click();
        return true;
      } catch (e) {
        // not present/visible — try next
      }
    }
    return false;
  }

  // Try clicking an Accounts link inside the embedded PowerApps iframe.
  async clickInsideIframe() {
    const iframeHandle = await this.page.waitForSelector(this.appFrameSelector, { state: 'attached', timeout: 5000 }).catch(() => null);
    if (!iframeHandle) return false;
    const frame = await iframeHandle.contentFrame();
    if (!frame) return false;

    // Try a few semantic locators inside the frame
    const candidates = [
      frame.getByRole('link', { name: /Accounts/i }),
      frame.getByText(/Accounts/i)
    ];

    for (const c of candidates) {
      try {
        await c.first().waitFor({ state: 'visible', timeout: 3000 });
        await c.first().click();
        return true;
      } catch (e) {
        // ignore and continue
      }
    }
    return false;
  }

  // Public method: try to navigate to Accounts by click, falling back to iframe.
  async clickAccountsLink() {
    const deadline = Date.now() + Math.max(this.defaultTimeout, 30000);
    while (Date.now() < deadline) {
      // Try top-level first
      if (await this.clickTopNav()) return;

      // Then try inside the iframe
      if (await this.clickInsideIframe()) return;

      // Wait briefly before retrying
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 1000));
    }
    throw new Error('Unable to click Accounts link (top-level or iframe) within timeout');
  }

  // Deterministic fallback: navigate directly to the Accounts entity list URL.
  async goToAccountsDirect() {
    const base = (process.env.CRM_URL || '').replace(/\/$/, '') || (Env.crmUrl || '');
    if (!base) throw new Error('CRM_URL is not set; cannot build accounts URL');
    const url = `${base}/main.aspx?pagetype=entitylist&etn=account`;
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  // Wait for the Accounts view header to appear either top-level or inside iframe.
  async waitForMyActiveAccounts() {
    const deadline = Date.now() + this.defaultTimeout + 30000; // add buffer

    while (Date.now() < deadline) {
      // Try top-level
      try {
        const top = this.page.getByText(this.accountsHeaderText).first();
        await top.waitFor({ state: 'visible', timeout: 2000 }).then(() => true).catch(() => false);
        const visible = await top.isVisible().catch(() => false);
        if (visible) return;
      } catch (e) {}

      // Try inside iframe
      try {
        const iframeHandle = await this.page.waitForSelector(this.appFrameSelector, { state: 'attached', timeout: 3000 }).catch(() => null);
        if (iframeHandle) {
          const frame = await iframeHandle.contentFrame();
          if (frame) {
            const fLoc = frame.getByText(this.accountsHeaderText).first();
            await fLoc.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false);
            const fVisible = await fLoc.isVisible().catch(() => false);
            if (fVisible) return;
          }
        }
      } catch (e) {}

      // Wait and retry
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 1000));
    }

    throw new Error('Timed out waiting for My Active Accounts header');
  }
}

module.exports = AccountsPage;

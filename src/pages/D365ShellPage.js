const { Env } = require("../support/env");

class D365ShellPage {
  constructor(page) {
    this.page = page;
    this.shellMarker = page.locator('[data-id="CommandBar"], [data-id="AppBreadCrumb"], [data-id="siteMap"]');
  }

  async open() {
    if (!Env.crmUrl) throw new Error("CRM_URL not set in .env");
    // Prefer an explicit dashboard URL if provided, then an appUrl, otherwise
    // fall back to crmUrl. If a dashboard AppId is provided we build a
    // main.aspx dashboard URL using the crm host.
    let url;
    if (Env.dashboardUrl) {
      url = Env.dashboardUrl;
    } else if (Env.dashboardAppId) {
      const base = Env.crmUrl.replace(/\/$/, "");
      url = `${base}/main.aspx?appid=${Env.dashboardAppId}&pagetype=dashboard`;
    } else {
      url = Env.appUrl || Env.crmUrl;
    }

    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }

  async waitUntilReady() {
    // Wait for visible shell/command markers
    await this.shellMarker.first().waitFor({ state: "visible", timeout: Env.defaultTimeoutMs }).catch(() => {});

    // Ensure the embedded PowerApps iframe has attached. The dashboard UI
    // lives inside `#PowerAppsSharedAppHostIframe` so wait for that element to
    // be attached so frame-locators can operate reliably.
    try {
      await this.page.waitForSelector('#PowerAppsSharedAppHostIframe', { state: 'attached', timeout: Env.defaultTimeoutMs });
    } catch (e) {
      // ignore — caller can still attempt to locate inside iframe and may
      // provide longer waits there
    }
  }
}
module.exports = D365ShellPage;

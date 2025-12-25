class DashboardPage {
  constructor(page) {
    this.page = page;
    this.myActiveCasesHeader = page.getByText(/My Active Cases/i);
    this.newCaseBtn = page.getByRole("button", { name: /New Case/i });
    this.filterByKeyword = page.getByRole("textbox", { name: /Filter by keyword/i });
    this.appFrame = page.frameLocator('#PowerAppsSharedAppHostIframe');
  }

  async waitForTier1Dashboard() {
    // The dashboard title is typically visible as "Tier 1 Dashboard" in the
    // embedded PowerApps iframe. Try top-level first, then inside the iframe.
    try {
      await this.page.getByText(/Tier 1 Dashboard/i).first().waitFor({ state: 'visible', timeout: 5000 });
      return;
    } catch (e) {
      // try iframe
    }
    await this.appFrame.getByText(/Tier 1 Dashboard/i).first().waitFor({ state: 'visible', timeout: 60000 });
  }

  async waitForMyActiveCases() {
    try {
      // Try to find the header in the main document first
      await this.myActiveCasesHeader.first().waitFor({ state: "visible", timeout: 5000 });
      return;
    } catch (e) {
      // If not found, attempt to find it inside the embedded PowerApps iframe
    }
    await this.appFrame.getByText(/My Active Cases/i).first().waitFor({ state: "visible", timeout: 60000 });
  }

  async clickNewCase() {
    await this.newCaseBtn.first().click();
  }

  async searchMyActiveCases(text) {
    await this.filterByKeyword.fill(text);
    await this.page.keyboard.press("Enter");
  }
}
module.exports = DashboardPage;

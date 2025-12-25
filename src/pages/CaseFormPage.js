class CaseFormPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('[data-id="title.fieldControl-text-box-text"], input[aria-label="Case Title"]');
  }

  async setTitle(value) {
    await this.title.first().waitFor({ state: "visible", timeout: 60000 });
    await this.title.first().fill(value);
  }
}
module.exports = CaseFormPage;

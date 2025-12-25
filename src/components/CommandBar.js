class CommandBar {
  constructor(page) {
    this.page = page;
    this.root = page.locator('[data-id="CommandBar"], [aria-label="Commands"]');
  }

  async clickByDataId(dataId) {
    await this.root.first().locator(`button[data-id="${dataId}"]`).click();
  }

  async clickByName(nameOrRegex) {
    await this.root.first().getByRole("button", { name: nameOrRegex }).click();
  }
}
module.exports = CommandBar;

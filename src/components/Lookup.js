class Lookup {
  constructor(page) {
    this.page = page;
  }

  async set(fieldContainerDataId, searchText) {
    const input = this.page.locator(`[data-id="${fieldContainerDataId}"] input, [data-id="${fieldContainerDataId}"]`);
    await input.first().fill(searchText);
    await this.page.waitForTimeout(400);
    await this.page.getByRole("option", { name: new RegExp(searchText, "i") }).first().click();
  }
}
module.exports = Lookup;

class Grid {
  constructor(page) {
    this.page = page;
  }

  async filterByKeyword(text) {
    const box = this.page.getByRole('textbox', { name: /Filter by keyword|Search this view|Search/i });
    await box.fill(text);
    await this.page.keyboard.press("Enter");
    await this.page.waitForTimeout(800);
  }

  async openLinkByText(textOrRegex) {
    await this.page.getByRole('link', { name: textOrRegex }).first().click();
  }
}
module.exports = Grid;

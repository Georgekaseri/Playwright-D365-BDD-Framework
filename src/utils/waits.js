class Waits {
  constructor(page) {
    this.page = page;
  }
  async short() { await this.page.waitForTimeout(500); }
  async medium() { await this.page.waitForTimeout(1000); }
  async long() { await this.page.waitForTimeout(2000); }
}
module.exports = Waits;

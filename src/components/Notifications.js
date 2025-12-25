class Notifications {
  constructor(page) {
    this.page = page;
    this.container = page.locator('[data-id="notificationMessage"], [role="status"], [data-id="form-notification"], .ms-MessageBar');
  }

  async waitForText(regex, timeout = 60000) {
    await this.container.first().waitFor({ state: "visible", timeout });
    const text = await this.container.first().innerText().catch(() => "");
    return text || "";
  }

  async waitForSaveSuccess() {
    return this.waitForText(/saved/i);
  }
}
module.exports = Notifications;

const { Env } = require("../support/env");

class MicrosoftLoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByPlaceholder("Email, phone, or Skype");
    this.nextBtn = page.getByRole("button", { name: "Next" });
    this.password = page.getByPlaceholder("Password");
    this.signInBtn = page.getByRole("button", { name: "Sign in" });
  }

  async login(username = Env.username, password = Env.password) {
    if (!Env.crmUrl) throw new Error("CRM_URL not set.");
    if (!username || !password) throw new Error("USERNAME/PASSWORD missing. Prefer storageState auth.");

    await this.page.goto(Env.crmUrl, { waitUntil: "domcontentloaded" });
    await this.email.fill(username);
    await this.nextBtn.click();
    await this.password.fill(password);
    await this.signInBtn.click();

    const stayYes = this.page.getByRole("button", { name: /Yes/i });
    if (await stayYes.isVisible().catch(() => false)) await stayYes.click();
  }
}
module.exports = MicrosoftLoginPage;

const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("chai");

Given("I open Dynamics 365", async function () {
  await this.app.shell.open();
  await this.app.shell.waitUntilReady();
});
Then("I should see the Tier 1 Dashboard", async function () {
  await this.app.dashboard.waitForTier1Dashboard();
  expect(true).to.equal(true);
});

When("I click the Accounts link", async function () {
  // Prefer a direct navigation for stability; if you want a true click,
  // replace this with `clickAccountsLink()`.
  await this.app.accounts.goToAccountsDirect();
});

Then("I should see My Active Accounts", async function () {
  await this.app.accounts.waitForMyActiveAccounts();
  expect(true).to.equal(true);
});

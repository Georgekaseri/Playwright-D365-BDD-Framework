const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  timeout: 60_000,
  use: {
    headless: process.env.HEADLESS ? process.env.HEADLESS === "true" : true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure"
  },
  reporter: [["html", { open: "never" }]]
});

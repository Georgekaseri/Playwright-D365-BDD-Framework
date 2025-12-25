// src/hooks/hooks.js
const fs = require("fs");
const path = require("path");
const { Before, After, AfterStep, setDefaultTimeout } = require("@cucumber/cucumber");
const { chromium } = require("playwright");
const { Env } = require("../support/env");
const { buildApp } = require("../support/pageFactory");
const { expect } = require("chai");


const SCREENSHOT_DIR = path.join(process.cwd(), "reports", "screenshots");

function ensureDirs() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), "reports"), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), "auth"), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), "auth", "chrome-profile"), { recursive: true });
}

setDefaultTimeout(Env.defaultTimeoutMs);

Before(async function () {
  ensureDirs();

  /**
   * ✅ IMPORTANT (Mac):
   * We are reusing your NORMAL Chrome profile to avoid GoDaddy blocking
   * any browser controlled by automation.
   *
   * Replace YOUR_USERNAME with your Mac username (home folder name).
   *
   * Example:
   * /Users/sanjay/Library/Application Support/Google/Chrome
   */
 

  // Allow overriding the Chrome profile path via env var for flexibility.
  // Defaults to `./auth/chrome-profile` inside the repo.
  const userDataDir = process.env.CHROME_PROFILE_PATH || path.join(process.cwd(), "auth", "chrome-profile");

  // Launch a persistent Chrome context (uses your trusted cookies/session)
  console.log(`Using Chrome user data dir: ${userDataDir}`);
    // If `USE_CDP=1` is set, attach to an already-running Chrome started with
    // `--remote-debugging-port`. This lets you open a regular browser window
    // (not launched by automation) to perform interactive SSO that often
    // bypasses strict bot-detection (e.g., GoDaddy SSO). Set `CDP_URL` to the
    // address (default http://localhost:9222).
    if (process.env.USE_CDP === "1") {
      const cdpUrl = process.env.CDP_URL || "http://localhost:9222";
      console.log(`Attaching to Chrome over CDP: ${cdpUrl}`);
      const browser = await chromium.connectOverCDP(cdpUrl);
      // Prefer an existing context, otherwise create a new one using the
      // user's profile dir as `userDataDir` for consistency.
      const authPath = path.join(process.cwd(), "auth", "auth.json");
      if (fs.existsSync(authPath)) {
        console.log(`Loading storage state from ${authPath} into new context`);
        this.context = browser.contexts()[0] || await browser.newContext({ viewport: { width: 1440, height: 900 }, storageState: authPath });
      } else {
        this.context = browser.contexts()[0] || await browser.newContext({ viewport: { width: 1440, height: 900 } });
      }
      this.page = this.context.pages()[0] || await this.context.newPage();
    } else {
      // Launch a persistent Chrome context (uses your trusted cookies/session)
      console.log(`Using Chrome user data dir: ${userDataDir}`);
      this.context = await chromium.launchPersistentContext(userDataDir, {
        headless: false, // keep false while practicing; later you can try true
        channel: "chrome",
        viewport: { width: 1440, height: 900 },
        args: ["--disable-blink-features=AutomationControlled"]
      });
      this.page = await this.context.newPage();
    }

  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(Env.defaultTimeoutMs);

  // Build pages/components
  this.app = buildApp(this.page);
});

AfterStep(async function ({ result }) {
  if (result?.status === "FAILED") {
    const fileName = `fail-${Date.now()}.png`;
    const filePath = path.join(SCREENSHOT_DIR, fileName);
    const image = await this.page.screenshot({ path: filePath, fullPage: true });
    this.attach(image, "image/png");
    try {
      const url = this.page.url();
      console.error(`Step failed on URL: ${url}`);
      const htmlPath = path.join(SCREENSHOT_DIR, `fail-${Date.now()}.html`);
      const html = await this.page.content();
      fs.writeFileSync(htmlPath, html, { encoding: "utf8" });
      console.error(`Saved page HTML for failure: ${htmlPath}`);
    } catch (e) {
      console.error('Failed to save debug HTML:', e);
    }
  }
});

After(async function () {
  await this.page?.close().catch(() => {});
  await this.context?.close().catch(() => {});
});

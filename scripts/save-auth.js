require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const crmUrl = process.env.CRM_URL;
  const appUrl = process.env.APP_URL;

  if (!crmUrl) {
    console.error("CRM_URL is missing. Set it in .env");
    process.exit(1);
  }

  const outDir = path.join(process.cwd(), "auth");
  fs.mkdirSync(outDir, { recursive: true });

  // Use a persistent profile (trusted) for login
  const userDataDir = process.env.CHROME_PROFILE_PATH || path.join(process.cwd(), "auth", "chrome-profile");

  let context;
  // If requested, attach to a running Chrome via CDP. This allows using a
  // non-automated browser window to complete login and often avoids bot
  // detection by SSO providers.
  if (process.env.USE_CDP === "1") {
    const cdpUrl = process.env.CDP_URL || "http://localhost:9222";
    console.log(`Attaching to Chrome over CDP: ${cdpUrl}`);
    const browser = await chromium.connectOverCDP(cdpUrl);
    context = browser.contexts()[0] || await browser.newContext({ viewport: { width: 1440, height: 900 } });
  } else {
    context = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      channel: "chrome",
      viewport: { width: 1440, height: 900 },
      args: ["--disable-blink-features=AutomationControlled"]
    });
  }

  const page = context.pages()[0] || await context.newPage();
  const urlToOpen = appUrl || crmUrl;

  console.log("Opening:", urlToOpen);
  await page.goto(urlToOpen, { waitUntil: "domcontentloaded" });

  console.log("\n✅ Complete login (incl. MFA) in the opened browser.\n");
  // Wait for any page in the context to reach the app/main url. Some SSO flows
  // open popup windows or redirect a different tab, so waiting only on the
  // initial page can cause failures when that page is closed.
  const waitForAppUrl = async (ctx, regex, timeout = 180000) => {
    const deadline = Date.now() + timeout;

    const checkPages = () => {
      for (const p of ctx.pages()) {
        try {
          const u = p.url();
          if (regex.test(u)) return true;
        } catch (e) {
          // ignore pages that may be closed between iterations
        }
      }
      return false;
    };

    while (Date.now() < deadline) {
      if (checkPages()) return;
      // wait briefly for new pages / navigations
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 1000));
    }
    throw new Error('Timed out waiting for app URL');
  };

  await waitForAppUrl(context, /main\.aspx|apps/i, 180000);

  const authPath = path.join(outDir, "auth.json");
  await context.storageState({ path: authPath });

  console.log("✅ Saved auth to:", authPath);
  await context.close();
})();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection in save-auth script:', err);
  process.exit(1);
});

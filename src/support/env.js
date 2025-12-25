require("dotenv").config();

const Env = {
  crmUrl: process.env.CRM_URL,
  appUrl: process.env.APP_URL,
  dashboardUrl: process.env.DASHBOARD_URL,
  dashboardAppId: process.env.DASHBOARD_APPID,
  username: process.env.USERNAME,
  password: process.env.PASSWORD,
  headless: process.env.HEADLESS ? process.env.HEADLESS === "true" : true,
  defaultTimeoutMs: process.env.DEFAULT_TIMEOUT_MS ? Number(process.env.DEFAULT_TIMEOUT_MS) : 60_000,
  slowMoMs: process.env.SLOW_MO_MS ? Number(process.env.SLOW_MO_MS) : 0
};

if (!Env.crmUrl) {
  console.warn("[env] CRM_URL is not set. Set it in .env");
}

module.exports = { Env };

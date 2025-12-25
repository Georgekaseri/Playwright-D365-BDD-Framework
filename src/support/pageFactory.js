const D365ShellPage = require("../pages/D365ShellPage");
const DashboardPage = require("../pages/DashboardPage");
const CaseFormPage = require("../pages/CaseFormPage");
const MicrosoftLoginPage = require("../pages/MicrosoftLoginPage");
const AccountsPage = require("../pages/AccountsPage");

const CommandBar = require("../components/CommandBar");
const Grid = require("../components/Grid");
const Lookup = require("../components/Lookup");
const Notifications = require("../components/Notifications");
const Waits = require("../utils/waits");

function buildApp(page) {
  return {
    shell: new D365ShellPage(page),
    dashboard: new DashboardPage(page),
    accounts: new AccountsPage(page),
    caseForm: new CaseFormPage(page),
    msLogin: new MicrosoftLoginPage(page),

    commandBar: new CommandBar(page),
    grid: new Grid(page),
    lookup: new Lookup(page),
    notifications: new Notifications(page),

    waits: new Waits(page)
  };
}

module.exports = { buildApp };

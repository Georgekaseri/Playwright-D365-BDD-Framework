module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    require: [
      "src/support/env.js",
      "src/hooks/hooks.js",
      "src/steps/**/*.js"
    ],
    format: [
      "progress-bar",
      "html:reports/cucumber-report.html"
    ],
    publishQuiet: true
  }
};

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
    defaultCommandTimeout :10000
    // implement node event listeners here
    },
  },
});

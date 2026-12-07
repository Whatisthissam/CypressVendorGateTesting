const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        baseUrl: "http://localhost:5173",
        supportFile: false, // Disables default support file requirement
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
    },
});

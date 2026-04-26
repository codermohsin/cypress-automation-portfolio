// ***********************************************************
// This file is loaded automatically before each test file.
// You can change the location of this file or turn off
// automatic loading via the configFile option.
// ***********************************************************

// Import commands.js using ES2015 syntax:
import "./commands";

// Hide fetch/XHR requests from command log for cleaner output
const app = window.top;
if (!app.document.head.querySelector("[data-hide-command-log-request]")) {
  const style = app.document.createElement("style");
  style.innerHTML =
    ".command-name-request, .command-name-xhr { display: none }";
  style.setAttribute("data-hide-command-log-request", "");
  app.document.head.appendChild(style);
}

// Global handler for uncaught exceptions on test apps we don't control
Cypress.on("uncaught:exception", (err, runnable) => {
  // Returning false here prevents Cypress from failing the test
  // when third-party scripts on demo sites throw errors
  return false;
});

// Log additional info before each test
beforeEach(() => {
  cy.task("log", `Starting test: ${Cypress.currentTest.title}`);
});

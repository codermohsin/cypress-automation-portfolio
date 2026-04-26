// ***********************************************
// Custom commands extend Cypress with reusable logic.
// This keeps tests readable and reduces duplication.
// ***********************************************

/**
 * Custom login command for automationexercise.com
 * @param {string} email - User email
 * @param {string} password - User password
 */
Cypress.Commands.add("login", (email, password) => {
  cy.visit("/login");
  cy.get('input[data-qa="login-email"]').type(email);
  cy.get('input[data-qa="login-password"]').type(password);
  cy.get('button[data-qa="login-button"]').click();
});

/**
 * Custom signup command
 * @param {Object} user - User object with name, email
 */
Cypress.Commands.add("startSignup", (user) => {
  cy.visit("/login");
  cy.get('input[data-qa="signup-name"]').type(user.name);
  cy.get('input[data-qa="signup-email"]').type(user.email);
  cy.get('button[data-qa="signup-button"]').click();
});

/**
 * Add a product to cart by index
 * @param {number} productIndex - Index of the product on the products page
 */
Cypress.Commands.add("addProductToCart", (productIndex = 0) => {
  cy.visit("/products");
  cy.get(".features_items .product-image-wrapper")
    .eq(productIndex)
    .trigger("mouseover");
  cy.get(".features_items .product-image-wrapper")
    .eq(productIndex)
    .find(".overlay-content .add-to-cart")
    .click({ force: true });
  cy.get(".modal-content").should("be.visible");
  cy.contains("Continue Shopping").click();
});

/**
 * Generate a unique email for signup tests
 */
Cypress.Commands.add("generateUniqueEmail", () => {
  const timestamp = Date.now();
  return cy.wrap(`testuser_${timestamp}@example.com`);
});

/**
 * Verify API response status and structure
 * @param {Object} response - Cypress response object
 * @param {number} expectedStatus - Expected HTTP status code
 */
Cypress.Commands.add("verifyApiResponse", (response, expectedStatus) => {
  expect(response.status).to.eq(expectedStatus);
  expect(response.headers).to.have.property("content-type");
  expect(response.duration).to.be.lessThan(5000);
});

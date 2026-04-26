/// <reference types="cypress" />

describe("User Registration Flow", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should successfully navigate to the signup page", () => {
    cy.contains("Signup / Login").click();
    cy.url().should("include", "/login");
    cy.contains("New User Signup!").should("be.visible");
  });

  it("should validate signup form requires name and email", () => {
    cy.visit("/login");
    cy.get('button[data-qa="signup-button"]').click();
    // HTML5 validation should prevent submission
    cy.get('input[data-qa="signup-name"]:invalid').should("exist");
  });

  it("should reject signup with already registered email", () => {
    cy.fixture("users").then((users) => {
      cy.visit("/login");
      cy.get('input[data-qa="signup-name"]').type(users.validUser.name);
      cy.get('input[data-qa="signup-email"]').type("admin@example.com");
      cy.get('button[data-qa="signup-button"]').click();
      // Site shows error message for existing email
      cy.contains("Email Address already exist!", { timeout: 5000 }).should(
        "be.visible"
      );
    });
  });

  it("should accept valid signup form submission and proceed to details page", () => {
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    cy.visit("/login");
    cy.get('input[data-qa="signup-name"]').type("Mohsin Test");
    cy.get('input[data-qa="signup-email"]').type(uniqueEmail);
    cy.get('button[data-qa="signup-button"]').click();
    cy.contains("Enter Account Information", { timeout: 10000 }).should(
      "be.visible"
    );
  });
});

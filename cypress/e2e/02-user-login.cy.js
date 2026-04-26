/// <reference types="cypress" />

describe("User Login Flow", () => {
  beforeEach(() => {
    cy.visit("/login");
  });

  it("should display the login form with all required fields", () => {
    cy.contains("Login to your account").should("be.visible");
    cy.get('input[data-qa="login-email"]').should("be.visible");
    cy.get('input[data-qa="login-password"]').should("be.visible");
    cy.get('button[data-qa="login-button"]').should("be.visible");
  });

  it("should reject login with invalid credentials", () => {
    cy.fixture("users").then((users) => {
      cy.get('input[data-qa="login-email"]').type(users.invalidUser.email);
      cy.get('input[data-qa="login-password"]').type(users.invalidUser.password);
      cy.get('button[data-qa="login-button"]').click();
      cy.contains("Your email or password is incorrect!", { timeout: 5000 })
        .should("be.visible");
    });
  });

  it("should reject login with empty credentials", () => {
    cy.get('button[data-qa="login-button"]').click();
    // HTML5 validation prevents submission
    cy.get('input[data-qa="login-email"]:invalid').should("exist");
  });

  it("should validate email format in login field", () => {
    cy.get('input[data-qa="login-email"]').type("invalid-email-format");
    cy.get('input[data-qa="login-password"]').type("password123");
    cy.get('button[data-qa="login-button"]').click();
    cy.get('input[data-qa="login-email"]:invalid').should("exist");
  });
});

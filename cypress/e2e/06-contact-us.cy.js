/// <reference types="cypress" />

describe("Contact Us Form", () => {
  beforeEach(() => {
    cy.visit("/contact_us");
  });

  it("should display the contact us form with all fields", () => {
    cy.contains("Get In Touch").should("be.visible");
    cy.get('input[data-qa="name"]').should("be.visible");
    cy.get('input[data-qa="email"]').should("be.visible");
    cy.get('input[data-qa="subject"]').should("be.visible");
    cy.get('textarea[data-qa="message"]').should("be.visible");
    cy.get('input[data-qa="submit-button"]').should("be.visible");
  });

  it("should validate required fields on empty submission", () => {
    cy.get('input[data-qa="submit-button"]').click();
    cy.get('input[data-qa="name"]:invalid').should("exist");
  });

  it("should fill out the contact form with valid data", () => {
    cy.fixture("products").then((data) => {
      const form = data.contactForm;
      cy.get('input[data-qa="name"]').type(form.name);
      cy.get('input[data-qa="email"]').type(form.email);
      cy.get('input[data-qa="subject"]').type(form.subject);
      cy.get('textarea[data-qa="message"]').type(form.message);
      // Verify values entered
      cy.get('input[data-qa="name"]').should("have.value", form.name);
      cy.get('input[data-qa="email"]').should("have.value", form.email);
    });
  });

  it("should validate email format in contact form", () => {
    cy.get('input[data-qa="name"]').type("Test User");
    cy.get('input[data-qa="email"]').type("invalid-email");
    cy.get('input[data-qa="subject"]').type("Test Subject");
    cy.get('textarea[data-qa="message"]').type("Test message");
    cy.get('input[data-qa="submit-button"]').click();
    cy.get('input[data-qa="email"]:invalid').should("exist");
  });
});

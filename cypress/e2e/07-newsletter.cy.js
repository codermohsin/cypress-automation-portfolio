/// <reference types="cypress" />

describe("Newsletter Subscription", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should display the subscription section in footer", () => {
    cy.scrollTo("bottom");
    cy.contains("Subscription").should("be.visible");
    cy.get("#susbscribe_email").should("be.visible");
    cy.get("#subscribe").should("be.visible");
  });

  it("should successfully subscribe with a valid email", () => {
    const uniqueEmail = `subscriber_${Date.now()}@testmail.com`;
    cy.scrollTo("bottom");
    cy.get("#susbscribe_email").type(uniqueEmail);
    cy.get("#subscribe").click();
    cy.contains("You have been successfully subscribed!", { timeout: 5000 })
      .should("be.visible");
  });

  it("should reject subscription with invalid email format", () => {
    cy.scrollTo("bottom");
    cy.get("#susbscribe_email").type("invalid-email");
    cy.get("#subscribe").click();
    cy.get("#susbscribe_email:invalid").should("exist");
  });

  it("should reject subscription with empty email", () => {
    cy.scrollTo("bottom");
    cy.get("#subscribe").click();
    cy.get("#susbscribe_email:invalid").should("exist");
  });
});

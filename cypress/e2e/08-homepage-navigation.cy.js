/// <reference types="cypress" />

describe("Homepage Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the homepage successfully", () => {
    cy.title().should("not.be.empty");
    cy.get("#header").should("be.visible");
    cy.get("#footer").should("be.visible");
  });

  it("should display all main navigation menu items", () => {
    cy.get(".shop-menu .nav").within(() => {
      cy.contains("Home").should("be.visible");
      cy.contains("Products").should("be.visible");
      cy.contains("Cart").should("be.visible");
      cy.contains("Signup / Login").should("be.visible");
      cy.contains("Contact us").should("be.visible");
    });
  });

  it("should navigate to Products page from menu", () => {
    cy.get(".shop-menu").contains("Products").click();
    cy.url().should("include", "/products");
    cy.contains("All Products").should("be.visible");
  });

  it("should navigate to Cart page from menu", () => {
    cy.get(".shop-menu").contains("Cart").click();
    cy.url().should("include", "/view_cart");
  });

  it("should navigate to Contact Us page from menu", () => {
    cy.get(".shop-menu").contains("Contact us").click();
    cy.url().should("include", "/contact_us");
    cy.contains("Get In Touch").should("be.visible");
  });

  it("should display the carousel/slider on homepage", () => {
    cy.get("#slider").should("be.visible");
    cy.get(".carousel-inner .item").should("have.length.greaterThan", 0);
  });

  it("should scroll up to top when clicking scroll up arrow", () => {
    cy.scrollTo("bottom");
    cy.wait(1000);
    cy.get("#scrollUp", { timeout: 5000 }).should("be.visible").click();
    cy.window().its("scrollY").should("equal", 0);
  });
});

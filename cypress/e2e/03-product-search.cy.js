/// <reference types="cypress" />

describe("Product Search and Browse", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("should load products page with product list", () => {
    cy.contains("All Products").should("be.visible");
    cy.get(".features_items .product-image-wrapper").should(
      "have.length.greaterThan",
      0
    );
  });

  it("should search for a valid product and display results", () => {
    cy.fixture("products").then((data) => {
      cy.get("#search_product").type(data.searchTerms.valid);
      cy.get("#submit_search").click();
      cy.contains("Searched Products").should("be.visible");
      cy.get(".features_items .product-image-wrapper").should(
        "have.length.greaterThan",
        0
      );
    });
  });

  it("should display no results for invalid search term", () => {
    cy.fixture("products").then((data) => {
      cy.get("#search_product").type(data.searchTerms.invalid);
      cy.get("#submit_search").click();
      cy.get(".features_items .product-image-wrapper").should("have.length", 0);
    });
  });

  it("should navigate to product details when clicking View Product", () => {
    cy.get(".choose .nav li a").first().click();
    cy.url().should("include", "/product_details");
    cy.get(".product-information").should("be.visible");
    cy.get(".product-information h2").should("not.be.empty");
  });

  it("should filter products by Women category", () => {
    cy.get(".left-sidebar").contains("Women").click();
    cy.get("#Women .panel-body").should("be.visible");
  });
});

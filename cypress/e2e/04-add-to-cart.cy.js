/// <reference types="cypress" />

describe("Shopping Cart - Add Products", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("should add a single product to cart", () => {
    cy.get(".features_items .product-image-wrapper")
      .first()
      .trigger("mouseover");
    cy.get(".features_items .product-image-wrapper")
      .first()
      .find(".overlay-content .add-to-cart")
      .click({ force: true });
    cy.get(".modal-content").should("be.visible");
    cy.contains("Your product has been added to cart.").should("be.visible");
  });

  it("should allow continuing shopping after adding product", () => {
    cy.addProductToCart(0);
    cy.url().should("include", "/products");
  });

  it("should navigate to cart page after adding product", () => {
    cy.get(".features_items .product-image-wrapper")
      .first()
      .trigger("mouseover");
    cy.get(".features_items .product-image-wrapper")
      .first()
      .find(".overlay-content .add-to-cart")
      .click({ force: true });
    cy.contains("View Cart").click();
    cy.url().should("include", "/view_cart");
    cy.get("#cart_info_table tbody tr").should("have.length.greaterThan", 0);
  });

  it("should add multiple products to cart and verify count", () => {
    cy.addProductToCart(0);
    cy.addProductToCart(1);
    cy.visit("/view_cart");
    cy.get("#cart_info_table tbody tr").should("have.length", 2);
  });

  it("should display correct product details in cart", () => {
    cy.addProductToCart(0);
    cy.visit("/view_cart");
    cy.get("#cart_info_table tbody tr")
      .first()
      .within(() => {
        cy.get(".cart_description").should("not.be.empty");
        cy.get(".cart_price").should("not.be.empty");
        cy.get(".cart_quantity").should("contain", "1");
      });
  });
});

/// <reference types="cypress" />

describe("Shopping Cart - Remove Products", () => {
  beforeEach(() => {
    cy.visit("/products");
    cy.addProductToCart(0);
    cy.addProductToCart(1);
    cy.visit("/view_cart");
  });

  it("should display the remove button for each cart item", () => {
    cy.get("#cart_info_table tbody tr").each(($row) => {
      cy.wrap($row).find(".cart_quantity_delete").should("be.visible");
    });
  });

  it("should remove a single product from the cart", () => {
    cy.get("#cart_info_table tbody tr").then(($rows) => {
      const initialCount = $rows.length;
      cy.get("#cart_info_table tbody tr")
        .first()
        .find(".cart_quantity_delete")
        .click();
      cy.wait(1000);
      cy.get("#cart_info_table tbody tr").should("have.length", initialCount - 1);
    });
  });

  it("should display empty cart message after removing all products", () => {
    cy.get("#cart_info_table tbody tr").each(($row) => {
      cy.wrap($row).find(".cart_quantity_delete").click();
      cy.wait(500);
    });
    cy.contains("Cart is empty!").should("be.visible");
  });
});

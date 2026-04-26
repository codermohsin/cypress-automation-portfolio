/// <reference types="cypress" />

describe("API Testing - GET Requests (reqres.in)", () => {
  const apiUrl = Cypress.env("apiUrl");

  it("should fetch list of users with status 200", () => {
    cy.request("GET", `${apiUrl}/users?page=1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("page", 1);
      expect(response.body).to.have.property("data").that.is.an("array");
      expect(response.body.data.length).to.be.greaterThan(0);
      expect(response.duration).to.be.lessThan(5000);
    });
  });

  it("should fetch a single user by ID", () => {
    cy.request("GET", `${apiUrl}/users/2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.have.property("id", 2);
      expect(response.body.data).to.have.property("email");
      expect(response.body.data).to.have.property("first_name");
      expect(response.body.data).to.have.property("last_name");
    });
  });

  it("should return 404 for non-existent user", () => {
    cy.request({
      method: "GET",
      url: `${apiUrl}/users/23`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it("should validate response schema for user list", () => {
    cy.request("GET", `${apiUrl}/users?page=2`).then((response) => {
      expect(response.body).to.have.all.keys(
        "page",
        "per_page",
        "total",
        "total_pages",
        "data",
        "support"
      );
      response.body.data.forEach((user) => {
        expect(user).to.have.all.keys(
          "id",
          "email",
          "first_name",
          "last_name",
          "avatar"
        );
      });
    });
  });

  it("should support pagination parameters", () => {
    cy.request("GET", `${apiUrl}/users?page=2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.page).to.eq(2);
    });
  });
});

/// <reference types="cypress" />

describe("API Testing - POST, PUT, DELETE Requests", () => {
  const apiUrl = Cypress.env("apiUrl");

  it("should create a new user with POST request", () => {
    const newUser = {
      name: "Mohsin Ali",
      job: "QA Engineer",
    };

    cy.request("POST", `${apiUrl}/users`, newUser).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property("name", newUser.name);
      expect(response.body).to.have.property("job", newUser.job);
      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("createdAt");
    });
  });

  it("should update a user with PUT request", () => {
    const updatedUser = {
      name: "Mohsin Updated",
      job: "Senior QA Engineer",
    };

    cy.request("PUT", `${apiUrl}/users/2`, updatedUser).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("name", updatedUser.name);
      expect(response.body).to.have.property("job", updatedUser.job);
      expect(response.body).to.have.property("updatedAt");
    });
  });

  it("should partially update a user with PATCH request", () => {
    const patchData = {
      job: "Lead QA Engineer",
    };

    cy.request("PATCH", `${apiUrl}/users/2`, patchData).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("job", patchData.job);
    });
  });

  it("should delete a user and return 204 status", () => {
    cy.request("DELETE", `${apiUrl}/users/2`).then((response) => {
      expect(response.status).to.eq(204);
    });
  });

  it("should successfully register a user", () => {
    const credentials = {
      email: "eve.holt@reqres.in",
      password: "pistol",
    };

    cy.request("POST", `${apiUrl}/register`, credentials).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("token");
    });
  });

  it("should fail registration when password is missing", () => {
    const credentials = {
      email: "sydney@fife",
    };

    cy.request({
      method: "POST",
      url: `${apiUrl}/register`,
      body: credentials,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body).to.have.property("error");
    });
  });

  it("should successfully login with valid credentials", () => {
    const credentials = {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    };

    cy.request("POST", `${apiUrl}/login`, credentials).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
      expect(response.body.token).to.not.be.empty;
    });
  });
});

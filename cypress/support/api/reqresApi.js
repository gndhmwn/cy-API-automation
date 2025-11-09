class ReqresApi {
  constructor() {
    this.defaultHeaders = {
      accept: 'application/json',
      'Content-Type': 'application/json'
    };

    this.secureHeaders = {
      ...this.defaultHeaders,
      'x-api-key': 'reqres-free-v1'
    };
  }

  getUsers(page = 1) {
    return cy.request({
      method: 'GET',
      url: '/users',
      headers: this.defaultHeaders,
      qs: { page }
    });
  }

  getUser(id) {
    return cy.request({
      method: 'GET',
      url: `/users/${id}`,
      headers: this.defaultHeaders,
      failOnStatusCode: false
    });
  }

  createUser(body) {
    return cy.request({
      method: 'POST',
      url: '/users',
      headers: this.secureHeaders,
      body
    });
  }

  updateUserPut(id, body) {
    return cy.request({
      method: 'PUT',
      url: `/users/${id}`,
      headers: this.secureHeaders,
      body
    });
  }

  updateUserPatch(id, body) {
    return cy.request({
      method: 'PATCH',
      url: `/users/${id}`,
      headers: this.secureHeaders,
      body
    });
  }

  deleteUser(id) {
    return cy.request({
      method: 'DELETE',
      url: `/users/${id}`,
      headers: this.secureHeaders
    });
  }

  register(body, failOnStatusCode = false) {
    return cy.request({
      method: 'POST',
      url: '/register',
      headers: this.secureHeaders,
      body,
      failOnStatusCode
    });
  }

  login(body, failOnStatusCode = false) {
    return cy.request({
      method: 'POST',
      url: '/login',
      headers: this.secureHeaders,
      body,
      failOnStatusCode
    });
  }
}

module.exports = new ReqresApi();


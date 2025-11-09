const reqresApi = require('../support/api/reqresApi');

describe('Reqres.in API Automation - Cypress JS (Fixtures + POM)', () => {
  let usersData;
  let authData;

  before(() => {
    cy.fixture('users').then((data) => {
      usersData = data;
    });

    cy.fixture('auth').then((data) => {
      authData = data;
    });
  });

  it('TC-001: Get list users (page 2) - 200', () => {
    reqresApi.getUsers(2).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('page', 2);
      expect(response.body.data).to.be.an('array').and.to.have.length.greaterThan(0);
    });
  });

  it('TC-002: Get single user with valid id - 200', () => {
    reqresApi.getUser(usersData.userId).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.have.property('id', usersData.userId);
    });
  });

  it('TC-003: Get single user with unknown id - 404', () => {
    reqresApi.getUser(usersData.unknownUserId).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('TC-004: Create user - 201', () => {
    reqresApi.createUser(usersData.createUser).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.include({
        name: usersData.createUser.name,
        job: usersData.createUser.job
      });
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('createdAt');
    });
  });

  it('TC-005: Update user with PUT - 200', () => {
    reqresApi.updateUserPut(usersData.userId, usersData.updateUser).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.include({
        name: usersData.updateUser.name,
        job: usersData.updateUser.job
      });
      expect(response.body).to.have.property('updatedAt');
    });
  });

  it('TC-006: Partial update user with PATCH - 200', () => {
    reqresApi.updateUserPatch(usersData.userId, usersData.partialUpdateUser).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.include(usersData.partialUpdateUser);
      expect(response.body).to.have.property('updatedAt');
    });
  });

  it('TC-007: Delete user - 204', () => {
    reqresApi.deleteUser(usersData.userId).then((response) => {
      expect(response.status).to.eq(204);
      expect(response.body).to.be.empty;
    });
  });

  it('TC-008: Register user with valid data - 200', () => {
    reqresApi.register(authData.register.valid).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('token');
    });
  });

  it('TC-009: Register user with invalid data (missing password) - 400', () => {
    reqresApi.register(authData.register.invalid, false).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body).to.have.property('error');
    });
  });

  it('TC-010: Login user with valid credential - 200', () => {
    reqresApi.login(authData.login.valid).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('token');
    });
  });

  it('TC-011: Login user with missing password - 400', () => {
    reqresApi.login(authData.login.missingPassword, false).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body).to.have.property('error');
    });
  });
});

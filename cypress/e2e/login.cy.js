describe('Login', () => {
     beforeEach(() => {
    cy.visit('https://practicesoftwaretesting.com/auth/login');
    });
    it('Verify login form visibility', () => {
        cy.get('[data-test="email"]').should('be.visible');
        cy.get('[data-test="password"]').should('be.visible');
        cy.get('[data-test="login-submit"]').should('be.visible');
    });
    it('Login with invalid credentials',() => {
        cy.get('[data-test="email"]').type('invalid@example.com');
        cy.get('[data-test="password"]').type('InvalidPassword123!');
        cy.get('[data-test="login-submit"]').click();
        cy.get('[data-test="login-error"]').should('contain.text', "Invalid email or password");
    });
    it('Login with empty credentials',() => {
       cy.get('[data-test="login-submit"]').click();
       cy.get('[data-test="email-error"]').should('contain.text', "Email is required");
       cy.get('[data-test="password-error"]').should('contain.text', "Password is required");
    });
    it('Login with invalid email format',() => {
        cy.get('[data-test="email"]').type('invalidemail');
        cy.get('[data-test="password"]').type('Password123!');
        cy.get('[data-test="login-submit"]').click();
        cy.get('[data-test="email-error"]').should('contain.text',"Email format is invalid");
        cy.get('[data-test="login-error"]').should('not.exist');

    });
})
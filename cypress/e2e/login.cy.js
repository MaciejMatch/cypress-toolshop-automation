describe('Login', () => {
    it('Verify login form visibility', () => {
        cy.visit('https://practicesoftwaretesting.com/auth/login');
        cy.get('[data-test="email"]').should('be.visible');
        cy.get('[data-test="password"]').should('be.visible');
        cy.get('[data-test="login-submit"]').should('be.visible')
    })
})
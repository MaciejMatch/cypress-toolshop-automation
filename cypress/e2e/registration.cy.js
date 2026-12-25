describe('Registration',()=> {
    beforeEach(() => {
    cy.visit('https://practicesoftwaretesting.com/auth/register');
    });
    it('Verify registration form visibility',() =>{
    const registrationSelectors = [
    '[data-test="first-name"]',
    '[data-test="last-name"]',
    '[data-test="dob"]',
    '[data-test="country"]',
    '[data-test="postal_code"]',
    '[data-test="house_number"]',
    '[data-test="street"]',
    '[data-test="city"]',
    '[data-test="state"]',
    '[data-test="phone"]',
    '[data-test="email"]',
    '[data-test="password"]',
    '[data-test="register-submit"]'
];
    for(const field of registrationSelectors){
        cy.get(field).should('be.visible')
    }
    });

    it('Register a new user with valid data',() => {
    const registrationTimestamp = Date.now();
    const uniqueEmail = `test${registrationTimestamp}@example.com`;
    const uniquePassword = `Qa!${registrationTimestamp}`;
    cy.get('[data-test="first-name"]').type('John');
    cy.get('[data-test="last-name"]').type('Smith');
    cy.get('[data-test="dob"]').type('1997-05-15');
    cy.get('[data-test="country"]').select('PL');
    cy.get('[data-test="country"]').should('have.value','PL');
    cy.get('[data-test="postal_code"]').type('81-001');
    cy.get('[data-test="house_number"]').type('15');
    cy.get('[data-test="street"]').type('Test Street');
    cy.get('[data-test="city"]').type('Gdynia');
    cy.get('[data-test="state"]').type('Pomorskie');
    cy.get('[data-test="phone"]').type('500123456');
    cy.get('[data-test="email"]').type(uniqueEmail);
    cy.get('[data-test="password"]').type(uniquePassword);
    cy.get('[data-test="register-submit"]').click();
    cy.url().should('include', '/auth/login');
    cy.get('[data-test="login-submit"]').should('be.visible')
    });
    
    });
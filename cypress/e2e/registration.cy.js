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
})
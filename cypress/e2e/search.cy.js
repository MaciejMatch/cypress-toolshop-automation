describe('Product search', () => {
        beforeEach(() => {
        cy.visit('https://practicesoftwaretesting.com/');
    });
    it('Open Toolshop homepage', () => {
        cy.get('[data-test="search-submit"]').should('be.visible');
        cy.get('[data-test="search-query"]').should('be.visible');
    });
    it('Search for Hammer',() => {
        cy.get('[data-test="search-query"]').type('Hammer');
        cy.get('[data-test="search-submit"]').click();
        cy.get('[data-test="search-term"]').should('contain.text','Hammer');
        cy.get('[data-test="product-name"]').first().should('contain.text','Hammer');
    });
    it('Search for Pliers',() =>{
        cy.get('[data-test="search-query"]').type('Pliers');
        cy.get('[data-test="search-submit"]').click();
        cy.get('[data-test="search-term"]').should('contain.text','Pliers');
        cy.get('[data-test="product-name"]').first().should('contain.text','Pliers');
    });
    it('Search for non-existing product',() => {
        cy.get('[data-test="search-query"]').type('xyz123abc');
        cy.get('[data-test="search-submit"]').click();
        cy.get('[data-test="search-term"]').should('contain.text','xyz123abc');
        cy.get('[data-test="no-results"]').should('contain.text','There are no products found.');
        cy.get('[data-test="product-name"]').should('not.exist');
    });
    it('Reset product search',() => {
        cy.get('[data-test="search-query"]').type('Hammer');
        cy.get('[data-test="search-submit"]').click();
        cy.get('[data-test="search-term"]').should('contain.text','Hammer');
        cy.get('[data-test="search-reset"]').click();
        cy.get('[data-test="search-term"]').should('not.exist');
        cy.get('[data-test="product-name"]').first().should('be.visible')

    });
    it('Search for Screwdriver',() => {
        cy.get('[data-test="search-query"]').type('Screwdriver');
        cy.get('[data-test="search-submit"]').click();
        cy.get('[data-test="search-term"]').should('contain.text','Screwdriver');
        cy.get('[data-test="product-name"]').first().should('contain.text','Screwdriver');
    })
});





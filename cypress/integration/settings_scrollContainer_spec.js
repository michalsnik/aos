describe('setting: scrollContainer', function() {
  beforeEach(() => {
    cy.visit('/container.html');
    cy.viewport(800, 600);
  });

  it('Should animate elements inside the configured scroll container', function() {
    cy.initAOS({
      offset: 0,
      scrollContainer: '#scroll-wrapper'
    });

    cy.get('[data-id="1"]').should('not.have.class', 'aos-animate');
    cy.get('[data-id="2"]').should('not.have.class', 'aos-animate');

    cy.scrollTo('bottom');
    cy.get('[data-id="1"]').should('not.have.class', 'aos-animate');
    cy.scrollTo('top');

    cy.get('#scroll-wrapper').scrollTo(0, 110);
    cy.wait(120);
    cy.get('[data-id="1"]').should('have.class', 'aos-animate');
    cy.get('[data-id="2"]').should('not.have.class', 'aos-animate');

    cy.get('#scroll-wrapper').scrollTo(0, 500);
    cy.wait(120);
    cy.get('[data-id="2"]').should('have.class', 'aos-animate');
  });
});

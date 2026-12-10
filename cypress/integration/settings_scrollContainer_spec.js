describe('setting: scrollContainer', () => {
  beforeEach(() => cy.visit('/container.html'));

  it('uses container scroll and scopes elements to its descendants', () => {
    cy.initAOS({
      scrollContainer: '#scroll-root',
      offset: 0,
      throttleDelay: 0
    });
    cy.get('#item').should('not.have.class', 'aos-animate');
    cy.get('#other-root [data-aos]').should('not.have.class', 'aos-init');
    cy.scrollTo(0, 500);
    cy.get('#item').should('not.have.class', 'aos-animate');
    cy.get('#scroll-root').scrollTo(0, 101);
    cy.get('#item').should('have.class', 'aos-animate');
    cy.get('#scroll-root').scrollTo(0, 0);
    cy.get('#item').should('not.have.class', 'aos-animate');
  });

  it('accepts an element and calculates center placement and inline offset', () => {
    cy.window().then(win => {
      win.document
        .querySelector('#item')
        .setAttribute('data-aos-anchor-placement', 'top-center');
      win.document.querySelector('#item').setAttribute('data-aos-offset', '20');
      win.AOS.init({
        scrollContainer: win.document.querySelector('#scroll-root'),
        offset: 0,
        throttleDelay: 0
      });
    });
    cy.get('#scroll-root').scrollTo(0, 219);
    cy.get('#item').should('not.have.class', 'aos-animate');
    cy.get('#scroll-root').scrollTo(0, 221);
    cy.get('#item').should('have.class', 'aos-animate');
  });

  it('refreshes stable coordinates while scrolled and supports mirroring', () => {
    cy.initAOS({
      scrollContainer: '#scroll-root',
      offset: 0,
      mirror: true,
      throttleDelay: 0
    });
    cy.get('#scroll-root').scrollTo(0, 110);
    cy.get('#item').should('have.class', 'aos-animate');
    cy.window().then(win => win.AOS.refresh());
    cy.get('#item').should('have.class', 'aos-animate');
    cy.get('#scroll-root').scrollTo(0, 361);
    cy.get('#item').should('not.have.class', 'aos-animate');
    cy.get('#scroll-root').scrollTo(0, 110);
    cy.get('#item').should('have.class', 'aos-animate');
  });

  it('handles positioned containers and dynamic descendants', () => {
    cy.window().then(win => {
      win.document.querySelector('#scroll-root').style.position = 'relative';
      win.AOS.init({
        scrollContainer: '#scroll-root',
        offset: 0,
        throttleDelay: 0
      });
    });
    cy.get('#scroll-root').scrollTo(0, 101);
    cy.get('#item').should('have.class', 'aos-animate');
    cy.window().then(win => {
      const item = win.document.createElement('div');
      item.id = 'dynamic';
      item.setAttribute('data-aos', 'fade-up');
      win.document.querySelector('#scroll-root').appendChild(item);
      win.AOS.refreshHard();
    });
    cy.get('#dynamic').should('have.class', 'aos-init');
    cy.get('#other-root [data-aos]').should('not.have.class', 'aos-init');
  });

  it('falls back to window for an unmatched selector', () => {
    cy.initAOS({ scrollContainer: '#missing', offset: 0 });
    cy.get('#other-root [data-aos]').should('have.class', 'aos-init');
  });
});

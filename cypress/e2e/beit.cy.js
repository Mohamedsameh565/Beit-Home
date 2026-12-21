const BASE = 'http://127.0.0.1:5173'

describe('Beit-Home', () => {
  it('loads the home page with property cards', () => {
    cy.visit(BASE)
    cy.get('a[href*="/property/"]').should('have.length.greaterThan', 0)
  })

  it('opens a property details page when a card is clicked', () => {
    cy.visit(BASE)
    cy.get('a[href*="/property/"]').first().click()
    cy.url().should('include', '/property/')
    cy.get('h1, h2').should('exist')
  })

  it('loads the dashboard page directly', () => {
    cy.visit(BASE + '/dashboard')
    cy.get('body').should('be.visible')
  })
})
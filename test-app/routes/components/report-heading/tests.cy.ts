import { executeReportStubs } from 'cypress-tests/cypressUtils'

context('Search component', () => {
  const path = '/components/report-heading'

  before(() => {
    executeReportStubs()
  })

  it('should display the report heading component with working actions', () => {
    cy.visit(path)
    cy.findByRole('button', { name: /Refresh/ })
      .should('be.visible')
      .click()
    cy.url().should('have.string', '/refreshme')

    cy.visit(path)
    cy.window().then(win => {
      cy.stub(win.navigator.clipboard, 'writeText').as('clipboardWrite').resolves()
    })

    cy.findByRole('button', { name: /Copy report link/ })
      .should('be.visible')
      .click()

    cy.get('@clipboardWrite').should('have.been.calledOnceWithExactly', '/copyme')

    // One button per download format, both posting the same form.
    cy.findByRole('button', { name: /Download Excel/ }).should('be.visible')
    cy.findByRole('button', { name: /Download CSV/ })
      .should('be.visible')
      .click()
    cy.url().should('have.string', '/downloadme')

    cy.visit(path, {
      onBeforeLoad: win => {
        cy.stub(win, 'print')
      },
    })
    cy.findByRole('button', { name: /Print/ }).should('be.visible').click()
    cy.window().then(win => {
      expect(win.print).to.be.calledOnce
    })

    cy.visit(path)
    cy.findByRole('button', { name: /Add bookmark/ }).should('be.visible')
  })
})

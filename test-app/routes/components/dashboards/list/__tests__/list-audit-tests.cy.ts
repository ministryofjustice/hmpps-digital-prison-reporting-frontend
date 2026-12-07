import { toggleDashboardAudit } from 'test-app/routes/integrationTests/appStateUtils'
import { checkA11y, executeDashboardStubs, startReportRequest } from '../../../../../../cypress-tests/cypressUtils'

context('Dashboard audit - List', () => {
  const path = '/'
  let viewDashboarUrl: string

  describe('List audit', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionAuditList')
      cy.task('stubDashboardResult')

      toggleDashboardAudit()

      cy.visit(path)

      startReportRequest({
        name: 'List - Audit testing',
        description: 'Test Dashboard used for audit testing of List charts',
      })

      checkA11y()

      cy.findByRole('button', { name: /Request/ }).click()

      cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

      cy.url().then(url => {
        viewDashboarUrl = url
      })
    })

    after(() => {
      toggleDashboardAudit()
    })

    beforeEach(() => {
      cy.visit(viewDashboarUrl)
    })

    it('should show the dashboard audit master list', () => {
      cy.findByLabelText(/Dashboard audit.*/i).within(() => {
        cy.findByRole('region', { name: /Suggestions/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 1)
        })
      })
    })

    it('should show the dashboard audit next to the relevant chart', () => {
      cy.visit(viewDashboarUrl)

      cy.findByRole('region', { name: /Audit for chart "MetricOne values"/i }).within(() => {
        cy.findByRole('region', { name: /Suggestions/i }).within(() => {
          cy.findByRole('list')
            .findAllByRole('listitem')
            .should('have.length', 1)
            .within(() => {
              cy.findByRole('heading', { name: 'List contains a large number of columns' })
            })
        })
      })
    })
  })
})

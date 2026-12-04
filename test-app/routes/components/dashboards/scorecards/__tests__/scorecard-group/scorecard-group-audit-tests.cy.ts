import { toggleDashboardAudit } from 'test-app/routes/integrationTests/appStateUtils'
import { checkA11y, executeDashboardStubs, startReportRequest } from '../../../../../../../cypress-tests/cypressUtils'

context('Dashboard audit - Scorecard group', () => {
  const path = '/'
  let viewDashboarUrl: string

  describe('Scorecard group chart audit', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionAuditScorecardGroup')
      cy.task('stubDashboardResult')

      toggleDashboardAudit()

      cy.visit(path)

      startReportRequest({
        name: 'Scorecard group - Audit testing',
        description: 'Test Dashboard used for audit testing of Scorecard groups',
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
        cy.findByRole('region', { name: /Errors/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 2)
        })

        cy.findByRole('region', { name: /Warnings/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 1)
        })

        cy.findByRole('region', { name: /Info/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 1)
        })
      })
    })

    it('should show the dashboard audit next to the relevant chart', () => {
      cy.visit(viewDashboarUrl)

      cy.findByRole('region', { name: /Audit for chart "Scorecard group buckets"/i }).within(() => {
        cy.findByRole('region', { name: /Errors/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 2)
          cy.findByRole('list').within(() => {
            cy.findByRole('heading', { name: 'Overlapping buckets detected' })
            cy.findByRole('heading', { name: 'Invalid range in buckets' })
          })
        })

        cy.findByRole('region', { name: /Warnings/i }).within(() => {
          cy.findByRole('list').findAllByRole('listitem').should('have.length', 1)
          cy.findByRole('list').within(() => {
            cy.findByRole('heading', { name: 'Gaps detected in bucket definition' })
          })
        })

        cy.findByRole('region', { name: /Info/i }).within(() => {
          cy.findByRole('list')
            .findAllByRole('listitem')
            .should('have.length', 1)
            .within(() => {
              cy.findByRole('heading', { name: 'Accessible colours' })
            })
        })
      })
    })
  })
})

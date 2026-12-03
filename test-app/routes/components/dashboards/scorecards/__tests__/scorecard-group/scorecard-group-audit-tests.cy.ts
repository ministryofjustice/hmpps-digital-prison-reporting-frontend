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

    it('Should load the report...', () => {
      cy.findByRole('heading', { level: 1, name: /Scorecard group - Audit testing/ }).should('be.visible')
    })
  })
})

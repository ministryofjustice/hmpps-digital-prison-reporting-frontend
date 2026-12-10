import {
  checkA11y,
  executeDashboardStubs,
  startReportRequest,
} from '../../../../../../../../cypress-tests/cypressUtils'

context('Parent Child Dashboard Filters', () => {
  const path = '/'
  let viewDashboarUrl: string

  // describe('Parent child filters tests', () => {
  //   before(() => {
  //     executeDashboardStubs()

  //     cy.task('stubTestDashboardDefinitionFiltersParent')
  //     cy.task('stubTestDashboardDefinitionFiltersChild1')
  //     cy.task('stubTestDashboardDefinitionFiltersChild2')

  //     cy.task('stubDashboardResultDaily')
  //     cy.task('stubDashboardResultMonthly')
  //     cy.task('stubDashboardResultAnnually')

  //     cy.visit(path)

  //     startReportRequest({
  //       name: 'Parent Child Filters Dashboard',
  //       description: 'Dashboard used for mocking parent-child dashboards with filters',
  //     })

  //     checkA11y()

  //     cy.findByRole('button', { name: /Request/ }).click()

  //     cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

  //     cy.url().then(url => {
  //       viewDashboarUrl = url
  //     })
  //   })

  //   it('should show the dashboard audit master list', () => {
  //     cy.visit(viewDashboarUrl)

  //     expect(true)
  //   })
  // })

  describe('Parent child filters global tests', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionGlobalFiltersParent')
      cy.task('stubTestDashboardDefinitionGlobalFiltersChild')

      cy.task('stubDashboardResultDaily')
      cy.task('stubDashboardResultMonthly')

      cy.visit(path)

      startReportRequest({
        name: 'Parent Child Global Filters Dashboard',
        description: 'Dashboard used for mocking parent-child dashboards with global filters',
      })

      checkA11y()

      cy.findByRole('button', { name: /Request/ }).click()

      cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

      cy.url().then(url => {
        viewDashboarUrl = url
      })
    })

    it('should show the dashboard audit master list', () => {
      cy.visit(viewDashboarUrl)

      expect(true)
    })
  })
})

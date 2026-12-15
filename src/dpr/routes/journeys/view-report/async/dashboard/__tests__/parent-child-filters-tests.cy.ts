import {
  checkA11y,
  checkSelectedFilterValues,
  executeDashboardStubs,
  showFilters,
  startReportRequest,
} from '../../../../../../../../cypress-tests/cypressUtils'

context('Parent Child Dashboard Filters', () => {
  const path = '/'
  let viewDashboarUrl: string

  describe('Parent child filters tests', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionFiltersParent')
      cy.task('stubTestDashboardDefinitionFiltersChild1')
      cy.task('stubTestDashboardDefinitionFiltersChild2')

      cy.task('stubDashboardResultDaily')
      cy.task('stubDashboardResultMonthly')
      cy.task('stubDashboardResultAnnually')

      cy.visit(path)

      startReportRequest({
        name: 'Parent Child Filters Dashboard',
        description: 'Dashboard used for mocking parent-child dashboards with filters',
      })

      checkA11y()
    })

    it('should render pre-request filters the parent and each child', () => {
      cy.findByRole('combobox', { name: 'Establishment id' }).should('exist').should('have.value', 'ABC')
      cy.findByRole('combobox', { name: 'Est id child 1' }).should('exist').should('have.value', 'DEF')
      cy.findByRole('combobox', { name: 'Est id child 2' }).should('exist').should('have.value', 'GHI')

      cy.findByRole('group', { name: 'Date' }).within(() => {
        cy.findByLabelText('From').should('have.value', '01/02/2003')
        cy.findByLabelText('To').should('have.value', '04/05/2006')
      })

      cy.findByRole('group', { name: 'Daterange child 1' }).within(() => {
        cy.findByLabelText('From').should('have.value', '02/03/2004')
        cy.findByLabelText('To').should('have.value', '03/04/2005')
      })

      cy.findByRole('group', { name: 'Daterange child 2' }).within(() => {
        cy.findByLabelText('From').should('have.value', '20/04/2004')
        cy.findByLabelText('To').should('have.value', '21/05/2005')
      })

      cy.findByLabelText(/Selected filters.*/i).within(() => {
        cy.findAllByRole('button').should('have.length', 6)
      })

      cy.findByRole('button', { name: /Request/ }).click()

      cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

      cy.url().then(url => {
        viewDashboarUrl = url
      })
    })

    it('should show filters for each child', () => {
      cy.visit(viewDashboarUrl)

      // check the default filters
      checkSelectedFilterValues({
        length: 6,
        buttonValues: [
          { key: 'Establishment ID', value: 'ABC' },
          { key: 'Date', value: '01/02/2003 - 04/05/2006' },
          { key: 'Est ID child 1', value: 'DEF' },
          { key: 'Daterange child 1', value: '02/03/2004 - 03/04/2005' },
          { key: 'Est ID child 2', value: 'GHI' },
          { key: 'Daterange child 2', value: '20/04/2004 - 21/05/2005' },
        ],
      })

      showFilters()
      cy.findByRole('combobox', { name: 'Establishment id' }).should('exist').should('have.value', 'ABC')
      cy.findByRole('combobox', { name: 'Est id child 1' }).should('exist').should('have.value', 'DEF')
      cy.findByRole('combobox', { name: 'Est id child 2' }).should('exist').should('have.value', 'GHI')

      cy.findByRole('group', { name: 'Date' }).within(() => {
        cy.findByLabelText('From').should('have.value', '01/02/2003')
        cy.findByLabelText('To').should('have.value', '04/05/2006')
      })

      cy.findByRole('group', { name: 'Daterange child 1' }).within(() => {
        cy.findByLabelText('From').should('have.value', '02/03/2004')
        cy.findByLabelText('To').should('have.value', '03/04/2005')
      })

      cy.findByRole('group', { name: 'Daterange child 2' }).within(() => {
        cy.findByLabelText('From').should('have.value', '20/04/2004')
        cy.findByLabelText('To').should('have.value', '21/05/2005')
      })

      expect(true)
    })
  })

  describe('Parent child filters global tests', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionGlobalFiltersParent')
      cy.task('stubTestDashboardDefinitionGlobalFiltersChild1')
      cy.task('stubTestDashboardDefinitionGlobalFiltersChild2')
      cy.task('stubTestDashboardDefinitionGlobalFiltersChild3')

      cy.task('stubDashboardResultDaily')
      cy.task('stubDashboardResultMonthly')

      cy.visit(path)

      startReportRequest({
        name: 'Parent Child Global Filters Dashboard',
        description: 'Dashboard used for mocking parent-child dashboards with global filters',
      })

      checkA11y()
    })

    it('should show the global pre-filters', () => {
      // Merged est ID filter (parent & child 1)
      cy.findByRole('combobox', { name: 'Establishment id' }).should('exist').should('have.value', 'ABC')
      cy.findByRole('combobox', { name: 'Est id autocomplete' }).should('exist').should('have.value', 'ABC')

      // Merged date filter (parent, child 2 && child 3)
      cy.findByRole('group', { name: 'Date' }).within(() => {
        cy.findByLabelText('From').should('have.value', '01/02/2004')
        cy.findByLabelText('To').should('have.value', '04/05/2006')

        // Coming from child 2 & 3 definition - undefined in parent,
        // set in child 2 & 3
        // range taken from intersection
        cy.findByRole('link', { name: /Set value to minimum date/ }).should('exist')
        cy.findByRole('link', { name: /Set value to maximum date/ }).should('exist')
      })

      // Child 1 only
      cy.findByRole('group', { name: 'Daterange child 1' }).within(() => {
        cy.findByLabelText('From').should('have.value', '20/04/2004')
        cy.findByLabelText('To').should('have.value', '21/05/2005')
      })

      // Child 2 only
      cy.findByRole('combobox', { name: 'Est autocomplete child 2' }).should('exist').should('have.value', 'ABC')

      cy.findByLabelText(/Selected filters.*/i).within(() => {
        cy.findAllByRole('button').should('have.length', 11)
      })

      cy.findByRole('button', { name: /Request/ }).click()

      cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

      cy.url().then(url => {
        viewDashboarUrl = url
      })
    })

    it('should show the global interactive filters', () => {
      cy.visit(viewDashboarUrl)

      // check the default filters
      checkSelectedFilterValues({
        length: 11,
        buttonValues: [
          { key: 'Establishment ID', value: 'ABC' },
          { key: 'Est ID Autocomplete', value: 'ABC' },
          { key: 'Est ID Multiselect', value: 'ABC' },
          { key: 'Est ID Radio', value: 'ABC' },
          { key: 'Est ID AutoMulti', value: 'ABC' },
          { key: 'Date', value: '01/02/2004 - 04/05/2006' },
          { key: 'Daterange child 1', value: '20/04/2004 - 21/05/2005' },
          { key: 'Est Autocomplete Child 2', value: 'ABC' },
          { key: 'Est multiselect Child 2', value: 'ABC' },
          { key: 'Est radio Child 2', value: 'ABC' },
          { key: 'Est automulti Child 2', value: 'ABC' },
        ],
      })

      showFilters()

      cy.findByRole('combobox', { name: 'Establishment id' }).should('exist').should('have.value', 'ABC')
      cy.findByRole('group', { name: 'Date' }).within(() => {
        cy.findByLabelText('From').should('have.value', '01/02/2004')
        cy.findByLabelText('To').should('have.value', '04/05/2006')
      })

      cy.findByRole('group', { name: 'Daterange child 1' }).within(() => {
        cy.findByLabelText('From').should('have.value', '20/04/2004')
        cy.findByLabelText('To').should('have.value', '21/05/2005')
      })
    })
  })

  describe('Parent child pre filters global tests config error', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionGlobalPreFiltersFailParent')
      cy.task('stubTestDashboardDefinitionGlobalPreFiltersChild')

      cy.task('stubDashboardResultDaily')
      cy.task('stubDashboardResultMonthly')

      cy.visit(path)

      startReportRequest({
        name: 'Parent Child Global Pre Filters Dashboard Config error',
        description: 'Dashboard used for mocking parent-child dashboards with global filters',
      })
    })

    it('should show configuration error when merge fails', () => {
      const errors = [
        "Filter 'establishment_id': static options do not match",
        "Filter 'establishment_id': default values do not match",
        "Filter 'date': default values do not match at getParentChildFilters",
      ]
      cy.findByRole('heading', { name: /Your report has failed to generate/ }).should('be.visible')
      cy.findByRole('group').contains('Show full error').should('be.visible')

      errors.forEach(error => {
        cy.findByText(new RegExp(error)).should('be.visible')
      })
    })
  })

  describe('Parent child interactive filters global tests config error', () => {
    before(() => {
      executeDashboardStubs()

      cy.task('stubTestDashboardDefinitionGlobalIntFiltersFailParent')
      cy.task('stubTestDashboardDefinitionGlobalIntFiltersChild')

      cy.task('stubDashboardResultDaily')
      cy.task('stubDashboardResultMonthly')

      cy.visit(path)

      startReportRequest({
        name: 'Parent Child Global Int Filters Dashboard Config error',
        description: 'Dashboard used for mocking parent-child dashboards with global filters',
      })
    })

    it('should show configuration error when merge fails', () => {
      const errors = [
        "Filter 'establishment_id_interactive': static options do not match",
        "Filter 'establishment_id_interactive': default values do not match",
        "Filter 'dateInteractive': default values do not match at getParentChildFilters",
      ]
      cy.findByRole('heading', { name: /Your report has failed to generate/ }).should('be.visible')
      cy.findByRole('group').contains('Show full error').should('be.visible')

      errors.forEach(error => {
        cy.findByText(new RegExp(error)).should('be.visible')
      })
    })
  })
})

import { executeDashboardStubs, executeReportStubs } from 'cypress-tests/cypressUtils'
import { setRedisState, setReportToExpired } from 'test-app/routes/integrationTests/appStateUtils'

context('Internal linking feature', () => {
  const path = '/features/internal-linking'

  context('Reports', () => {
    const getInteractiveReport = ({ linkName, reportName }: { linkName: string; reportName: string }) => {
      cy.findByRole('link', { name: linkName }).click()
      cy.findByRole('heading', { level: 1, name: reportName }).should('be.visible')
      cy.findByRole('button', { name: 'Field 1' }).as('field1Sort')
      cy.findByRole('button', { name: 'Field 2' }).as('field2Sort')
    }

    const isDefaultInteractiveFilters = () => {
      cy.findByLabelText(/Selected filters.*/i).within(() => {
        cy.findAllByRole('button')
          .should('have.length', 4)
          .each((filter, index) => {
            switch (index) {
              case 0:
                cy.wrap(filter).contains('Field 1')
                cy.wrap(filter).contains('Value 1.2')
                break
              case 1:
                cy.wrap(filter).contains('Field 3')
                cy.wrap(filter).contains('01/02/2003 - 04/05/2006')
                break
              case 2:
                cy.wrap(filter).contains('Field 7')
                cy.wrap(filter).contains('01/02/2005')
                break
              case 3:
                cy.wrap(filter).contains('Field 8')
                cy.wrap(filter).contains('Value 8.2, Value 8.3')
                break
              default:
                break
            }
          })
      })
    }

    const isDefaultSort = () => {
      cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-ascending')
      cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-none')
    }

    const isDefaultColumns = () => {
      cy.findAllByRole('group')
        .contains(/Show columns/)
        .click()
      cy.findByRole('checkbox', { name: 'Field 1' }).should('be.checked')
      cy.findByRole('checkbox', { name: 'Field 2' }).should('be.checked').should('be.disabled')
      cy.findByRole('checkbox', { name: 'Field 3' }).should('be.checked')
      cy.findByRole('checkbox', { name: 'Field 4' }).should('not.be.checked')
      cy.findByRole('checkbox', { name: 'Field 5' }).should('not.be.checked')
      cy.findByRole('checkbox', { name: 'Field 6' }).should('be.checked').should('be.disabled')
      cy.findByRole('checkbox', { name: 'Field 7' }).should('be.checked')
      cy.findByRole('checkbox', { name: 'Field 8' }).should('not.be.checked')
    }

    const isDefaultPagination = () => {
      cy.findAllByRole('paragraph')
        .contains(/Showing 1 to 20 of 100 results/)
        .should('exist')
    }

    before(() => {
      executeReportStubs()
      cy.task('stubDefinitionRequestExamplesSuccess')
      cy.task('stubDefinitionFeatureTestingInteractive')
      cy.task('stubDefinitionMockReportVariant35') // async interactive
      cy.task('stubRequestSuccessResult20')
      cy.task('stubRequestSuccessResult10')

      setRedisState({
        bookmarks: [],
        recentlyViewedReports: [],
        requestedReports: [],
        subscriptions: [],
      })
    })

    beforeEach(() => {
      cy.visit(path)
    })

    describe('internal linking process', () => {
      it('should request and show the report with default values', () => {
        cy.findByRole('link', { name: 'No filters applied' }).click()

        cy.findByRole('heading', { level: 1, name: 'Report request status' }).should('be.visible')

        cy.findByRole('heading', { level: 1, name: 'Successful Report Successful Report' }).should('be.visible')
      })

      it('should not request and go straight to the report', () => {
        cy.findByRole('link', { name: 'No filters applied' }).click()

        cy.findByRole('heading', { level: 1, name: 'Report request status' }).should('not.exist')

        cy.findByRole('heading', { level: 1, name: 'Successful Report Successful Report' }).should('be.visible')
      })

      it('should request the report if it has expired', () => {
        setReportToExpired({ internalRequestId: 'uniqueInternalRequestId1' })

        cy.findByRole('link', { name: 'No filters applied' }).click()

        cy.findByRole('heading', { level: 1, name: 'Report request status' }).should('not.exist')

        cy.findByRole('heading', { level: 1, name: 'Successful Report Successful Report' }).should('be.visible')
      })
    })

    describe('pre-request filters', () => {
      it('linking to a report with filters applied', () => {
        cy.findByRole('link', { name: 'Pre-request filters applied' }).click()

        cy.findByRole('heading', { level: 1, name: 'Successful Report Successful Report' }).should('be.visible')

        cy.findAllByRole('group').contains('Report details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('listitem').each((item, i) => {
          switch (i) {
            case 0:
              cy.wrap(item).contains('Field 1: Value 1.1')
              break
            case 1:
              cy.wrap(item).contains('Field 3: 01/02/2004 - 04/05/2005')
              break
            case 2:
              cy.wrap(item).contains('Field 7: 02/02/2005')
              break
            case 3:
              cy.wrap(item).contains('Field 8: Value 8.1, Value 8.4')
              break
            case 4:
              cy.wrap(item).contains('Sort column: Field 2')
              break
            case 5:
              cy.wrap(item).contains('Sort direction: Descending')
              break
            default:
              break
          }
        })
      })
    })

    describe('interactive filters', () => {
      it('linking to a report with no filters applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters no params',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultInteractiveFilters()
        isDefaultColumns()
        isDefaultSort()
        isDefaultPagination()
      })

      it('linking to a report with filters applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultColumns()
        isDefaultSort()
        isDefaultPagination()

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })
      })

      it('linking to a report with sort applied', () => {
        getInteractiveReport({
          linkName: 'Interactive sort applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultInteractiveFilters()
        isDefaultColumns()
        isDefaultPagination()

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-none')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-descending')
      })

      it('linking to a report with pagination applied', () => {
        getInteractiveReport({
          linkName: 'Interactive pagination applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultInteractiveFilters()
        isDefaultColumns()
        isDefaultSort()

        // pagination
        cy.findAllByRole('paragraph')
          .contains(/Showing 11 to 20 of 100 results/)
          .should('exist')
      })

      it('linking to a report with columns applied', () => {
        getInteractiveReport({
          linkName: 'Interactive columns applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultInteractiveFilters()
        isDefaultSort()
        isDefaultPagination()

        // columns
        cy.findAllByRole('group')
          .contains(/Show columns/)
          .click()

        cy.findByRole('checkbox', { name: 'Field 1' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 2' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 3' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 4' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 5' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 6' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 7' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 8' }).should('not.be.checked')
      })

      it('linking to a report with filters & columns applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters and columns applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultSort()
        isDefaultPagination()

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })

        // columns
        cy.findAllByRole('group')
          .contains(/Show columns/)
          .click()

        cy.findByRole('checkbox', { name: 'Field 1' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 2' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 3' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 4' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 5' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 6' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 7' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 8' }).should('not.be.checked')
      })

      it('linking to a report with filters & sort applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters and sort applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultColumns()
        isDefaultPagination()

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-none')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-descending')

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })
      })

      it('linking to a report with filters & pagination applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters and pagination applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultColumns()
        isDefaultSort()

        // pagination
        cy.findAllByRole('paragraph')
          .contains(/Showing 11 to 20 of 100 results/)
          .should('exist')

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })
      })

      it('linking to a report with filters, columns & sort applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters, columns & sort applied',
          reportName: 'Interactive Report Interactive Report',
        })

        isDefaultPagination()

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })

        // columns
        cy.findAllByRole('group')
          .contains(/Show columns/)
          .click()

        cy.findByRole('checkbox', { name: 'Field 1' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 2' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 3' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 4' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 5' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 6' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 7' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 8' }).should('not.be.checked')

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-none')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-descending')
      })

      it('linking to a report with filters, columns, sort & pagination applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters, columns, sort, pagination applied',
          reportName: 'Interactive Report Interactive Report',
        })

        // filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 5)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 1')
                  cy.wrap(filter).contains('Value 1.1')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 2')
                  cy.wrap(filter).contains('Value 2.2')
                  break
                case 2:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 3:
                  cy.wrap(filter).contains('Field 7')
                  cy.wrap(filter).contains('02/02/2004')
                  break
                case 4:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.4')
                  break
                default:
                  break
              }
            })
        })

        // columns
        cy.findAllByRole('group')
          .contains(/Show columns/)
          .click()

        cy.findByRole('checkbox', { name: 'Field 1' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 2' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 3' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 4' }).should('be.checked')
        cy.findByRole('checkbox', { name: 'Field 5' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 6' }).should('be.checked').should('be.disabled')
        cy.findByRole('checkbox', { name: 'Field 7' }).should('not.be.checked')
        cy.findByRole('checkbox', { name: 'Field 8' }).should('not.be.checked')

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-none')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-descending')

        // pagination
        cy.findAllByRole('paragraph')
          .contains(/Showing 11 to 20 of 100 results/)
          .should('exist')
      })
    })

    describe('pre and interactive filters', () => {
      it('linking to a report with no filters applied', () => {
        getInteractiveReport({
          linkName: 'No Interactive filters or pre-filters applied',
          reportName: 'Interactive Report with async filters Interactive Report with async filters',
        })

        // check pre-request
        cy.findAllByRole('group').contains('Report details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('listitem').each((item, i) => {
          switch (i) {
            case 0:
              cy.wrap(item).contains('Field 1: Value 1.2')
              break
            case 1:
              cy.wrap(item).contains('Field 7: 01/02/2005')
              break
            case 2:
              cy.wrap(item).contains('Sort column: Field 1')
              break
            case 3:
              cy.wrap(item).contains('Sort direction: Ascending')
              break
            default:
              break
          }
        })

        // Interactive filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 2)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2003 - 04/05/2006')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.2, Value 8.3')
                  break
                default:
                  break
              }
            })
        })

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-ascending')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-none')

        // pagination
        cy.findAllByRole('paragraph')
          .contains(/Showing 1 to 20 of 100 results/)
          .should('exist')
      })

      it('linking to a report with pre & interactive filters applied', () => {
        getInteractiveReport({
          linkName: 'Interactive filters and pre-filters applied',
          reportName: 'Interactive Report with async filters Interactive Report with async filters',
        })

        // check pre-request
        cy.findAllByRole('group').contains('Report details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('listitem').each((item, i) => {
          switch (i) {
            case 0:
              cy.wrap(item).contains('Field 1: Value 1.3')
              break
            case 1:
              cy.wrap(item).contains('Field 2: Value 2.3')
              break
            case 2:
              cy.wrap(item).contains('Field 7: 01/05/2004')
              break
            case 3:
              cy.wrap(item).contains('Sort column: Field 2')
              break
            case 4:
              cy.wrap(item).contains('Sort direction: Descending')
              break
            default:
              break
          }
        })

        // Interactive filters
        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 2)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Field 3')
                  cy.wrap(filter).contains('01/02/2004 - 04/05/2005')
                  break
                case 1:
                  cy.wrap(filter).contains('Field 8')
                  cy.wrap(filter).contains('Value 8.1, Value 8.2, Value 8.3')
                  break
                default:
                  break
              }
            })
        })

        // sort
        cy.get('@field1Sort').should('have.class', 'data-table-header-button-sort-none')
        cy.get('@field2Sort').should('have.class', 'data-table-header-button-sort-descending')

        // pagination
        cy.findAllByRole('paragraph')
          .contains(/Showing 11 to 20 of 100 results/)
          .should('exist')
      })
    })
  })

  context('Dashboards', () => {
    before(() => {
      executeDashboardStubs()
      cy.task('stubTestDashboardDefinition')
      cy.task('stubDashboardResult')

      setRedisState({
        bookmarks: [],
        recentlyViewedReports: [],
        requestedReports: [],
        subscriptions: [],
      })
    })

    beforeEach(() => {
      cy.visit(path)
    })

    describe('internal linking process', () => {
      it('should request and show the dashboard with default values', () => {
        cy.findByRole('link', { name: 'Dashboard with defaults' }).click()

        cy.findByRole('heading', { level: 1, name: 'Dashboard request status' }).should('be.visible')

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')

        cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

        cy.findAllByRole('group')
          .contains('Dashboard details')
          .parent()
          .parent()
          .within(() => {
            cy.findAllByRole('listitem').each((item, i) => {
              switch (i) {
                case 0:
                  cy.wrap(item).contains('Establishment id: ABC')
                  break
              }
            })
          })

        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 1)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Date')
                  cy.wrap(filter).contains('last three months / monthly')
                  break
                default:
                  break
              }
            })
        })
      })

      it('should not request and go straight to the dashboard', () => {
        cy.findByRole('link', { name: 'Dashboard with defaults' }).click()

        cy.findByRole('heading', { level: 1, name: 'Dashboard request status' }).should('not.exist')

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')
      })

      it('should request the dashboard if it has expired', () => {
        setReportToExpired({ internalRequestId: 'uniqueInternalRequestId1' })

        cy.findByRole('link', { name: 'Dashboard with defaults' }).click()

        cy.findByRole('heading', { level: 1, name: 'Dashboard request status' }).should('not.exist')

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')
      })
    })

    describe('pre-request filters', () => {
      it('linking to a dashboard with filters applied', () => {
        cy.findByRole('link', { name: 'Dashboard with pre-filters' }).click()

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')

        cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('group')
          .contains('Dashboard details')
          .parent()
          .parent()
          .within(() => {
            cy.findAllByRole('listitem').each((item, i) => {
              switch (i) {
                case 0:
                  cy.wrap(item).contains('Establishment id: DEF')
                  break
              }
            })
          })

        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 1)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Date')
                  cy.wrap(filter).contains('last three months / monthly')
                  break
                default:
                  break
              }
            })
        })
      })
    })

    describe('interactive filters', () => {
      it('linking to a dashboard with filters applied', () => {
        cy.findByRole('link', { name: 'Dashboard with interactive filters' }).click()

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')

        cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('group')
          .contains('Dashboard details')
          .parent()
          .parent()
          .within(() => {
            cy.findAllByRole('listitem').each((item, i) => {
              switch (i) {
                case 0:
                  cy.wrap(item).contains('Establishment id: ABC')
                  break
              }
            })
          })

        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 1)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Date')
                  cy.wrap(filter).contains('01/02/2025 - 01/01/2026 / daily')
                  break
                default:
                  break
              }
            })
        })
      })
    })

    describe('pre and interactive filters', () => {
      it('linking to a dashboard with filters applied', () => {
        cy.findByRole('link', { name: 'Dashboard with pre and interactive filters' }).click()

        cy.findByRole('heading', { level: 1, name: 'Feature testing Test Dashboard' }).should('be.visible')

        cy.findAllByRole('group').contains('Dashboard details').should('be.visible').click()

        cy.findAllByRole('cell', { name: 'Applied Filters:' }).should('exist')

        cy.findAllByRole('group')
          .contains('Dashboard details')
          .parent()
          .parent()
          .within(() => {
            cy.findAllByRole('listitem').each((item, i) => {
              switch (i) {
                case 0:
                  cy.wrap(item).contains('Establishment id: DEF')
                  break
              }
            })
          })

        cy.findByLabelText(/Selected filters.*/i).within(() => {
          cy.findAllByRole('button')
            .should('have.length', 1)
            .each((filter, index) => {
              switch (index) {
                case 0:
                  cy.wrap(filter).contains('Date')
                  cy.wrap(filter).contains('01/02/2025 - 01/01/2026 / daily')
                  break
                default:
                  break
              }
            })
        })
      })
    })
  })
})

import { executeReportStubs } from '../../../../../../../cypress-tests/cypressUtils'

describe('Request a report - sorting', () => {
  const path = '/embedded/platform/dpr/request-report/report/request-examples/request-example-success/filters'

  before(() => {
    executeReportStubs()
    cy.task('stubDefinitionRequestExamplesSuccess')
    cy.task('stubRequestSuccessResult20')
  })

  context('sorting defaults', () => {
    it('should pre-populate sorting options from the definition defaults', () => {
      cy.visit(path)

      // Check default query params
      cy.location().should(location => {
        const params = new URLSearchParams(location.search)

        expect(params.get('sortColumn')).to.equal('field1')
        expect(params.get('sortedAsc')).to.equal('true')
      })

      // Check default selected radio buttons
      cy.findByRole('radio', { name: 'Field 1' }).should('be.checked')
      cy.findByRole('radio', { name: 'Ascending' }).should('be.checked')
    })

    it('should pre-populate sorting options from query params, overriding definition defaults', () => {
      cy.visit(`${path}?sortColumn=field2&sortedAsc=false`)

      // Check query params
      cy.location().should(location => {
        const params = new URLSearchParams(location.search)

        expect(params.get('sortColumn')).to.equal('field2')
        expect(params.get('sortedAsc')).to.equal('false')
      })

      // Check selected radio buttons
      cy.findByRole('radio', { name: 'Field 2' }).should('be.checked')
      cy.findByRole('radio', { name: 'Descending' }).should('be.checked')
    })
  })

  context('Selecting a sort option', () => {
    it('should update the query params when selecting sort options', () => {
      cy.visit(path)

      // Check default query params
      cy.location().should(location => {
        const params = new URLSearchParams(location.search)

        expect(params.get('sortColumn')).to.equal('field1')
        expect(params.get('sortedAsc')).to.equal('true')
      })

      // Check default selected radio buttons
      cy.findByRole('radio', { name: 'Field 1' }).should('be.checked')
      cy.findByRole('radio', { name: 'Ascending' }).should('be.checked')

      // Select sort options
      cy.findByRole('radio', { name: 'Field 2' }).check()
      cy.findByRole('radio', { name: 'Descending' }).check()

      // Check updated query params
      cy.location().should(location => {
        const params = new URLSearchParams(location.search)

        expect(params.get('sortColumn')).to.equal('field2')
        expect(params.get('sortedAsc')).to.equal('false')
      })
    })
  })
})

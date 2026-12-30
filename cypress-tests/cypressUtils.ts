import { logAccessibilityViolations } from './axeCoreUtils'

export const checkA11y = () => {
  cy.document().its('readyState').should('eq', 'complete')
  cy.get('body').should('be.visible')
  cy.injectAxe()
  cy.checkA11y(
    undefined,
    {
      retries: 2,
    },
    logAccessibilityViolations,
  )
}

export const checkSelectedFilterValues = ({
  length,
  buttonValues,
}: {
  length: number
  buttonValues: { key: string; value: string | RegExp }[]
}) => {
  cy.findByLabelText(/Selected filters.*/i).within(() => {
    cy.findAllByRole('button')
      .should('have.length', length)
      .each((filter, index) => {
        if (buttonValues[index]) {
          const { key, value } = buttonValues[index]
          cy.wrap(filter).contains(key).should('be.visible')
          cy.wrap(filter).contains(value).should('be.visible')
        }
      })
  })
}

export const startReportRequest = ({ name, description }: { name: string; description: string }) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      const text = element.textContent?.trim() ?? ''

      return text.includes(name) && text.includes(description)
    })
    .should('have.length.at.least', 1)
    .first()
    .within(() => {
      cy.findByRole('link', {
        name: /Request (dashboard|report)/i,
      }).click()
    })
}

export const startReportLoad = ({ name, description }: { name: string; description: string }) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      const text = element.textContent?.trim() ?? ''

      return text.includes(name) && text.includes(description)
    })
    .should('have.length.at.least', 1)
    .first()
    .within(() => {
      cy.findByRole('link', {
        name: /Load (dashboard|report)/i,
      }).click()
    })
}

export const requestReportByNameAndDescription = ({ name, description }: { name: string; description: string }) => {
  startReportRequest({ name, description })
  checkA11y()
  cy.findByRole('button', { name: /Request/ }).click()
}

export const requestReport = async ({
  name,
  description,
  path,
}: {
  name: string
  description: string
  path: string
}) => {
  cy.visit(path)
  checkA11y()
  requestReportByNameAndDescription({ name, description })
  const regexName = new RegExp(`${name}`)
  cy.findByRole('heading', { level: 1, name: regexName }).should('be.visible')
}

export const enableDownload = () => {
  cy.findByLabelText(/Enable download/).click()
  cy.findByRole('link', { name: 'Fill out a form' }).click()
  cy.findByRole('textbox', { name: 'What is your Job title?' }).type('Software engineer')
  cy.findByRole('textbox', { name: 'Can you provide more detail' }).type('I like this report')
  cy.findByRole('button', { name: 'Submit request' }).click()
  cy.findByRole('link', { name: /Return to report to download/ }).click()
}

export const executeReportStubs = (resetRedis: boolean = true) => {
  stubBaseTasks(resetRedis)
  stubDefinitionsTasks()
  cy.task('stubReportsFinishedStatus')
  cy.task('stubViewAsyncReportingResults')
  cy.task('stubViewAsyncReportingResultsBadData')
  cy.task('stubRequestSuccessReportTablesCount')
  cy.task('stubAsyncRequestSuccessReportTablesCount')
}

export const executeDashboardStubs = () => {
  stubBaseTasks()
  stubDefinitionsTasks()
  cy.task('stubMockDashboardStatusFinished')
  cy.task('stubViewAsyncResults')
}

export const stubDefinitionsTasks = () => {
  cy.log('STUB DEFINITIONS')
    .then(() => cy.task('stubFeatureFlags'))
    .then(() => cy.task('stubDefinitions'))
    .then(() => cy.task('stubSingleSummaries'))
    .then(() => cy.task('stubGetProductCollections'))
    .then(() => cy.task('stubGenericDefinitionRequest'))
    .then(() => stubBookmarks())
}

export const stubBaseTasks = (resetRedis: boolean = true) => {
  cy.task('resetStubs')
  if (resetRedis) {
    cy.task('resetRedis')
  }
  cy.task('stubFeatureFlags')
  cy.task('stubGetSubscriptionsEndpoint')
}

export const stubBookmarks = () => {
  cy.log('STUB BOOKMARKS')
    .then(() => cy.task('stubDefinitionUnprintable'))
    .then(() => cy.task('stubDefinitionEmptyReport'))
}

// ---------------------------------
// My Report test helpers
// ---------------------------------

export const getMyReportRow = ({ name }: { name: string | RegExp }) => {
  return cy
    .findByRole('heading', {
      name,
      level: 5,
    })
    .closest('.dpr-my-reports__cell--title')
    .nextUntil('.dpr-my-reports__cell--title')
    .then($cells => {
      const $row = $cells.addBack()
      return cy.wrap($row)
    })
}

export const getMyReportRowCell = ({ name, cell }: { name: string | RegExp; cell: string }) => {
  return getMyReportRow({ name }).then($cells => {
    const $cell = $cells.filter(`.dpr-my-reports__cell--${cell}`)
    expect($cell.length, 'exactly one actions cell per report row').to.eq(1)
    return cy.wrap($cell)
  })
}

export const expectMyReportRowCountInTab = ({ tabName, count }: { tabName: string | RegExp; count: number }) => {
  cy.findByLabelText(tabName).within(() => {
    cy.findAllByRole('heading', { level: 4, name: 'Product' }).should('have.length', count)
  })
}

// CATALOGUE HELPERS

export const findCatalogueRowAndInitAction = (reportName: string, actionName: string, actionRole = 'link') => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(reportName))
    })
    .first()
    .within(() => {
      cy.findByRole(actionRole, { name: new RegExp(actionName, 'i') }).click()
    })
}

export const findCatalogueRowAndConfirmActionExists = (reportName: string, actionName: string, actionRole = 'link') => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(reportName))
    })
    .first()
    .within(() => {
      cy.findByRole(actionRole, { name: new RegExp(actionName, 'i') }).should('exist')
    })
}

export const getProductRow = (productName: string) =>
  cy
    .findByRole('heading', {
      level: 3,
      name: productName,
    })
    .closest('[id^="dpr-report-catalogue__product-"]')

export const productShouldNotExist = (productName: string) =>
  cy
    .findByRole('heading', {
      level: 3,
      name: productName,
    })
    .should('not.exist')

export const validateProductCount = (expectedCount: number) =>
  cy
    .findByLabelText(/Reports Catalogue.*/i)
    .find('.dpr-report-catalogue__product-rows')
    .findAllByRole('heading', { level: 3 })
    .should('have.length', expectedCount)

export const validateCatalogueTotals = (totalReports: number) => {
  const type = totalReports === 1 ? 'report' : 'reports'

  cy.get('.dpr-reports-catalogue__totals p')
    .invoke('text')
    .then(text => {
      expect(text.replace(/\s+/g, ' ').trim()).to.contain(`Showing ${totalReports} ${type} from`)
    })
}

// BOOKMARK HELPERS

export const addBookmark = (name: string) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(name))
    })
    .first()
    .within(() => {
      cy.findByRole('button', { name: /Add bookmark/i }).click()
    })
}

export const addBookmarkExists = (name: string) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(name))
    })
    .first()
    .within(() => {
      cy.findByRole('button', { name: /Add bookmark/i }).should('exist')
    })
}

export const addBookmarkNotExist = (name: string) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(name))
    })
    .first()
    .within(() => {
      cy.findByRole('button', { name: /Add bookmark/i }).should('not.exist')
    })
}

export const removeBookmarkExists = (name: string) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(name))
    })
    .first()
    .within(() => {
      cy.findByRole('button', { name: /Remove bookmark/i }).should('exist')
    })
}

export const removeBookmark = (name: string) => {
  cy.findByLabelText(/Reports Catalogue.*/i)
    .findAllByRole('listitem')
    .filter((_, element) => {
      return Boolean(element.textContent?.includes(name))
    })
    .first()
    .within(() => {
      cy.findByRole('button', { name: /Remove bookmark/i }).click()
    })
}

export const selectAutocompleteOption = ({
  name,
  searchText,
  optionText,
}: {
  name: string
  searchText: string
  optionText: string
}): void => {
  cy.findByRole('combobox', { name }).should('be.visible')
  cy.findByRole('combobox', { name }).clear()
  cy.findByRole('combobox', { name }).type(searchText)
  cy.findByRole('option', {
    name: optionText,
  })
    .should('be.visible')
    .click()

  cy.findByRole('combobox', {
    name,
  }).should('have.value', optionText)
}

export const selectAutocompleteOptionUsingKeyboard = ({
  name,
  searchText,
  optionText,
}: {
  name: string
  searchText: string
  optionText: string
}): void => {
  cy.findByRole('combobox', { name }).should('be.visible')
  cy.findByRole('combobox', { name }).clear()
  cy.findByRole('combobox', { name }).type(searchText)

  cy.get('.autocomplete-option:visible').then($options => {
    const optionIndex = $options.toArray().findIndex(option => option.textContent?.trim() === optionText)

    expect(optionIndex).to.be.greaterThan(-1)

    Cypress._.times(optionIndex + 1, () => {
      cy.findByRole('combobox', { name }).type('{downArrow}')
    })

    cy.findByRole('combobox', { name }).type('{enter}')
    cy.findByRole('combobox', { name }).should('have.value', optionText)
  })
}

export const assertAutocompleteOptionCount = ({
  name,
  searchText,
  expectedCount,
}: {
  name: string
  searchText: string
  expectedCount: number
}): void => {
  cy.findByRole('combobox', {
    name,
  })
    .closest('.dpr-autocomplete-text-input')
    .within(() => {
      cy.findByRole('combobox').clear()
      cy.findByRole('combobox').type(searchText)

      cy.get('.autocomplete-option:visible').should('have.length', expectedCount)
    })
}

export const applyFilters = () => {
  cy.findByRole('button', { name: 'Apply filters' }).click()
}

export const showFilters = () => {
  cy.findAllByRole('group')
    .contains(/Show filters/)
    .click()
}

export const saveDefaultsButton = () => {
  return cy.findByRole('button', { name: 'Save current filter values as defaults' })
}
export const updateDefaultsButton = () => {
  return cy.findByRole('button', { name: 'Update defaults' })
}
export const deleteDefaultsButton = () => {
  return cy.findByRole('button', { name: 'Delete defaults' })
}

export const checkChartDetails = (labels: string[], values: string[]) => {
  cy.get('.chart-tabs-details__item--meta').within(() => {
    cy.get('.dpr-chart-details-label')
      .then($els => $els.map((_, el) => el.textContent?.trim()).get())
      .should('deep.equal', labels)

    cy.get('.govuk-body-s')
      .then($els => $els.map((_, el) => el.textContent?.trim()).get())
      .should('deep.equal', values)
  })
}

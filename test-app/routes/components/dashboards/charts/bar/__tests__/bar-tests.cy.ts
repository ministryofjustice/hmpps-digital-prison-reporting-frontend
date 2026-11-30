import {
  checkA11y,
  checkChartDetails,
  executeDashboardStubs,
  requestReportByNameAndDescription,
} from '../../../../../../../cypress-tests/cypressUtils'

context('Dashboard visualisation: bar chart', () => {
  const path = '/'

  describe('default data', () => {
    let dashboardUrl = ''

    before(() => {
      cy.task('resetStubs')
      executeDashboardStubs()
      cy.task('stubBarChartsDashboardDefinition')
      cy.task('stubDashboardResult')
      cy.visit(path)

      requestReportByNameAndDescription({
        name: 'Bar charts dashboard',
        description: 'This dashboard represents example Bar visualisations using the default dataset. ...',
      })

      cy.findByRole('heading', { level: 1, name: /Bar charts dashboard/ }).should('be.visible')
      checkA11y()

      cy.url().then(url => {
        dashboardUrl = url
      })
    })

    beforeEach(() => {
      cy.visit(dashboardUrl)
    })

    it('should have the correct amount of sections', () => {
      cy.findAllByRole('heading', { level: 2 })
        .should('have.length', 5)
        .each((section, index) => {
          switch (index) {
            case 0:
              cy.wrap(section).contains('Simple bar charts')
              break
            case 1:
              cy.wrap(section).contains('Horizontal bar charts')
              break
            case 2:
              cy.wrap(section).contains('Specified Unit type')
              break
            case 3:
              cy.wrap(section).contains('Stacked bar charts')
              break
            case 4:
              cy.wrap(section).contains('Full Dataset')
              break
            default:
              break
          }
        })
    })

    it('should navigate to the correct sections via the side navigation', () => {
      cy.findByRole('link', { name: 'Simple bar charts' }).click()
      cy.location('hash').should('eq', '#section-1-dashboard-section')
      cy.get('#section-1-dashboard-section').should('exist').and('be.visible')

      cy.findByRole('link', { name: 'MetricTwo values' }).click()
      cy.location('hash').should('eq', '#bar-data-quality-has-MetricTwo-dash-section-visualisation')
      cy.get('#bar-data-quality-has-MetricTwo-dash-section-visualisation').should('exist').and('be.visible')

      cy.findByRole('link', { name: 'Horizontal bar charts' }).click()
      cy.location('hash').should('eq', '#section-2-dashboard-section')
      cy.get('#section-2-dashboard-section').should('exist').and('be.visible')

      cy.findAllByRole('link', { name: 'All metrics together' }).first().click()
      cy.location('hash').should('eq', '#bar-data-quality-all-dash-section-visualisation')
      cy.get('#bar-data-quality-all-dash-section-visualisation').should('exist').and('be.visible')
    })

    it('should show the correct data for charts', () => {
      cy.findAllByLabelText(/Simple bar charts/).within(() => {
        cy.findAllByRole('heading', { level: 3 }).should('have.length', 4)

        cy.findByLabelText(/MetricOne values/).within(() => {
          checkChartDetails(
            ['Data source', 'Owner', 'Author', 'Values for'],
            ['Gotham Gazette', 'Bruce Wayne', 'Alfred Pennyworth', 'Jan 25'],
          )

          cy.findByRole('tab', { name: /Table/ }).click()
          cy.findByLabelText(/Table.*/i).within(() => {
            cy.findByRole('table').within(() => {
              cy.findAllByRole('row')
                .should('have.length', 4)
                .each((row, index) => {
                  switch (index) {
                    case 0:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('columnheader').should('have.length', 4)
                        cy.findAllByRole('columnheader').eq(0).contains('Date')
                        cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
                        cy.findAllByRole('columnheader').eq(2).contains('Has MetricOne')
                        cy.findAllByRole('columnheader').eq(3).contains('No MetricOne')
                      })
                      break
                    case 1:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('ABC')
                        cy.findAllByRole('cell').eq(2).contains('533')
                        cy.findAllByRole('cell').eq(3).contains('614')
                      })
                      break
                    case 2:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('GHI')
                        cy.findAllByRole('cell').eq(2).contains('484')
                        cy.findAllByRole('cell').eq(3).contains('713')
                      })
                      break
                    case 3:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('DEF')
                        cy.findAllByRole('cell').eq(2).contains('406')
                        cy.findAllByRole('cell').eq(3).contains('682')
                      })
                      break
                    default:
                      break
                  }
                })
            })
          })
        })

        cy.findByLabelText(/MetricTwo values/).within(() => {
          cy.findByRole('tab', { name: /Table/ }).click()
          cy.findByLabelText(/Table.*/i).within(() => {
            cy.findByRole('table').within(() => {
              cy.findAllByRole('row')
                .should('have.length', 4)
                .each((row, index) => {
                  switch (index) {
                    case 0:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('columnheader').should('have.length', 4)
                        cy.findAllByRole('columnheader').eq(0).contains('Date')
                        cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
                        cy.findAllByRole('columnheader').eq(2).contains('Has MetricTwo')
                        cy.findAllByRole('columnheader').eq(3).contains('No MetricTwo')
                      })
                      break
                    case 1:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('ABC')
                        cy.findAllByRole('cell').eq(2).contains('684')
                        cy.findAllByRole('cell').eq(3).contains('665')
                      })
                      break
                    case 2:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('GHI')
                        cy.findAllByRole('cell').eq(2).contains('700')
                        cy.findAllByRole('cell').eq(3).contains('506')
                      })
                      break
                    case 3:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('DEF')
                        cy.findAllByRole('cell').eq(2).contains('703')
                        cy.findAllByRole('cell').eq(3).contains('409')
                      })
                      break
                    default:
                      break
                  }
                })
            })
          })
        })

        cy.findByLabelText(/MetricThree values/).within(() => {
          cy.findByRole('tab', { name: /Table/ }).click()
          cy.findByLabelText(/Table.*/i).within(() => {
            cy.findByRole('table').within(() => {
              cy.findAllByRole('row')
                .should('have.length', 4)
                .each((row, index) => {
                  switch (index) {
                    case 0:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('columnheader').should('have.length', 4)
                        cy.findAllByRole('columnheader').eq(0).contains('Date')
                        cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
                        cy.findAllByRole('columnheader').eq(2).contains('Has MetricThree')
                        cy.findAllByRole('columnheader').eq(3).contains('No MetricThree')
                      })
                      break
                    case 1:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('ABC')
                        cy.findAllByRole('cell').eq(2).contains('680')
                        cy.findAllByRole('cell').eq(3).contains('799')
                      })
                      break
                    case 2:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('GHI')
                        cy.findAllByRole('cell').eq(2).contains('771')
                        cy.findAllByRole('cell').eq(3).contains('457')
                      })
                      break
                    case 3:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 4)
                        cy.findAllByRole('cell').eq(1).contains('DEF')
                        cy.findAllByRole('cell').eq(2).contains('648')
                        cy.findAllByRole('cell').eq(3).contains('720')
                      })
                      break
                    default:
                      break
                  }
                })
            })
          })
        })

        cy.findByLabelText(/All metrics together/).within(() => {
          cy.findByRole('tab', { name: /Table/ }).click()
          cy.findByLabelText(/Table.*/i).within(() => {
            cy.findByRole('table').within(() => {
              cy.findAllByRole('row')
                .should('have.length', 4)
                .each((row, index) => {
                  switch (index) {
                    case 0:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('columnheader').should('have.length', 8)
                        cy.findAllByRole('columnheader').eq(0).contains('Date')
                        cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
                        cy.findAllByRole('columnheader').eq(2).contains('Has MetricTwo')
                        cy.findAllByRole('columnheader').eq(3).contains('No MetricTwo')
                        cy.findAllByRole('columnheader').eq(4).contains('Has MetricThree')
                        cy.findAllByRole('columnheader').eq(5).contains('No MetricThree')
                        cy.findAllByRole('columnheader').eq(6).contains('Has MetricOne')
                        cy.findAllByRole('columnheader').eq(7).contains('No MetricOne')
                      })
                      break
                    case 1:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('ABC')
                        cy.findAllByRole('cell').eq(2).contains('684')
                        cy.findAllByRole('cell').eq(3).contains('665')
                        cy.findAllByRole('cell').eq(4).contains('680')
                        cy.findAllByRole('cell').eq(5).contains('799')
                        cy.findAllByRole('cell').eq(6).contains('533')
                        cy.findAllByRole('cell').eq(7).contains('614')
                      })
                      break
                    case 2:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('GHI')
                        cy.findAllByRole('cell').eq(2).contains('700')
                        cy.findAllByRole('cell').eq(3).contains('506')
                        cy.findAllByRole('cell').eq(4).contains('771')
                        cy.findAllByRole('cell').eq(5).contains('457')
                        cy.findAllByRole('cell').eq(6).contains('484')
                        cy.findAllByRole('cell').eq(7).contains('713')
                      })
                      break
                    case 3:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('DEF')
                        cy.findAllByRole('cell').eq(2).contains('703')
                        cy.findAllByRole('cell').eq(3).contains('409')
                        cy.findAllByRole('cell').eq(4).contains('648')
                        cy.findAllByRole('cell').eq(5).contains('720')
                        cy.findAllByRole('cell').eq(6).contains('406')
                        cy.findAllByRole('cell').eq(7).contains('682')
                      })
                      break
                    default:
                      break
                  }
                })
            })
          })
        })
      })

      cy.findAllByLabelText(/Specified Unit type/).within(() => {
        cy.findAllByRole('heading', { level: 3 }).should('have.length', 2)

        cy.findByLabelText(/All metrics together with unit/).within(() => {
          cy.findByRole('tab', { name: /Table/ }).click()
          cy.findByLabelText(/Table.*/i).within(() => {
            cy.findByRole('table').within(() => {
              cy.findAllByRole('row')
                .should('have.length', 4)
                .each((row, index) => {
                  switch (index) {
                    case 0:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('columnheader').should('have.length', 8)
                        cy.findAllByRole('columnheader').eq(0).contains('Date')
                        cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
                        cy.findAllByRole('columnheader').eq(2).contains('Has MetricTwo (%)')
                        cy.findAllByRole('columnheader').eq(3).contains('No MetricTwo (%)')
                        cy.findAllByRole('columnheader').eq(4).contains('Has MetricThree (%)')
                        cy.findAllByRole('columnheader').eq(5).contains('No MetricThree (%)')
                        cy.findAllByRole('columnheader').eq(6).contains('Has MetricOne (%)')
                        cy.findAllByRole('columnheader').eq(7).contains('No MetricOne (%)')
                      })
                      break
                    case 1:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('ABC')
                        cy.findAllByRole('cell').eq(2).contains('684%')
                        cy.findAllByRole('cell').eq(3).contains('665%')
                        cy.findAllByRole('cell').eq(4).contains('680%')
                        cy.findAllByRole('cell').eq(5).contains('799%')
                        cy.findAllByRole('cell').eq(6).contains('533%')
                        cy.findAllByRole('cell').eq(7).contains('614%')
                      })
                      break
                    case 2:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('GHI')
                        cy.findAllByRole('cell').eq(2).contains('700%')
                        cy.findAllByRole('cell').eq(3).contains('506%')
                        cy.findAllByRole('cell').eq(4).contains('771%')
                        cy.findAllByRole('cell').eq(5).contains('457%')
                        cy.findAllByRole('cell').eq(6).contains('484%')
                        cy.findAllByRole('cell').eq(7).contains('713%')
                      })
                      break
                    case 3:
                      cy.wrap(row).within(() => {
                        cy.findAllByRole('cell').should('have.length', 8)
                        cy.findAllByRole('cell').eq(1).contains('DEF')
                        cy.findAllByRole('cell').eq(2).contains('703%')
                        cy.findAllByRole('cell').eq(3).contains('409%')
                        cy.findAllByRole('cell').eq(4).contains('648%')
                        cy.findAllByRole('cell').eq(5).contains('720%')
                        cy.findAllByRole('cell').eq(6).contains('406%')
                        cy.findAllByRole('cell').eq(7).contains('682%')
                      })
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
  })

  // describe('Merged data', () => {
  //   let mergedDashboardUrl = ''

  //   before(() => {
  //     cy.task('resetStubs')
  //     executeDashboardStubs()
  //     cy.task('stubBarChartsDashboardDefinitionMergedDataset')
  //     cy.task('stubDashboardResultMergedData')
  //     cy.visit(path)

  //     requestReportByNameAndDescription({
  //       name: 'Bar - Merged dataset',
  //       description: 'This dashboard represents example bar visualisations using a merged dataset.',
  //     })

  //     cy.findByRole('heading', { level: 1, name: /Bar - Merged dataset/ }).should('be.visible')
  //     checkA11y()

  //     cy.url().then(url => {
  //       mergedDashboardUrl = url
  //     })
  //   })

  //   beforeEach(() => {
  //     cy.visit(mergedDashboardUrl)
  //   })

  //   it('should have the correct amount of sections', () => {
  //     cy.findAllByRole('heading', { level: 2 })
  //       .should('have.length', 3)
  //       .each((section, index) => {
  //         switch (index) {
  //           case 0:
  //             cy.wrap(section).contains('Bar charts from a list')
  //             break
  //           case 1:
  //             cy.wrap(section).contains('Bar charts with units')
  //             break
  //           case 3:
  //             cy.wrap(section).contains('Full Dataset')
  //             break
  //           default:
  //             break
  //         }
  //       })
  //   })

  //   it('should show the correct data for charts', () => {
  //     cy.findAllByLabelText(/Bar charts from a list/).within(() => {
  //       cy.findAllByRole('heading', { level: 3 }).should('have.length', 4)

  //       cy.findByLabelText(/Diet totals as bar chart/).within(() => {
  //         cy.findByRole('tab', { name: /Table/ }).click()
  //         cy.findByLabelText(/Table.*/i).within(() => {
  //           cy.findByRole('table').within(() => {
  //             cy.findAllByRole('row')
  //               .should('have.length', 5)
  //               .each((row, index) => {
  //                 switch (index) {
  //                   case 0:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('columnheader').should('have.length', 3)
  //                       cy.findAllByRole('columnheader').eq(0).contains('Date')
  //                       cy.findAllByRole('columnheader').eq(1).contains('Diet')
  //                       cy.findAllByRole('columnheader').eq(2).contains('Total prisoners')
  //                     })
  //                     break
  //                   case 1:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 3)
  //                       cy.findAllByRole('cell').eq(1).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(2).contains('1219')
  //                     })
  //                     break
  //                   case 2:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 3)
  //                       cy.findAllByRole('cell').eq(1).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(2).contains('1125')
  //                     })
  //                     break
  //                   case 3:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 3)
  //                       cy.findAllByRole('cell').eq(1).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(2).contains('1838')
  //                     })
  //                     break
  //                   case 4:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 3)
  //                       cy.findAllByRole('cell').eq(1).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(2).contains('818')
  //                     })
  //                     break
  //                   default:
  //                     break
  //                 }
  //               })
  //           })
  //         })
  //       })

  //       cy.findByLabelText(/Diet totals by establishment/).within(() => {
  //         cy.findByRole('tab', { name: /Table/ }).click()
  //         cy.findByLabelText(/Table.*/i).within(() => {
  //           cy.findByRole('table').within(() => {
  //             cy.findAllByRole('row')
  //               .should('have.length', 9)
  //               .each((row, index) => {
  //                 switch (index) {
  //                   case 0:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('columnheader').should('have.length', 4)
  //                       cy.findAllByRole('columnheader').eq(0).contains('Date')
  //                       cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
  //                       cy.findAllByRole('columnheader').eq(2).contains('Diet')
  //                       cy.findAllByRole('columnheader').eq(3).contains('Total prisoners')
  //                     })
  //                     break
  //                   case 1:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(3).contains('360')
  //                     })
  //                     break
  //                   case 2:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(3).contains('256')
  //                     })
  //                     break
  //                   case 3:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(3).contains('559')
  //                     })
  //                     break
  //                   case 4:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(3).contains('144')
  //                     })
  //                     break
  //                   case 5:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(3).contains('260')
  //                     })
  //                     break
  //                   case 6:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(3).contains('281')
  //                     })
  //                     break
  //                   case 7:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(3).contains('520')
  //                     })
  //                     break
  //                   case 8:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(3).contains('160')
  //                     })
  //                     break
  //                   default:
  //                     break
  //                 }
  //               })
  //           })
  //         })
  //       })

  //       cy.findByLabelText(/Diet totals by wing/).within(() => {
  //         cy.findByRole('tab', { name: /Table/ }).click()
  //         cy.findByLabelText(/Table.*/i).within(() => {
  //           cy.findByRole('table').within(() => {
  //             cy.findAllByRole('row')
  //               .should('have.length', 17)
  //               .each((row, index) => {
  //                 switch (index) {
  //                   case 0:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('columnheader').should('have.length', 5)
  //                       cy.findAllByRole('columnheader').eq(0).contains('Date')
  //                       cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
  //                       cy.findAllByRole('columnheader').eq(2).contains('Wing')
  //                       cy.findAllByRole('columnheader').eq(3).contains('Diet')
  //                       cy.findAllByRole('columnheader').eq(4).contains('Total prisoners')
  //                     })
  //                     break
  //                   case 1:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(4).contains('75')
  //                     })
  //                     break
  //                   case 2:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(4).contains('26')
  //                     })
  //                     break
  //                   case 3:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(4).contains('22')
  //                     })
  //                     break
  //                   case 4:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(4).contains('76')
  //                     })
  //                     break
  //                   case 5:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(4).contains('47')
  //                     })
  //                     break
  //                   case 6:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(4).contains('46')
  //                     })
  //                     break
  //                   case 7:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(4).contains('41')
  //                     })
  //                     break
  //                   case 8:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(4).contains('17')
  //                     })
  //                     break
  //                   case 9:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(4).contains('91')
  //                     })
  //                     break
  //                   case 10:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(4).contains('75')
  //                     })
  //                     break
  //                   case 11:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(4).contains('78')
  //                     })
  //                     break
  //                   case 12:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('north')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(4).contains('42')
  //                     })
  //                     break
  //                   case 13:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(4).contains('34')
  //                     })
  //                     break
  //                   case 14:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(4).contains('29')
  //                     })
  //                     break
  //                   case 15:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(4).contains('22')
  //                     })
  //                     break
  //                   case 16:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 5)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('south')
  //                       cy.findAllByRole('cell').eq(3).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(4).contains('63')
  //                     })
  //                     break
  //                   default:
  //                     break
  //                 }
  //               })
  //           })
  //         })
  //       })

  //       cy.findByLabelText(/Diet totals by cell bar/).within(() => {
  //         cy.findByRole('tab', { name: /Table/ }).click()
  //         cy.findByLabelText(/Table.*/i).within(() => {
  //           cy.findByRole('table').within(() => {
  //             cy.findAllByRole('row').should('have.length', 81)
  //           })
  //         })
  //       })
  //     })

  //     cy.findAllByLabelText(/Bar charts with units/).within(() => {
  //       cy.findAllByRole('heading', { level: 3 }).should('have.length', 1)

  //       cy.findByLabelText(/Diet totals by establishment/).within(() => {
  //         cy.findByRole('tab', { name: /Table/ }).click()
  //         cy.findByLabelText(/Table.*/i).within(() => {
  //           cy.findByRole('table').within(() => {
  //             cy.findAllByRole('row')
  //               .should('have.length', 9)
  //               .each((row, index) => {
  //                 switch (index) {
  //                   case 0:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('columnheader').should('have.length', 4)
  //                       cy.findAllByRole('columnheader').eq(0).contains('Date')
  //                       cy.findAllByRole('columnheader').eq(1).contains('Establishment ID')
  //                       cy.findAllByRole('columnheader').eq(2).contains('Diet')
  //                       cy.findAllByRole('columnheader').eq(3).contains('Total prisoners (%)')
  //                     })
  //                     break
  //                   case 1:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(3).contains('360%')
  //                     })
  //                     break
  //                   case 2:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(3).contains('256%')
  //                     })
  //                     break
  //                   case 3:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(3).contains('559%')
  //                     })
  //                     break
  //                   case 4:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('ABC')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(3).contains('144%')
  //                     })
  //                     break
  //                   case 5:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet one')
  //                       cy.findAllByRole('cell').eq(3).contains('260%')
  //                     })
  //                     break
  //                   case 6:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet two')
  //                       cy.findAllByRole('cell').eq(3).contains('281%')
  //                     })
  //                     break
  //                   case 7:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet three')
  //                       cy.findAllByRole('cell').eq(3).contains('520%')
  //                     })
  //                     break
  //                   case 8:
  //                     cy.wrap(row).within(() => {
  //                       cy.findAllByRole('cell').should('have.length', 4)
  //                       cy.findAllByRole('cell').eq(1).contains('DEF')
  //                       cy.findAllByRole('cell').eq(2).contains('Diet four')
  //                       cy.findAllByRole('cell').eq(3).contains('160%')
  //                     })
  //                     break
  //                   default:
  //                     break
  //                 }
  //               })
  //           })
  //         })
  //       })
  //     })
  //   })
  // })
})

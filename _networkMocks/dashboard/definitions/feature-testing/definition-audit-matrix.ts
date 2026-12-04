import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

const matrixChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'mockMetricOneMatrix',
  type: DashboardVisualisationType.MATRIX_TIMESERIES,
  display: 'Matrix chart with daily data',
  description: 'Matrix chart',
  options: {},
  columns: {
    keys: [
      {
        id: 'establishment_id',
        display: 'Establishment ID',
      },
    ],
    measures: [
      {
        id: 'ts',
        display: 'Date',
        type: 'timestamp',
      },
      {
        id: 'metric_one_is_missing',
        display: 'Has no MetricOne',
      },
    ],
    filters: [
      {
        id: 'establishment_id',
        equals: 'ABC',
      },
    ],
    expectNulls: false,
  },
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'dashboard-audit-testing-matrix',
  name: 'Matrix chart - Audit testing',
  description: 'Test Dashboard used for audit testing of Matrix charts',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-0',
      display: 'Matrix chart',
      description: 'Audit example of matrix charts with...',
      visualisations: [matrixChartAudit0],
    },
  ],
  filterFields: [],
}

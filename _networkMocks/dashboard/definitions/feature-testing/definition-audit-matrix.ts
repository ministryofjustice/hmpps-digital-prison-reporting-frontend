import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

const matrixChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'mockMetricOneMatrix',
  type: DashboardVisualisationType.MATRIX_TIMESERIES,
  display: 'Matrix chart with daily data - buckets',
  description: 'Matrix chart',
  options: {
    useRagColour: false,
    buckets: [
      { hexColour: '#ddd6ec', max: 200 },
      { hexColour: '#28a197', min: 201, max: 500 },
      { hexColour: '#f47738', min: 502, max: 700 },
      { hexColour: '#0f7a52', min: 702, max: 500 },
      { hexColour: '#ffdd00', min: 701 },
    ],
  },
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

const matrixChartAudit1: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'mockMetricOneMatrix1',
  type: DashboardVisualisationType.MATRIX_TIMESERIES,
  display: 'Matrix chart with daily data - no buckets',
  description: 'Matrix chart',
  options: {
    useRagColour: true,
  },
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
      visualisations: [matrixChartAudit0, matrixChartAudit1],
    },
  ],
  filterFields: [],
}

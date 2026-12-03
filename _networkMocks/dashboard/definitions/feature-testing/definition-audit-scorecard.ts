import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

const scorcardChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'simple-scorecard-rag',
  type: DashboardVisualisationType.SCORECARD,
  display: 'No of prisoners with MetricTwo',
  options: {
    buckets: [
      { hexColour: '#ddd6ec', max: 200 },
      { hexColour: '#28a197', min: 201, max: 500 },
      { hexColour: '#f47738', min: 501 },
    ],
  },
  columns: {
    keys: [{ id: 'ts', type: 'timestamp' }, { id: 'establishment_id' }],
    measures: [{ id: 'has_metric_two' }],
    expectNulls: false,
  },
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'dashboard-audit-testing-scorecard',
  name: 'Scorecard - Audit testing',
  description: 'Test Dashboard used for audit testing of Scorecards',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-0',
      display: '',
      description: 'Audit example of scorecard charts with...',
      visualisations: [scorcardChartAudit0],
    },
  ],
  filterFields: [],
}

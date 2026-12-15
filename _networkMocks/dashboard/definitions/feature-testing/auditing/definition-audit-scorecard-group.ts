import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

export const scorcardGroupChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'data-quality-MetricOne',
  type: DashboardVisualisationType.SCORECARD_GROUP,
  display: 'Scorecard group buckets',
  description: 'Scorecard group',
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
        id: 'ts',
        type: 'timestamp',
      },
      {
        id: 'establishment_id',
        display: 'Establishment ID',
      },
    ],
    measures: [
      {
        id: 'establishment_id',
        display: '',
      },
      {
        id: 'has_metric_one',
        displayValue: true,
      },
    ],
    expectNulls: false,
  },
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'dashboard-audit-testing-scorecard-group',
  name: 'Scorecard group - Audit testing',
  description: 'Test Dashboard used for audit testing of Scorecard groups',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-0',
      display: 'Scorecard group audit',
      description: 'Audit example of scorecard-group charts with...',
      visualisations: [scorcardGroupChartAudit0],
    },
  ],
  filterFields: [],
}

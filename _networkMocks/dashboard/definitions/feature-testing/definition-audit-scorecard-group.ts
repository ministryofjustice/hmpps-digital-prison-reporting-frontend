import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

export const scorcardGroupChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'data-quality-MetricOne',
  type: DashboardVisualisationType.SCORECARD_GROUP,
  display: 'MetricOne score',
  description: '',
  options: {
    useRagColour: true,
    buckets: [{ min: 0, max: 500 }, { min: 501, max: 700 }, { min: 701 }],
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
      display: '',
      description: 'Audit example of scorecard-group charts with...',
      visualisations: [scorcardGroupChartAudit0],
    },
  ],
  filterFields: [],
}

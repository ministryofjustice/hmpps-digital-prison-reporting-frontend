import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

const scorcardChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'simple-scorecard-invalid-1',
  type: DashboardVisualisationType.SCORECARD,
  display: 'Invalid Scorecard',
  description: 'Invalid Scorecard with gaps, overlapp and invalid range',
  options: {
    buckets: [
      { hexColour: '#ddd6ec', max: 200 },
      { hexColour: '#28a197', min: 201, max: 500 },
      { hexColour: '#f47738', min: 502, max: 700 },
      { hexColour: '#0f7a52', min: 702, max: 500 },
      { hexColour: '#ffdd00', min: 701 },
    ],
  },
  columns: {
    keys: [{ id: 'ts', type: 'timestamp' }, { id: 'establishment_id' }],
    measures: [{ id: 'has_metric_two' }],
    expectNulls: false,
  },
}

const scorcardChartAudit1: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'simple-scorecard-valid-1',
  type: DashboardVisualisationType.SCORECARD,
  display: 'Valid Scorecard',
  description: 'Same as previous but fixed',
  options: {
    buckets: [
      { hexColour: '#ddd6ec', max: 200 },
      { hexColour: '#28a197', min: 201, max: 500 },
      { hexColour: '#f47738', min: 501, max: 700 },
      { hexColour: '#0f7a52', min: 702, max: 800 },
      { hexColour: '#ffdd00', min: 801 },
    ],
  },
  columns: {
    keys: [{ id: 'ts', type: 'timestamp' }, { id: 'establishment_id' }],
    measures: [{ id: 'has_metric_two' }],
    expectNulls: false,
  },
}

const scorcardChartAudit2: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'simple-scorecard-valid-2',
  type: DashboardVisualisationType.SCORECARD,
  display: 'Valid Scorecard',
  description: 'Same as previous but fixed',
  options: {
    buckets: [
      { hexColour: '#ddd6ec', max: 200 },
      { hexColour: '#28a197', min: 201, max: 500 },
      { hexColour: '#f47738', min: 501, max: 700 },
      { hexColour: '#0f7a52', min: 701, max: 800 },
      { hexColour: '#ffdd00', min: 801 },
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
      display: 'Scorecards audit',
      description: 'Audit example of scorecards with...',
      visualisations: [scorcardChartAudit0, scorcardChartAudit1],
    },
    {
      id: 'section-1',
      display: 'Scorecards audit valid',
      description: 'Audit example of scorecards with...',
      visualisations: [scorcardChartAudit2],
    },
  ],
  filterFields: [],
}

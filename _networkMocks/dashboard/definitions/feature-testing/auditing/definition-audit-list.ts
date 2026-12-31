import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { components } from 'src/dpr/types/api'

const listAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'list-vis-def_col-values-as-rows',
  type: DashboardVisualisationType.LIST,
  display: 'Data quality values',
  description: 'Example list showing column values rows',
  columns: {
    keys: [
      {
        id: 'ts',
        type: 'timestamp',
      },
      {
        id: 'establishment_id',
      },
    ],
    measures: [
      {
        id: 'has_metric_one',
        display: 'Has MetricOne',
      },
      {
        id: 'metric_one_is_missing',
        display: 'No MetricOne',
      },
      {
        id: 'has_metric_three',
        display: 'Has MetricThree',
      },
      {
        id: 'metric_three_is_missing',
        display: 'No MetricThree',
      },
      {
        id: 'has_metric_two',
        display: 'Has MetricTwo',
      },
      {
        id: 'metric_two_is_missing',
        display: 'No MetricTwo',
      },
    ],
    expectNulls: false,
  },
  options: { columnsAsList: true },
}

const listAudit1: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'list-data-quality-has-MetricOne',
  type: DashboardVisualisationType.LIST,
  display: 'MetricOne values',
  description: 'List visualisation showing MetricOne values',
  columns: {
    keys: [
      {
        id: 'ts',
        type: 'timestamp',
      },
      {
        id: 'establishment_id',
      },
    ],
    measures: [
      {
        id: 'establishment_id',
        display: 'Establishment ID',
      },
      {
        id: 'has_metric_one',
        display: 'Has MetricOne',
      },
      {
        id: 'metric_one_is_missing',
        display: 'No MetricOne',
      },
      {
        id: 'has_metric_three',
        display: 'Has MetricThree',
      },
      {
        id: 'metric_three_is_missing',
        display: 'No MetricThree',
      },
      {
        id: 'has_metric_two',
        display: 'Has MetricTwo',
      },
      {
        id: 'metric_two_is_missing',
        display: 'No MetricTwo',
      },
      {
        id: 'has_metric_four',
        display: 'Has MetricFour',
      },
      {
        id: 'metric_four_is_missing',
        display: 'No MetricFour',
      },
      {
        id: 'has_metric_five',
        display: 'Has MetricFive',
      },
      {
        id: 'metric_five_is_missing',
        display: 'No MetricFive',
      },
    ],
    expectNulls: false,
  },
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'dashboard-audit-testing-list',
  name: 'List - Audit testing',
  description: 'Test Dashboard used for audit testing of List charts',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-0',
      display: 'Columns as list audit',
      description: 'Audit example of list charts with...',
      visualisations: [listAudit0],
    },
    {
      id: 'section-1',
      display: 'Rows as list audit',
      description: 'Audit example of list charts with...',
      visualisations: [listAudit1],
    },
  ],
  filterFields: [],
}

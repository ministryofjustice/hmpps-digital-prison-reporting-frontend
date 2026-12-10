import { components } from 'src/dpr/types/api'

import {
  establishmentIdFilter,
  establishmentIdFilterInteractiveFalse,
  dateRangeFilter,
} from '@networkMocks/dashboard/filter-definitions'
import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'

const metadata = {
  author: 'Clark Kent',
  owner: 'Perry White',
  datasource: 'Daily Planet',
}

const lineTimeseriesChartAudit0: components['schemas']['DashboardVisualisationDefinition'] = {
  id: 'mockMetricOneLineChartTimeseries',
  type: DashboardVisualisationType.LINE_TIMESERIES,
  display: 'Line-timeseries chart with daily data',
  description: 'Line-timeseries chart',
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

export const childDefinition1 = {
  id: 'test-child-filters-dashboard-1',
  name: 'Child one dashboard',
  description: 'Dashboard used for mocking child 1 dashboard',
  metadata,
  sections: [
    {
      id: 'child-one-section-1',
      display: 'Child one - Section 1',
      description: 'Child one - Section 1 description',
      visualisations: [
        {
          ...lineTimeseriesChartAudit0,
          id: 'mockMetricOneLineChartTimeseries2',
          display: 'Line-timeseries chart with monthly data',
        },
      ],
    },
  ],
  filterFields: [
    establishmentIdFilter,
    establishmentIdFilterInteractiveFalse,
    {
      ...dateRangeFilter,
      name: 'dataInteractiveChild',
      display: 'Daterange child',
    },
  ],
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'test-parent-filters-dashboard',
  name: 'Parent Child Global Filters Dashboard',
  description: 'Dashboard used for mocking parent-child dashboards with global filters',
  metadata,
  childVariants: [childDefinition1],
  sections: [
    {
      id: 'parent-section-1',
      display: 'Parent - Section 1',
      description: 'Parent Section 1 description',
      visualisations: [lineTimeseriesChartAudit0],
    },
  ],
  filterFields: [establishmentIdFilter, establishmentIdFilterInteractiveFalse, dateRangeFilter],
}

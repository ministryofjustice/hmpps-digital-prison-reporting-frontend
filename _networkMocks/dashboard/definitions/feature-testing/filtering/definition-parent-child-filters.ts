import { components } from 'src/dpr/types/api'

import {
  establishmentIdFilter,
  establishmentIdFilterInteractiveFalse,
  dateRangeFilter,
  dateRangeFilterInteractiveFalse,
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

export const childDefinition1: components['schemas']['DashboardDefinition'] = {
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
    {
      ...establishmentIdFilter,
      name: 'establishment_id_interactive_child_1',
      display: 'Est ID child 1',
      filter: {
        ...establishmentIdFilter.filter,
        defaultValue: 'DEF',
      },
    },
    {
      ...establishmentIdFilterInteractiveFalse,
      name: 'establishment_id_pre_child_1',
      display: 'Est ID child 1',
      filter: {
        ...establishmentIdFilterInteractiveFalse.filter,
        defaultValue: 'DEF',
      },
    },
    {
      ...dateRangeFilter,
      name: 'data_interactive_child_1',
      display: 'Daterange child 1',
      filter: {
        ...dateRangeFilter.filter,
        defaultValue: '2004-03-02 - 2005-04-03',
      },
    },
    {
      ...dateRangeFilterInteractiveFalse,
      name: 'data_pre_child_1',
      display: 'Daterange child 1',
      filter: {
        ...dateRangeFilterInteractiveFalse.filter,
        defaultValue: '2004-03-02 - 2005-04-03',
      },
    },
  ] as components['schemas']['FieldDefinition'][],
}

export const childDefinition2: components['schemas']['DashboardDefinition'] = {
  id: 'test-child-filters-dashboard-2',
  name: 'Child two dashboard',
  description: 'Dashboard used for mocking child 2 dashboard',
  metadata,
  sections: [
    {
      id: 'child-two-section-1',
      display: 'Child two - Section 1',
      description: 'Child two - Section 1 description',
      visualisations: [
        {
          ...lineTimeseriesChartAudit0,
          id: 'mockMetricOneLineChartTimeseries3',
          display: 'Line-timeseries chart with yearly data',
        },
      ],
    },
  ],
  filterFields: [
    {
      ...establishmentIdFilter,
      name: 'establishmentIdInteractiveChild2',
      display: 'Est ID child 2',
      filter: {
        ...establishmentIdFilter.filter,
        defaultValue: 'GHI',
      },
    },
    {
      ...establishmentIdFilterInteractiveFalse,
      name: 'establishmentIdPreChild2',
      display: 'Est ID child 2',
      filter: {
        ...establishmentIdFilterInteractiveFalse.filter,
        defaultValue: 'GHI',
      },
    },
    {
      ...dateRangeFilter,
      name: 'dataInteractiveChild2',
      display: 'Daterange child 2',
      filter: {
        ...dateRangeFilter.filter,
        defaultValue: '2004-04-20 - 2005-05-21',
      },
    },
    {
      ...dateRangeFilterInteractiveFalse,
      name: 'dataPreChild2',
      display: 'Daterange child 2',
      filter: {
        ...dateRangeFilterInteractiveFalse.filter,
        defaultValue: '2004-04-20 - 2005-05-21',
      },
    },
  ] as components['schemas']['FieldDefinition'][],
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'test-parent-filters-dashboard',
  name: 'Parent Child Filters Dashboard',
  description: 'Dashboard used for mocking parent-child dashboards with filters',
  metadata,
  childVariants: [childDefinition1, childDefinition2],
  sections: [
    {
      id: 'parent-section-1',
      display: 'Parent - Section 1',
      description: 'Parent Section 1 description',
      visualisations: [lineTimeseriesChartAudit0],
    },
  ],
  filterFields: [
    establishmentIdFilter,
    establishmentIdFilterInteractiveFalse,
    dateRangeFilter,
    dateRangeFilterInteractiveFalse,
  ],
}

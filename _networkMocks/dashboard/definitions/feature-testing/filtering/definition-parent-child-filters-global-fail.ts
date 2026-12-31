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

// -----------------------------------------------
// Mismatching Options

const establishmentPreFilter1 = {
  ...establishmentIdFilterInteractiveFalse,
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    staticOptions: [
      {
        name: 'MNO',
        display: 'MNO',
      },
      {
        name: 'PQR',
        display: 'PQR',
      },
      {
        name: 'STV',
        display: 'STV',
      },
    ],
  },
}

const establishmentInteractiveFilter1 = {
  ...establishmentIdFilter,
  filter: {
    ...establishmentIdFilter.filter,
    staticOptions: [
      {
        name: 'MNO',
        display: 'MNO',
      },
      {
        name: 'PQR',
        display: 'PQR',
      },
      {
        name: 'STV',
        display: 'STV',
      },
    ],
  },
}

// -----------------------------------------------
// Mismatching default value

const establishmentPreFilter2 = {
  ...establishmentIdFilterInteractiveFalse,
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    defaultValue: 'GHI',
  },
}

const establishmentInteractiveFilter2 = {
  ...establishmentIdFilter,
  filter: {
    ...establishmentIdFilter.filter,
    defaultValue: 'GHI',
  },
}

const daterangePreFilter = {
  ...dateRangeFilterInteractiveFalse,
  filter: {
    ...dateRangeFilterInteractiveFalse.filter,
    defaultValue: '2005-10-01 - 2006-05-04',
  },
}

const daterangeInteractiveFilter = {
  ...dateRangeFilter,
  filter: {
    ...dateRangeFilter.filter,
    defaultValue: '2005-10-01 - 2006-05-04',
  },
}

export const childDefinition = {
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
    establishmentPreFilter1,
    establishmentPreFilter2,
    daterangePreFilter,
  ] as components['schemas']['FieldDefinition'][],
}

export const childDefinitionInteractive = {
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
    establishmentInteractiveFilter1,
    establishmentInteractiveFilter2,
    daterangeInteractiveFilter,
  ] as components['schemas']['FieldDefinition'][],
}

export const definitionPreFiltersOnly: components['schemas']['DashboardDefinition'] = {
  id: 'test-parent-filters-dashboard',
  name: 'Parent Child Global Pre Filters Dashboard Config error',
  description: 'Dashboard used for mocking parent-child dashboards with global filters',
  metadata,
  childVariants: [childDefinition],
  sections: [
    {
      id: 'parent-section-1',
      display: 'Parent - Section 1',
      description: 'Parent Section 1 description',
      visualisations: [lineTimeseriesChartAudit0],
    },
  ],
  filterFields: [establishmentIdFilterInteractiveFalse, dateRangeFilterInteractiveFalse],
}

export const definitionInteractiveOnly: components['schemas']['DashboardDefinition'] = {
  id: 'test-parent-filters-dashboard',
  name: 'Parent Child Global Int Filters Dashboard Config error',
  description: 'Dashboard used for mocking parent-child dashboards with global filters',
  metadata,
  childVariants: [childDefinitionInteractive],
  sections: [
    {
      id: 'parent-section-1',
      display: 'Parent - Section 1',
      description: 'Parent Section 1 description',
      visualisations: [lineTimeseriesChartAudit0],
    },
  ],
  filterFields: [establishmentIdFilter, dateRangeFilter],
}

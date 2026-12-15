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

const estIdAutocompleteFilter = {
  ...establishmentIdFilterInteractiveFalse,
  name: 'est_id_autocomplete',
  display: 'Est ID Autocomplete',
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    type: 'autocomplete',
    interactive: false,
  },
} as components['schemas']['FieldDefinition']

const estIdAutocompleteInteractiveFilter = {
  ...estIdAutocompleteFilter,
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    interactive: true,
  },
} as components['schemas']['FieldDefinition']

const estIdMultiselectFilter = {
  ...establishmentIdFilterInteractiveFalse,
  name: 'est_id_multiselect',
  display: 'Est ID Multiselect',
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    type: 'multiselect',
    interactive: false,
  },
} as components['schemas']['FieldDefinition']

const estIdMultiselectInteractiveFilter = {
  ...estIdMultiselectFilter,
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    interactive: true,
  },
} as components['schemas']['FieldDefinition']

const estIdRadioFilter = {
  ...establishmentIdFilterInteractiveFalse,
  name: 'est_id_radio',
  display: 'Est ID Radio',
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    type: 'Radio',
    interactive: false,
  },
} as components['schemas']['FieldDefinition']

const estIdRadioInteractiveFilter = {
  ...estIdRadioFilter,
  filter: {
    ...estIdRadioFilter.filter,
    interactive: true,
  },
} as components['schemas']['FieldDefinition']

const estIdAutoMultiFilter = {
  ...establishmentIdFilterInteractiveFalse,
  name: 'est_id_auto_multi',
  display: 'Est ID AutoMulti',
  filter: {
    ...establishmentIdFilterInteractiveFalse.filter,
    type: 'autocompletemulti',
    interactive: false,
  },
} as components['schemas']['FieldDefinition']

const estIdAutoMultiInteractiveFilter = {
  ...estIdAutoMultiFilter,
  filter: {
    ...estIdAutoMultiFilter.filter,
    interactive: true,
  },
} as components['schemas']['FieldDefinition']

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
    estIdAutocompleteFilter,
    estIdAutocompleteInteractiveFilter,
    estIdMultiselectFilter,
    estIdMultiselectInteractiveFilter,
    estIdRadioFilter,
    estIdRadioInteractiveFilter,
    estIdAutoMultiFilter,
    estIdAutoMultiInteractiveFilter,
    {
      ...dateRangeFilter,
      name: 'daterangeInteractiveChild',
      display: 'Daterange child 1',
      filter: {
        ...dateRangeFilter.filter,
        defaultValue: '2004-04-20 - 2005-05-21',
      },
    },
    {
      ...dateRangeFilterInteractiveFalse,
      name: 'daterangeChild',
      display: 'Daterange child 1',
      filter: {
        ...dateRangeFilterInteractiveFalse.filter,
        defaultValue: '2004-04-20 - 2005-05-21',
      },
    },
  ] as components['schemas']['FieldDefinition'][],
}

export const childDefinition2 = {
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
          id: 'mockMetricOneLineChartTimeseries2',
          display: 'Line-timeseries chart with monthly data',
        },
      ],
    },
  ],
  filterFields: [
    establishmentIdFilterInteractiveFalse,
    establishmentIdFilter,
    {
      ...estIdAutocompleteFilter,
      name: 'est_id_autocomplete_child_2',
      display: 'Est Autocomplete Child 2',
    },
    {
      ...estIdAutocompleteInteractiveFilter,
      name: 'est_id_autocomplete_child_2',
      display: 'Est Autocomplete Child 2',
    },
    {
      ...estIdMultiselectFilter,
      name: 'est_id_multiselect_child_2',
      display: 'Est multiselect Child 2',
    },
    {
      ...estIdMultiselectInteractiveFilter,
      name: 'est_id_multiselect_child_2',
      display: 'Est multiselect Child 2',
    },
    {
      ...estIdRadioFilter,
      name: 'est_id_radio_child_2',
      display: 'Est radio Child 2',
    },
    {
      ...estIdRadioInteractiveFilter,
      name: 'est_id_radio_child_2',
      display: 'Est radio Child 2',
    },
    {
      ...estIdAutoMultiFilter,
      name: 'est_id_automulti_child_2',
      display: 'Est automulti Child 2',
    },
    {
      ...estIdAutoMultiInteractiveFilter,
      name: 'est_id_automulti_child_2',
      display: 'Est automulti Child 2',
    },
    {
      ...dateRangeFilter,
      filter: {
        ...dateRangeFilter.filter,
        min: '2003-02-01',
        max: '2007-05-04',
      },
    },
    {
      ...dateRangeFilterInteractiveFalse,
      filter: {
        ...dateRangeFilterInteractiveFalse.filter,
        min: '2003-02-01',
        max: '2007-05-04',
      },
    },
  ] as components['schemas']['FieldDefinition'][],
}

export const childDefinition3 = {
  id: 'test-child-filters-dashboard-3',
  name: 'Child three dashboard',
  description: 'Dashboard used for mocking child 3 dashboard',
  metadata,
  sections: [
    {
      id: 'child-three-section-1',
      display: 'Child three - Section 1',
      description: 'Child three - Section 1 description',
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
    establishmentIdFilterInteractiveFalse,
    establishmentIdFilter,
    {
      ...dateRangeFilter,
      filter: {
        ...dateRangeFilter.filter,
        min: '2004-02-01',
        max: '2007-03-24',
      },
    },
    {
      ...dateRangeFilterInteractiveFalse,
      filter: {
        ...dateRangeFilterInteractiveFalse.filter,
        min: '2004-02-01',
        max: '2007-03-24',
      },
    },
  ] as components['schemas']['FieldDefinition'][],
}

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'test-parent-filters-dashboard',
  name: 'Parent Child Global Filters Dashboard',
  description: 'Dashboard used for mocking parent-child dashboards with global filters',
  metadata,
  childVariants: [childDefinition1, childDefinition2, childDefinition3],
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
    estIdAutocompleteFilter,
    estIdAutocompleteInteractiveFilter,
    estIdMultiselectFilter,
    estIdMultiselectInteractiveFilter,
    estIdRadioFilter,
    estIdRadioInteractiveFilter,
    estIdAutoMultiFilter,
    estIdAutoMultiInteractiveFilter,
    dateRangeFilter,
    dateRangeFilterInteractiveFalse,
  ],
}

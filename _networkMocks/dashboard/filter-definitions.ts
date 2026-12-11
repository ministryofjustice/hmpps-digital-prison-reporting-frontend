import { components } from '../../src/dpr/types/api'

type FilterField = components['schemas']['FieldDefinition']

export const establishmentIdFilter: FilterField = {
  header: false,
  name: 'establishment_id_interactive',
  display: 'Establishment ID',
  filter: {
    type: 'Select',
    mandatory: false,
    staticOptions: [
      {
        name: 'ABC',
        display: 'ABC',
      },
      {
        name: 'GHI',
        display: 'GHI',
      },
      {
        name: 'JKL',
        display: 'JKL',
      },
      {
        name: 'DEF',
        display: 'DEF',
      },
    ],
    dynamicOptions: {},
    interactive: true,
    defaultValue: 'ABC',
  },
  sortable: false,
  defaultsort: false,
  type: 'string',
  mandatory: false,
  visible: true,
  calculated: false,
  fieldSource: 'specfield',
}

export const establishmentIdFilterInteractiveFalse: FilterField = {
  header: false,
  name: 'establishment_id',
  display: 'Establishment ID',
  filter: {
    type: 'Select',
    mandatory: false,
    staticOptions: [
      {
        name: 'ABC',
        display: 'ABC',
      },
      {
        name: 'GHI',
        display: 'GHI',
      },
      {
        name: 'JKL',
        display: 'JKL',
      },
      {
        name: 'DEF',
        display: 'DEF',
      },
    ],
    dynamicOptions: {},
    interactive: false,
    defaultValue: 'ABC',
  },
  sortable: false,
  defaultsort: false,
  type: 'string',
  mandatory: false,
  visible: true,
  calculated: false,
  fieldSource: 'specfield',
}

export const nullEstablishmentIdFilter: FilterField = {
  ...establishmentIdFilter,
  filter: null,
} as unknown as FilterField

export const undefinedEstablishmentIdFilter: FilterField = {
  ...establishmentIdFilter,
  filter: undefined,
} as unknown as FilterField

export const wingFilterCompass: FilterField = {
  header: false,
  name: 'wing',
  display: 'Wing',
  filter: {
    type: 'Select',
    mandatory: false,
    staticOptions: [
      {
        name: 'east',
        display: 'East',
      },
      {
        name: 'west',
        display: 'West',
      },
      {
        name: 'north',
        display: 'North',
      },
      {
        name: 'south',
        display: 'South',
      },
    ],
    defaultValue: 'north',
    dynamicOptions: {},
    interactive: true,
  },
  sortable: false,
  defaultsort: false,
  type: 'string',
  mandatory: false,
  visible: true,
  calculated: false,
  fieldSource: 'specfield',
}

export const wingFilter: FilterField = {
  header: false,
  name: 'wing',
  display: 'Wing',
  filter: {
    type: 'Select',
    mandatory: false,
    staticOptions: [
      {
        name: 'I',
        display: 'I',
      },
      {
        name: 'J',
        display: 'J',
      },
      {
        name: 'K',
        display: 'K',
      },
      {
        name: 'L',
        display: 'L',
      },
    ],
    defaultValue: 'I',
    dynamicOptions: {},
    interactive: true,
  },
  sortable: false,
  defaultsort: false,
  type: 'string',
  mandatory: false,
  visible: true,
  calculated: false,
  fieldSource: 'specfield',
}

export const granularDateRangeFilter: FilterField = {
  calculated: false,
  defaultsort: false,
  header: false,
  name: 'date',
  display: 'Date',
  sortable: false,
  visible: true,
  type: 'date',
  mandatory: false,
  fieldSource: 'specfield',
  filter: {
    type: 'granulardaterange',
    defaultQuickFilterValue: 'last-three-months',
    defaultValue: '2003-02-01 - 2006-05-04',
    mandatory: true,
    defaultGranularity: 'monthly',
    interactive: true,
  },
}

export const dateRangeFilter: FilterField = {
  calculated: false,
  defaultsort: false,
  header: false,
  name: 'dateInteractive',
  display: 'Date',
  sortable: false,
  visible: true,
  type: 'date',
  mandatory: false,
  fieldSource: 'specfield',
  filter: {
    type: 'daterange',
    defaultValue: '2003-02-01 - 2006-05-04',
    mandatory: true,
    interactive: true,
  },
}

export const dateRangeFilterInteractiveFalse: FilterField = {
  calculated: false,
  defaultsort: false,
  header: false,
  name: 'date',
  display: 'Date',
  sortable: false,
  visible: true,
  type: 'date',
  mandatory: false,
  fieldSource: 'specfield',
  filter: {
    type: 'daterange',
    defaultValue: '2003-02-01 - 2006-05-04',
    mandatory: true,
    interactive: false,
  },
}

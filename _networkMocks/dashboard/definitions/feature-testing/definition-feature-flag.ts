import {
  establishmentIdFilterInteractiveFalse,
  granularDateRangeFilter,
} from '@networkMocks/dashboard/filter-definitions'
import { components } from 'src/dpr/types/api'
import * as BarCharts from '../visualisations/bar/vis-definitions/cols-as-labels'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'test-dashboard-8',
  name: 'Test Dashboard',
  description: 'Test Dashboard used for testing',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Bar charts',
      description: 'Example bar charts',
      visualisations: [BarCharts.dataQualityMetricOneBar],
    },
  ],
  filterFields: [establishmentIdFilterInteractiveFalse, granularDateRangeFilter],
}

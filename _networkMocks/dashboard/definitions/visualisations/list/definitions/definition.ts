import { components } from '../../../../../../src/dpr/types/api'
import { columnValuesAsList } from '../vis-definitions/column-values-as-list'
import { fullDataset } from '../vis-definitions/full-data'
import { dataQualityMetricOne, dataQualityMetricThree, dataQualityMetricTwo } from '../vis-definitions/rows-as-list'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'list-visualisations',
  name: 'List charts dashboard',
  description:
    'This dashboard represents example list visualisations using the default dataset. The dashboard aims to show all the options available to display a list using the default dataset.',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Rows as list',
      description: 'These list examples display the dataset rows as a list',
      visualisations: [dataQualityMetricOne, dataQualityMetricTwo, dataQualityMetricThree],
    },
    {
      id: 'section-2',
      display: 'Column values as list',
      description: 'These list examples display the dataset column values as a list',
      visualisations: [columnValuesAsList],
    },
    {
      id: 'totals-breakdown',
      display: 'Full Dataset',
      visualisations: [fullDataset],
    },
  ],
  filterFields: [],
}

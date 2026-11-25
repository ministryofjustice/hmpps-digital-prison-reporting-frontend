import { components } from 'src/dpr/types/api'
import { fullDatasetHistoric } from '../vis-definitions/full-data'
import {
  dataQualityMetricOneHistoric,
  dataQualityMetricThreeHistoric,
  dataQualityMetricTwoHistoric,
} from '../vis-definitions/historic'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'list-visualisations_historic',
  name: 'List - Historic',
  description:
    'This dashboard represents example list visualidations using the default dataset of historic data. The dashboard aims to show all the options available to display a list using the default dataset',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Rows as list',
      description: 'These list examples display the dataset rows as a list',
      visualisations: [dataQualityMetricOneHistoric, dataQualityMetricTwoHistoric, dataQualityMetricThreeHistoric],
    },
    {
      id: 'totals-breakdown',
      display: 'Full Dataset',
      visualisations: [fullDatasetHistoric],
    },
  ],
  filterFields: [],
}

import { components } from '../../../../../../src/dpr/types/api'
import { fullDataset } from '../../list/vis-definitions/full-data'
import * as LineCharts from '../vis-definitions/defintitions'
import { definition as monthlyDefinition } from './definition-granularity-monthly'
import { definition as annuallyDefinition } from './definition-granularity-yearly'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'line-timeseries-visualisations-daily-dataset',
  name: 'Line-timeseries - Daily dataset',
  description: 'This dashboard represents example line-timeseries visualisations using a daily dataset.',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Line timeseries daily charts',
      visualisations: [
        LineCharts.mockMetricOneLineChartTimeseriesAllEst,
        LineCharts.mockMetricTwoLineChartTimeseriesAllEst,
        LineCharts.mockMetricThreeLineChartTimeseriesAllEst,
      ],
    },
    {
      id: 'totals-breakdown-daily',
      display: 'Daily Dataset',
      visualisations: [fullDataset],
    },
  ],
  childVariants: [monthlyDefinition, annuallyDefinition],
  filterFields: [],
}

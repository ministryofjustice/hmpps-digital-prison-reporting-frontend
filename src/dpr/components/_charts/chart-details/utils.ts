import { components } from '../../../types/api'
import { ChartDetails, ChartMetaData } from '../../../types/Charts'
import { DashboardDataResponse } from '../../../types/Metrics'
import {
  getDateValue,
  getTimestampColumn,
  getTimestampMeasure,
} from '../../../utils/Dashboards/VisualisationDatasetHelper'
import { DashboardVisualisationType } from '../../_dashboards/dashboard-visualisation/types'

export const getChartDetails = (
  chartDefinition: components['schemas']['DashboardVisualisationDefinition'],
  data: DashboardDataResponse[],
  dashboardMetadata: components['schemas']['DashboardDefinition']['metadata'],
  timeseries = false,
): ChartDetails => {
  const { columns } = chartDefinition
  const headlines: ChartMetaData[] = createHeadlines(chartDefinition, data, timeseries)
  const meta: ChartMetaData[] = createMeta(dashboardMetadata)

  const dateColumn = getTimestampColumn(columns)
  const dateData = getDateValue(data, dateColumn)

  if (dateData) {
    const { value } = dateData
    meta.push({
      label: 'Values for',
      value,
    })
  }

  return {
    meta,
    headlines,
  }
}

export const createHeadlines = (
  chartDefinition: components['schemas']['DashboardVisualisationDefinition'],
  data: DashboardDataResponse[],
  timeseries = false,
) => {
  const headlines: ChartMetaData[] = []
  const { columns, type } = chartDefinition

  if (type === DashboardVisualisationType.BOX_PLOT) return headlines

  const { measures } = columns
  const isListChart = !!measures.find(col => col.axis)
  let headline: ChartMetaData | undefined
  let headlineColumn: components['schemas']['DashboardVisualisationColumnDefinition'] | undefined
  let value: number | undefined | string
  let label: string = ''

  if (timeseries) {
    headlineColumn = measures.find(col => col.type !== 'timestamp')

    if (headlineColumn) {
      const { id } = headlineColumn
      const rawValue = data[0][id]?.raw

      const dateColumn = getTimestampMeasure(measures)
      const dateData = getDateValue(data, dateColumn)

      if (dateData) {
        label = dateData.value
      }

      const numericValue = Number(rawValue)
      value = Number.isNaN(numericValue) ? undefined : numericValue

      if (value) {
        headline = {
          label,
          value,
        }
      }
    }
  } else {
    headlineColumn = !isListChart ? measures[0] : measures.find(col => col.axis && col.axis === 'y')

    if (headlineColumn) {
      const { id } = headlineColumn

      const display = headlineColumn.display?.toLowerCase()
      label = display ? `Total ${display}` : 'Total'

      const noData = data.every(d => {
        return d[id]?.raw === undefined || d[id]?.raw === null || d[id]?.raw === ''
      })

      if (noData) {
        value = 'No data'
      } else {
        value = data.reduce((acc: number, d: DashboardDataResponse) => {
          const { raw } = d[id]
          if (raw) {
            return acc + Number(raw)
          }
          return acc
        }, 0)
      }

      headline = {
        label,
        value,
      }
    }
  }

  if (headline) headlines.push(headline)

  return headlines
}

const createMeta = (metadata: components['schemas']['DashboardDefinition']['metadata']): ChartMetaData[] => {
  const meta: ChartMetaData[] = []

  if (metadata.datasource) {
    meta.push({ label: 'Data source', value: metadata.datasource })
  }

  // Temporarily hide owner and author metadata for DPR2-3362

  // if (metadata.owner) {
  //   meta.push({ label: 'Owner', value: metadata.owner })
  // }

  // if (metadata.author) {
  //   meta.push({ label: 'Author', value: metadata.author })
  // }

  return meta
}

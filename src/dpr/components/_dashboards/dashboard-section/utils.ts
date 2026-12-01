import { DashboardParentChildData } from 'src/dpr/utils/TemplateBuilder/ParentChildDataBuilder/types'
import { DashboardDataResponse } from '../../../types/Metrics'
import { components } from '../../../types/api'
import ChartUtils from '../../_charts/utils'
import { PartialDate } from '../../_filters/types'
import DashboardListUtils from '../dashboard-list/utils'
import { DashboardSection, DashboardVisualisation, DashboardVisualisationType } from '../dashboard-visualisation/types'
import { getFeatureFlagVisTypeMap } from '../dashboard-visualisation/utils'
import ScorecardGroupVisualisation from '../scorecard-group/ScorecardGroup'
import ScorecardVisualisation from '../scorecard/Scorecard'
import ScorecardsUtils from '../scorecard/utils'

type DashboardMasterSectionDefinition = components['schemas']['DashboardVisualisationDefinition'] & {
  variantId?: string
}

export const createDashboardSections = (
  dashboardDefinition: components['schemas']['DashboardDefinition'],
  dashboardData: DashboardDataResponse[],
  parentChildData: DashboardParentChildData[],
  query: Record<string, string | string[]>,
  dashboardFeatureFlags: Record<string, boolean>,
  partialDate?: PartialDate,
): DashboardSection[] => {
  return dashboardDefinition.sections.map((section: components['schemas']['DashboardSectionDefinition']) => {
    const { metadata } = dashboardDefinition
    const { id, display: title, description } = section
    const featureFlagVisTypeMap = getFeatureFlagVisTypeMap(dashboardFeatureFlags)

    let hasScorecard = false
    const visualisations: DashboardVisualisation[] = section.visualisations.map(
      (visDefinition: DashboardMasterSectionDefinition) => {
        const { type, variantId, display, description: visDescription, id: visId } = visDefinition
        const isEnabled = featureFlagVisTypeMap[type]

        const parentChildDetails = parentChildData.find(data => data.id === variantId)
        const dashboardDataForVis = parentChildDetails?.data || dashboardData
        const dashboardMetadataForVis = parentChildDetails?.metadata || metadata

        let chartData: DashboardVisualisation['data']
        let dataset: DashboardDataResponse[] = []

        switch (type) {
          case DashboardVisualisationType.LIST:
            chartData = DashboardListUtils.createList(visDefinition, dashboardDataForVis)
            break

          case DashboardVisualisationType.SCORECARD:
            hasScorecard = true
            chartData = new ScorecardVisualisation().withDefinition(visDefinition).withData(dashboardDataForVis).build()
            break

          case DashboardVisualisationType.SCORECARD_GROUP:
            chartData = new ScorecardGroupVisualisation()
              .withDefinition(visDefinition)
              .withData(dashboardDataForVis)
              .build()
            break

          case DashboardVisualisationType.BOX_PLOT:
          case DashboardVisualisationType.BAR:
          case DashboardVisualisationType.LINE:
          case DashboardVisualisationType.DONUT: {
            const chartConfig = ChartUtils.createChart(
              visDefinition,
              dashboardDataForVis,
              type,
              dashboardMetadataForVis,
            )

            chartData = chartConfig?.chartData
            dataset = chartConfig?.dataset ?? []

            break
          }

          case DashboardVisualisationType.MATRIX_TIMESERIES:
          case DashboardVisualisationType.BAR_TIMESERIES:
          case DashboardVisualisationType.LINE_TIMESERIES: {
            const chartConfig = ChartUtils.createTimeseriesCharts(
              visDefinition,
              dashboardDataForVis,
              type,
              dashboardMetadataForVis,
              query,
              partialDate,
            )

            chartData = chartConfig?.chartData
            dataset = chartConfig?.dataset ?? []

            break
          }

          default:
            break
        }

        return {
          id: visId,
          title: display || '',
          description: visDescription || '',
          type,
          data: chartData,
          isEnabled: isEnabled ?? true,
          notFound: parentChildDetails?.notFound,
          dataset,
        }
      },
    )

    if (hasScorecard)
      ScorecardsUtils.mergeScorecardsIntoGroup(
        visualisations,
        featureFlagVisTypeMap[DashboardVisualisationType.SCORECARD_GROUP],
      )

    return { id, title: title || '', description: description || '', visualisations }
  })
}

/**
 * Add variant ID to section
 *
 * @param {components['schemas']['DashboardSectionDefinition']} section
 * @param {string} variantId
 * @return {*}  {components['schemas']['DashboardSectionDefinition']}
 */
export const addVariantIdToSection = (
  section: components['schemas']['DashboardSectionDefinition'],
  variantId: string,
): components['schemas']['DashboardSectionDefinition'] => ({
  ...section,
  visualisations: section.visualisations.map(visualisation => ({
    ...visualisation,
    variantId,
  })),
})

/**
 * Builds a master section collection from a parent dashboard and its child variants.
 *
 * @param {components['schemas']['DashboardDefinition']} definition
 * @return {*}  {components['schemas']['DashboardSectionDefinition'][]}
 */
export const buildMasterSections = (
  // we build add the variant ids here, not from backend?
  definition: components['schemas']['DashboardDefinition'],
): components['schemas']['DashboardSectionDefinition'][] => {
  const parentSections = definition.sections.map(section => addVariantIdToSection(section, definition.id))

  if (!definition.childVariants || definition.childVariants.length === 0) {
    return parentSections
  }

  return definition.childVariants?.reduce(
    (sections, childVariant) =>
      childVariant.sections
        .map(section => addVariantIdToSection(section, childVariant.id))
        .reduce(mergeSection, sections),
    parentSections,
  )
}

/**
 * Merges the sections
 *
 * Rules:
 * - Parent sections are added first and retain their original order.
 * - Child variants are processed in array order.
 * - Child sections are processed in section order within each variant.
 * - If a child section ID matches an existing section ID, its visualisations are appended to that section.
 * - If a child section ID does not exist, the section is appended to the end of the collection.
 * - Visualisation order is preserved as defined in the source section
 *
 * @param {components['schemas']['DashboardSectionDefinition'][]} sections
 * @param {components['schemas']['DashboardSectionDefinition']} section
 * @return {*}
 */
const mergeSection = (
  sections: components['schemas']['DashboardSectionDefinition'][],
  section: components['schemas']['DashboardSectionDefinition'],
) => {
  const existingIndex = sections.findIndex(existing => existing.id === section.id)

  if (existingIndex === -1) {
    return [...sections, section]
  }

  return sections.map((existing, index) =>
    index === existingIndex
      ? {
          ...existing,
          visualisations: [...existing.visualisations, ...section.visualisations],
        }
      : existing,
  )
}

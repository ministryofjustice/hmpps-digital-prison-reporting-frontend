import {
  AuditContext,
  AuditGroup,
  AuditSuggestion,
  DashboardAuditSeverity,
  GroupedAuditSuggestions,
  SectionAuditContext,
  SectionAuditSuggestion,
  VisualAuditContext,
  VisualAuditSuggestion,
} from './types'
import { AuditRules } from './rules/types'
import { ServiceFeatureConfig } from 'src/dpr/types/DprConfig'
import { components } from 'src/dpr/types/api'
import {
  DashboardSection,
  DashboardVisualisationType,
} from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { DashboardDataResponse } from 'src/dpr/types/Metrics'
import { ScorecardGroup } from 'src/dpr/components/_dashboards/scorecard/types'

export default class DashboardAuditService {
  enabled: boolean

  constructor(
    private readonly rules: AuditRules,
    config: ServiceFeatureConfig,
  ) {
    this.enabled = Boolean(config.dashboardAudit)
  }

  audit(
    definition: components['schemas']['DashboardDefinition'],
    sections: DashboardSection[] | undefined,
    dataset: DashboardDataResponse[],
  ) {
    // 1. Transform
    const context = this.buildAuditContext(definition, sections)

    // 2. Audit
    const suggestions = this.auditContext(context, dataset)

    // 3. group by severity
    return this.groupSuggestions(suggestions, context.visuals, context.sections)
  }

  /**
   * Performs the audit of the context
   *
   * @private
   * @param {AuditContext} context
   * @return {*}  {AuditSuggestion[]}
   * @memberof DashboardAuditService
   */
  private auditContext(context: AuditContext, masterDataset: DashboardDataResponse[]): AuditSuggestion[] {
    const { dashboard, visual, dataset, section } = this.rules

    // Run dashboard rules
    const dashboardSuggestions = dashboard.flatMap(rule => rule.audit(context))

    // Run section rules
    const sectionSuggestions = section.flatMap(rule => rule.audit(context))

    // Run visualisation rules
    const { visuals } = context
    const visualSuggestions = visuals.flatMap(visualData =>
      visual
        .filter(rule => rule.supportedTypes.includes(visualData.type) || rule.supportedTypes.length === 0)
        .flatMap(rule => rule.audit(visualData)),
    )

    // Run dataset rules
    const datasetSuggestions = visuals.flatMap(visualData =>
      dataset
        .filter(rule => rule.supportedTypes.includes(visualData.type) || rule.supportedTypes.length === 0)
        .flatMap(rule => rule.audit(visualData, masterDataset)),
    )

    return [...dashboardSuggestions, ...visualSuggestions, ...datasetSuggestions, ...sectionSuggestions]
  }

  /**
   * Builds the audit context from the visualisation definition
   * and the dataset
   *
   * @private
   * @param {components['schemas']['DashboardDefinition']} definition
   * @param {(DashboardSection[] | undefined)} config
   * @return {*}  {AuditContext}
   * @memberof DashboardAuditService
   */
  private buildAuditContext(
    definition: components['schemas']['DashboardDefinition'],
    sections: DashboardSection[] | undefined,
  ): AuditContext {
    const datasets =
      sections?.flatMap(
        section =>
          section.visualisations?.map(vis => ({
            id: vis.id,
            dataset: vis.dataset,
          })) ?? [],
      ) ?? []

    const renderedVisualLookup = this.buildRenderedVisualLookup(sections)

    const visuals: VisualAuditContext[] = definition.sections.flatMap((section, sectionIndex) =>
      section.visualisations.map((vis, visIndex) => {
        const datasetConfig = datasets.find(dataset => dataset.id === vis.id)
        const dataset = datasetConfig?.dataset ?? []

        const renderedVisual = renderedVisualLookup.get(vis.id)
        const renderedAuditKey = renderedVisual?.renderedAuditKey ?? `visual-audit-${sectionIndex}-${visIndex}`
        const renderedAsGroup = renderedVisual?.renderedAsGroup ?? false

        return {
          auditKey: `visual-audit-${sectionIndex}-${visIndex}`,
          renderedAuditKey,
          renderedAsGroup,
          id: vis.id,
          name: vis.display,
          type: vis.type as DashboardVisualisationType,
          definition: vis,
          dataset,
          rowCount: dataset.length,
          columnCount: dataset.length > 0 ? Object.keys(dataset[0]).length : 0,
        }
      }),
    )

    const sectionAuditContexts: SectionAuditContext[] = definition.sections.map((section, index) => ({
      auditKey: `section-audit-${index}`,
      id: section.id,
      name: section.display,
      definition: section,
    }))

    return {
      definition,
      sections: sectionAuditContexts,
      visuals,
    }
  }

  /**
   * Group the suggestions by severity and visual ID
   *
   * @private
   * @param {AuditSuggestion[]} suggestions
   * @return {*}  {GroupedAuditSuggestions}
   * @memberof DashboardAuditService
   */
  private groupSuggestions(
    auditSuggestions: Array<AuditSuggestion | VisualAuditSuggestion | SectionAuditSuggestion>,
    visuals: VisualAuditContext[],
    sections: SectionAuditContext[],
  ): GroupedAuditSuggestions {
    const bySectionKey = this.groupBySectionId(auditSuggestions, sections)

    const byVisualKey = this.groupByVisualId(auditSuggestions, visuals)

    return {
      ...this.groupBySeverity(auditSuggestions),

      byVisualKey,
      bySectionKey,
    }
  }

  /**
   * Groups the audits suggestions by visual so they can be presented next to the relevant chart
   *
   * @private
   * @param {(Array<AuditSuggestion | VisualAuditSuggestion | SectionAuditSuggestion>)} auditSuggestions
   * @param {VisualAuditContext[]} visuals
   * @return {*}  {Record<string, AuditGroup>}
   * @memberof DashboardAuditService
   */
  private groupByVisualId(
    auditSuggestions: Array<AuditSuggestion | VisualAuditSuggestion | SectionAuditSuggestion>,
    visuals: VisualAuditContext[],
  ): Record<string, AuditGroup> {
    const uniqueRenderedVisuals = Object.values(
      visuals.reduce<Record<string, VisualAuditContext>>((acc, visual) => {
        acc[visual.renderedAuditKey] ??= visual

        return acc
      }, {}),
    )

    return uniqueRenderedVisuals.reduce<Record<string, AuditGroup>>((acc, visual) => {
      const visualAudit = auditSuggestions.filter(
        (suggestion): suggestion is VisualAuditSuggestion =>
          'visualAuditKey' in suggestion && suggestion.visualAuditKey === visual.renderedAuditKey,
      )

      acc[visual.renderedAuditKey] = {
        id: visual.id,
        name: visual.renderedAsGroup ? 'Scorecard Group' : visual.definition.display,
        auditKey: visual.renderedAuditKey,

        ...this.groupBySeverity(visualAudit),
      }

      return acc
    }, {})
  }

  /**
   * Groups the Audit suggestions by section so they can be presented next to the relevant chart
   *
   * @private
   * @param {(Array<AuditSuggestion | VisualAuditSuggestion | SectionAuditSuggestion>)} auditSuggestions
   * @param {SectionAuditContext[]} sections
   * @return {*}  {Record<string, AuditGroup>}
   * @memberof DashboardAuditService
   */
  private groupBySectionId(
    auditSuggestions: Array<AuditSuggestion | VisualAuditSuggestion | SectionAuditSuggestion>,
    sections: SectionAuditContext[],
  ): Record<string, AuditGroup> {
    return sections.reduce<Record<string, AuditGroup>>((acc, section) => {
      const sectionAudit = auditSuggestions.filter(
        (suggestion): suggestion is SectionAuditSuggestion =>
          'sectionAuditKey' in suggestion && suggestion.sectionAuditKey === section.auditKey,
      )

      acc[section.auditKey] = {
        id: section.id,
        name: section.name,
        auditKey: section.auditKey,

        ...this.groupBySeverity(sectionAudit),
      }

      return acc
    }, {})
  }

  /**
   * Groups the suggestions by severity
   *
   * @private
   * @template T
   * @param {T[]} audit
   * @return {*}
   * @memberof DashboardAuditService
   */
  private groupBySeverity<T extends AuditSuggestion>(audit: T[]) {
    const errors = audit.filter(suggestion => suggestion.severity === DashboardAuditSeverity.ERROR)

    const warnings = audit.filter(suggestion => suggestion.severity === DashboardAuditSeverity.WARNING)

    const suggestions = audit.filter(suggestion => suggestion.severity === DashboardAuditSeverity.SUGGESTION)

    const info = audit
      .filter(suggestion => suggestion.severity === DashboardAuditSeverity.INFO)
      .filter(
        (suggestion, index, all) =>
          !suggestion.dedupe || all.findIndex(other => other.code === suggestion.code) === index,
      )

    return {
      errors,
      warnings,
      suggestions,
      info,

      errorCount: errors.length,
      warningCount: warnings.length,
      suggestionCount: suggestions.length,
      infoCount: info.length,

      totalCount: audit.length,
    }
  }

  private buildRenderedVisualLookup(sections: DashboardSection[] | undefined): Map<
    string,
    {
      renderedAuditKey: string
      renderedAsGroup: boolean
    }
  > {
    const lookup = new Map()

    sections?.forEach((section, sectionIndex) => {
      section.visualisations?.forEach((visual, visualIndex) => {
        const renderedAuditKey = `visual-audit-${sectionIndex}-${visualIndex}`

        if (visual.type === 'scorecard-group' && this.isScorecardGroupArray(visual.data) && visual.mergedGroup) {
          visual.data.forEach(group =>
            group.scorecards.forEach(scorecard =>
              lookup.set(scorecard.id, {
                renderedAuditKey,
                renderedAsGroup: true,
              }),
            ),
          )

          return
        }

        lookup.set(visual.id, {
          renderedAuditKey,
          renderedAsGroup: false,
        })
      })
    })

    return lookup
  }

  isScorecardGroupArray = (data: unknown): data is ScorecardGroup[] => {
    return Array.isArray(data) && data.every(item => 'scorecards' in item)
  }
}

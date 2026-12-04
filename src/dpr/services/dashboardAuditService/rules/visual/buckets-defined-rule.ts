import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { DashboardAuditSeverity, VisualAuditContext } from '../../types'
import { VisualRule } from './types'

export const bucketsDefinedVisualMetaRule: VisualRule = {
  supportedTypes: [DashboardVisualisationType.MATRIX_TIMESERIES] as DashboardVisualisationType[],

  audit(context: VisualAuditContext) {
    const auditSuggestions = []

    const { options } = context.definition
    if (!options?.buckets) {
      const title = 'No buckets defined'
      const displayRuleDescription = `<p>
  Your chart definition has no custom buckets defined. Therefore this chart is falling back to <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/custom-buckets/#automatic-bucketing">Automatic bucketing</a></p>
<p>
  Consider adding your own bucket thresholds and colours to have more control over how data is represented
</p>
<p>See <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/custom-buckets/">Bucketing docs</a> for more info.</p>`

      auditSuggestions.push({
        code: 'NO_BUCKETS_DEFINED',
        severity: DashboardAuditSeverity.INFO,
        title,
        description: displayRuleDescription,
        visualId: context.id,
        visualTitle: context.name,
        visualAuditKey: context.renderedAuditKey,
        visualType: context.type,
      })
    }

    return auditSuggestions
  },
}

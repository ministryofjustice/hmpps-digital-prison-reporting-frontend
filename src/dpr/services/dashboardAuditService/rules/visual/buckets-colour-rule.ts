import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { DashboardAuditSeverity, VisualAuditContext } from '../../types'
import { VisualRule } from './types'

export const bucketsColourVisualMetaRule: VisualRule = {
  supportedTypes: [] as DashboardVisualisationType[],

  audit(context: VisualAuditContext) {
    const auditSuggestions = []

    const { options } = context.definition
    if (options?.buckets) {
      const title = 'Accessible colours'
      const displayRuleDescription = `<p>
  When defining bucket colours, choose colours that are easy to distinguish for
  all users, including people with colour vision deficiencies. Avoid relying on
  colour alone to communicate meaning, particularly where colours are similar in
  hue or brightness.
</p>
<p>
  Where possible, use colours with sufficient contrast and consider using
  well-established accessible colour palettes. This can help ensure that bucket
  ranges remain clear and understandable across different devices and user
  needs.
</p>
<p>See <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/custom-buckets/">Bucketing docs</a> for more info.</p>`

      auditSuggestions.push({
        code: 'ACCESSIBLE_COLOURS_INFO',
        severity: DashboardAuditSeverity.INFO,
        title,
        description: displayRuleDescription,
        visualId: context.id,
        visualTitle: context.name,
        visualAuditKey: context.renderedAuditKey,
        renderedAsGroup: context.renderedAsGroup,
        dedupe: true,
      })
    }

    return auditSuggestions
  },
}

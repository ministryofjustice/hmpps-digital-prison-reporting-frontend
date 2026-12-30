import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { DashboardAuditSeverity, VisualAuditContext } from '../../types'
import { VisualRule } from './types'

export const columnsCountVisualMetaRule: VisualRule = {
  supportedTypes: [DashboardVisualisationType.LIST],

  audit(context: VisualAuditContext) {
    const auditSuggestions = []

    const COLUMNS_LIMIT = 6

    const { columns } = context.definition
    if (columns.measures.length > COLUMNS_LIMIT) {
      const title = 'List contains a large number of columns'
      const displayRuleDescription = `<p>This list contains a large number of columns. Lists with many columns often require horizontal scrolling, which can make data more difficult to read, compare and navigate.</p>
<p>Consider reducing the number of columns shown, grouping related information, or splitting the data across multiple lists where appropriate.</p>
<p>See <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/list/">List visualisation docs</a> for more info.</p>`

      auditSuggestions.push({
        code: 'HIGH_COLUMN_COUNT',
        severity: DashboardAuditSeverity.SUGGESTION,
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

import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'
import { DashboardAuditSeverity, VisualAuditContext } from '../../types'
import { VisualRule } from './types'

export const bucketsDataVisualMetaRule: VisualRule = {
  supportedTypes: [] as DashboardVisualisationType[],

  audit(context: VisualAuditContext) {
    const auditSuggestions = []

    const { options } = context.definition
    if (options?.buckets) {
      const { buckets } = options

      // overlapping rule
      const sortedBuckets = [...buckets].sort(
        (a, b) => (a.min ?? Number.NEGATIVE_INFINITY) - (b.min ?? Number.NEGATIVE_INFINITY),
      )

      const overlaps = sortedBuckets.slice(1).some((bucket, index) => {
        const previous = sortedBuckets[index]

        return (bucket.min ?? Number.NEGATIVE_INFINITY) < (previous.max ?? Number.POSITIVE_INFINITY)
      })

      // gaps rule
      const gaps = sortedBuckets.slice(1).some((bucket, index) => {
        const previous = sortedBuckets[index]

        if (previous.max == null || bucket.min == null) {
          return false
        }

        return bucket.min !== previous.max + 1
      })

      // invalid range rule
      const invalidRange = sortedBuckets.some(
        bucket => bucket.min != null && bucket.max != null && bucket.min > bucket.max,
      )

      if (gaps) {
        const title = 'Gaps detected in bucket definition'
        const displayRuleDescription = `<p>
  The buckets you have defined contain gaps. This means some values may fall
  between two buckets and be misrepresented in the chart.
</p>
<p>
  If this is intentional, you can ignore this message. Otherwise, review your
  bucket definitions and remove any gaps.
</p>
<p>See <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/custom-buckets/">Bucketing docs</a> for more info.</p>`

        auditSuggestions.push({
          code: 'GAPS_IN_BUCKETS',
          severity: DashboardAuditSeverity.WARNING,
          title,
          description: displayRuleDescription,
          visualId: context.id,
          visualTitle: context.name,
          visualAuditKey: context.renderedAuditKey,
          renderedAsGroup: context.renderedAsGroup,
          visualType: context.type,
        })
      }

      if (overlaps) {
        const title = 'Overlapping buckets detected'

        const displayRuleDescription = `<p>
  The bucket ranges overlap. This means some values may fall into more than one
  bucket, which can lead to ambiguous or unexpected chart behaviour.
</p>
<p>
  Review your bucket definitions and ensure that each range starts where the
  previous range ends.
</p>
<p>See <a target="_blank" href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/dashboards/visualisations/custom-buckets/">Bucketing docs</a> for more info.</p>
`
        auditSuggestions.push({
          code: 'OVERLAPS_IN_BUCKETS',
          severity: DashboardAuditSeverity.ERROR,
          title,
          description: displayRuleDescription,
          visualId: context.id,
          visualTitle: context.name,
          visualAuditKey: context.renderedAuditKey,
          renderedAsGroup: context.renderedAsGroup,
        })
      }

      if (invalidRange) {
        const title = 'Invalid range in buckets'
        const displayRuleDescription = `<p>
  One or more bucket ranges are invalid because the minimum value is greater
  than the maximum value. Values cannot be assigned to a bucket with an invalid
  range.
</p>

<p>
  Review your bucket definitions and ensure that the minimum value is less than
  or equal to the maximum value for each bucket.
</p>`
        auditSuggestions.push({
          code: 'INVALID_RANGE_IN_BUCKETS',
          severity: DashboardAuditSeverity.ERROR,
          title,
          description: displayRuleDescription,
          visualId: context.id,
          visualTitle: context.name,
          visualAuditKey: context.renderedAuditKey,
          renderedAsGroup: context.renderedAsGroup,
        })
      }
    }

    return auditSuggestions
  },
}

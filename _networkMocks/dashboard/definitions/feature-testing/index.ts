import { definition as definitionFeatureFlag } from './definition-feature-flag'
import { definition as definitionWithLinks } from './definition-links'
import {
  childDashboardOneDefinition,
  childDashboardTwoDefinition,
  parentChildDashboardDefinition,
} from './definition-parent-child'
import { definition as definitionSync } from './definition-sync'
import { definition as definitionAudit } from './definition-audit'
import { definition as definitionAuditBar } from './definition-audit-bar'
import { definition as definitionAuditDoughnut } from './definition-audit-doughnut'
import { definition as definitionAuditLine } from './definition-audit-line'
import { definition as definitionAuditMatrix } from './definition-audit-matrix'
import { definition as definitionAuditList } from './definition-audit-list'
import { definition as definitionAuditScorecard } from './definition-audit-scorecard'
import { definition as definitionAuditScorecardGroup } from './definition-audit-scorecard-group'
import {
  definition as definitionAuditLineTimeseries,
  childDefinition1 as definitionAuditLineTimeseriesChild1,
  childDefinition2 as definitionAuditLineTimeseriesChild2,
} from './definition-audit-line-timeseries'

export const allFeatureTestingDefinitions = {
  definitionSync,
  definitionFeatureFlag,
  definitionWithLinks,
  parentChildDashboardDefinition,
  childDashboardOneDefinition,
  childDashboardTwoDefinition,
  definitionAudit,
  definitionAuditBar,
  definitionAuditDoughnut,
  definitionAuditMatrix,
  definitionAuditList,
  definitionAuditScorecard,
  definitionAuditScorecardGroup,
  definitionAuditLine,
  definitionAuditLineTimeseries,
  definitionAuditLineTimeseriesChild1,
  definitionAuditLineTimeseriesChild2,
}

export const featureTestingIds = [...Object.values(allFeatureTestingDefinitions)].map(feature => feature.id)

import { definition as definitionFeatureFlag } from './definition-feature-flag'
import { definition as definitionWithLinks } from './definition-links'
import {
  childDashboardOneDefinition,
  childDashboardTwoDefinition,
  parentChildDashboardDefinition,
} from './definition-parent-child'
import { definition as definitionSync } from './definition-sync'
import { definition as definitionAudit } from './auditing/definition-audit'
import { definition as definitionAuditBar } from './auditing/definition-audit-bar'
import { definition as definitionAuditDoughnut } from './auditing/definition-audit-doughnut'
import { definition as definitionAuditLine } from './auditing/definition-audit-line'
import { definition as definitionAuditMatrix } from './auditing/definition-audit-matrix'
import { definition as definitionAuditList } from './auditing/definition-audit-list'
import { definition as definitionAuditScorecard } from './auditing/definition-audit-scorecard'
import { definition as definitionAuditScorecardGroup } from './auditing/definition-audit-scorecard-group'
import {
  definition as definitionAuditLineTimeseries,
  childDefinition1 as definitionAuditLineTimeseriesChild1,
  childDefinition2 as definitionAuditLineTimeseriesChild2,
} from './auditing/definition-audit-line-timeseries'

import {
  definition as definitionParentFilters,
  childDefinition1 as definitionChild1Filters,
  childDefinition2 as definitionChild2Filters,
} from './filtering/definition-parent-child-filters'

import {
  definition as definitionParentGlobalFilters,
  childDefinition1 as definitionChild1GlobalFilters,
  childDefinition2 as definitionChild2GlobalFilters,
  childDefinition3 as definitionChild3GlobalFilters,
} from './filtering/definition-parent-child-filters-global'

import {
  definitionPreFiltersOnly as definitionParentGlobalPreFiltersFail,
  definitionInteractiveOnly as definitionParentGlobalInteractiveFiltersFail,
  childDefinitionInteractive as definitionChildGlobalInteractiveFiltersFail,
  childDefinition as definitionChildGlobalPreFiltersFail,
} from './filtering/definition-parent-child-filters-global-fail'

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
  definitionParentFilters,
  definitionChild1Filters,
  definitionChild2Filters,
  definitionParentGlobalFilters,
  definitionChild1GlobalFilters,
  definitionChild2GlobalFilters,
  definitionChild3GlobalFilters,
  definitionParentGlobalPreFiltersFail,
  definitionParentGlobalInteractiveFiltersFail,
  definitionChildGlobalInteractiveFiltersFail,
  definitionChildGlobalPreFiltersFail,
}

export const featureTestingIds = [...Object.values(allFeatureTestingDefinitions)].map(feature => feature.id)

import { reportIdRegex, setupSimpleFailedMock, setupSimpleMock } from '@networkMocks/generateNetworkMock'

import { RequestStatus } from 'src/dpr/types/UserReports'
import { definition as definitionFeatureFlag } from './definition-feature-flag'
import { definition as definitionWithLinks } from './definition-links'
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

import {
  childDashboardOneDefinition,
  childDashboardTwoDefinition,
  parentChildDashboardDefinition,
} from './definition-parent-child'
import { definition as syncDefinition } from './definition-sync'
import { defaultDataSet } from '../../data/default-data/data'

const productId = 'feature-testing'

export const syncDashboardMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${syncDefinition.id}`,
  syncDefinition,
)

export const featureFlagDashboardMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionFeatureFlag.id}`,
  definitionFeatureFlag,
)

export const dashboardWithLinksMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionWithLinks.id}`,
  definitionWithLinks,
)

export const dashboardAuditMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAudit.id}`,
  definitionAudit,
)

export const dashboardAuditBarMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditBar.id}`,
  definitionAuditBar,
)

export const dashboardAuditDoughnutMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditDoughnut.id}`,
  definitionAuditDoughnut,
)

export const dashboardAuditMatrixMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditMatrix.id}`,
  definitionAuditMatrix,
)

export const dashboardAuditListMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditList.id}`,
  definitionAuditList,
)

export const dashboardAuditScorecardMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditScorecard.id}`,
  definitionAuditScorecard,
)

export const dashboardAuditScorecardGroupMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditScorecardGroup.id}`,
  definitionAuditScorecardGroup,
)

export const dashboardAuditLineMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditLine.id}`,
  definitionAuditLine,
)

export const dashboardAuditLineTimeseriesMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditLineTimeseries.id}`,
  definitionAuditLineTimeseries,
)

export const dashboardAuditLineTimeseriesChild1Mock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditLineTimeseriesChild1.id}`,
  definitionAuditLineTimeseriesChild1,
)

export const dashboardAuditLineTimeseriesChild2Mock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionAuditLineTimeseriesChild2.id}`,
  definitionAuditLineTimeseriesChild2,
)

export const dashboardParentFiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionParentFilters.id}`,
  definitionParentFilters,
)

export const dashboardChild1FiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChild1Filters.id}`,
  definitionChild1Filters,
)

export const dashboardChild2FiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChild2Filters.id}`,
  definitionChild2Filters,
)

export const dashboardParentGlobalFiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionParentGlobalFilters.id}`,
  definitionParentGlobalFilters,
)

export const dashboardChild1GlobalFiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChild1GlobalFilters.id}`,
  definitionChild1GlobalFilters,
)

export const dashboardChild2GlobalFiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChild2GlobalFilters.id}`,
  definitionChild2GlobalFilters,
)

export const dashboardChild3GlobalFiltersMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChild3GlobalFilters.id}`,
  definitionChild3GlobalFilters,
)

export const dashboardParentGlobalPreFiltersFailMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionParentGlobalPreFiltersFail.id}`,
  definitionParentGlobalPreFiltersFail,
)

export const dashboardParentGlobalIntFiltersFailMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionParentGlobalInteractiveFiltersFail.id}`,
  definitionParentGlobalInteractiveFiltersFail,
)

export const dashboardChildGlobalPreFiltersFailMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChildGlobalPreFiltersFail.id}`,
  definitionChildGlobalPreFiltersFail,
)

export const dashboardChildGlobalIntFiltersFailMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${definitionChildGlobalInteractiveFiltersFail.id}`,
  definitionChildGlobalInteractiveFiltersFail,
)

// PARENT CHILD DASHBOARDS

export const dashboardWithParentChildMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${parentChildDashboardDefinition.id}`,
  parentChildDashboardDefinition,
)

export const dashboardWithChildOneMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${childDashboardOneDefinition.id}`,
  childDashboardOneDefinition,
)

export const dashboardWithChildTwoMock = setupSimpleMock(
  `/definitions/${productId}/dashboards/${childDashboardTwoDefinition.id}`,
  childDashboardTwoDefinition,
)

// status
export const parentChildDashboardStatusParentFinishedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-parent-dashboard/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FINISHED,
  },
)

export const parentChildDashboardStatusParentFailedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-parent-dashboard/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FAILED,
  },
)

export const parentChildDashboardStatusChild1FinishedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-1/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FINISHED,
  },
)

export const parentChildDashboardStatusChild1FailedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-1/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FAILED,
  },
)

export const parentChildDashboardStatusChild2FinishedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-2/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FINISHED,
  },
)

export const parentChildDashboardStatusChild2FailedMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-2/statements/exId_${reportIdRegex}/status`,
  {
    status: RequestStatus.FAILED,
  },
)

// results
export const dashboardResultParenChildParentMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-parent-dashboard/tables/tblId_${reportIdRegex}/result`,
  defaultDataSet,
)

export const dashboardResultParenChildParentNoDataMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-parent-dashboard/tables/tblId_${reportIdRegex}/result`,
  [],
)

export const dashboardResultParenChildParent404Mock = setupSimpleFailedMock(
  `/reports/feature-testing/dashboards/test-parent-dashboard/tables/tblId_${reportIdRegex}/result`,
  404,
  {
    userMessage: 'The stored report or dashboard was not found.',
    developerMessage: 'PreparedStatementCallback; uncategorized SQLException for SQL XYZ Entity Not Found',
  },
)

export const dashboardResultParenChildChild1Mock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-1/tables/tblId_${reportIdRegex}/result`,
  defaultDataSet,
)

export const dashboardResultParenChildChild1NoDataMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-1/tables/tblId_${reportIdRegex}/result`,
  [],
)

export const dashboardResultParenChildChild1404Mock = setupSimpleFailedMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-1/tables/tblId_${reportIdRegex}/result`,
  404,
  {
    userMessage: 'The stored report or dashboard was not found.',
    developerMessage: 'PreparedStatementCallback; uncategorized SQLException for SQL XYZ Entity Not Found',
  },
)

export const dashboardResultParenChildChild2Mock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-2/tables/tblId_${reportIdRegex}/result`,
  defaultDataSet,
)

export const dashboardResultParenChildChild2NoDataMock = setupSimpleMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-2/tables/tblId_${reportIdRegex}/result`,
  [],
)

export const dashboardResultParenChildChild2404Mock = setupSimpleFailedMock(
  `/reports/feature-testing/dashboards/test-child-dashboard-2/tables/tblId_${reportIdRegex}/result`,
  404,
  {
    userMessage: 'The stored report or dashboard was not found.',
    developerMessage: 'PreparedStatementCallback; uncategorized SQLException for SQL XYZ Entity Not Found',
  },
)

export const mocks = [
  syncDashboardMock,
  featureFlagDashboardMock,
  dashboardWithLinksMock,
  dashboardWithParentChildMock,
  dashboardWithChildOneMock,
  dashboardWithChildTwoMock,
  dashboardAuditMock,
]

import { buildMasterSections } from 'src/dpr/components/_dashboards/dashboard-section/utils'
import { getAllDefinitionsForReport } from 'src/dpr/utils/definitionUtils'
import type { AsyncReportUtilsParams } from '../../../../../types/AsyncReportUtils'

import type { RequestedReport } from '../../../../../types/UserReports'
import { LoadType } from '../../../../../types/UserReports'
import type { components } from '../../../../../types/api'

import Dashboard from '../../../../../components/_dashboards/Dashboard'

import { validateDashboardVisualisations } from '../../../../../components/_dashboards/dashboard-visualisation/utils'
import LocalsHelper from '../../../../../utils/localsHelper'
import { getMyReport } from '../../../my-reports/utils'
import { updateLastViewedAsync } from '../../utils'
import DashboardSchema from './validate'

export const renderDashboard = async ({ req, res, services }: AsyncReportUtilsParams) => {
  const { token, dprUser } = LocalsHelper.getValues(res)
  const { id, tableId, reportId } = <{ id: string; tableId: string; reportId: string }>req.params

  const requestData: RequestedReport | undefined = await getMyReport(
    { tableId },
    'requestedReports',
    services,
    dprUser.id,
  )

  // get pre-filter query data required by getDefinition
  const queryData = requestData?.query?.data

  const { variantDefinition, variantSummary } = await getAllDefinitionsForReport(
    res,
    services,
    reportId,
    id,
    token,
    queryData,
  )

  const definition = variantDefinition as components['schemas']['DashboardDefinition']

  // Validate definition
  DashboardSchema.DashboardSchema.parse(definition)

  // build master definition
  const { childVariants } = definition
  const masterDefinition = { ...definition }

  if (childVariants?.length) {
    masterDefinition.sections = buildMasterSections(definition)
    // masterDefinition.filterFields = getParentChildFilters(definition)
  }

  // validate visualisations
  await validateDashboardVisualisations(masterDefinition)

  // console.log(JSON.stringify(masterDefinition, null, 2))

  // Create the report config
  const reportConfig = await new Dashboard(
    services,
    res,
    req,
    masterDefinition,
    variantSummary,
    LoadType.ASYNC,
    requestData,
  ).build()

  const { dashboardConfig } = reportConfig
  if (dashboardConfig && dashboardConfig.sections?.length && requestData && Object.keys(requestData).length) {
    // Save the data to redis
    await updateLastViewedAsync(req, res, services, requestData, dprUser.id, dashboardConfig.fields || [])
  }

  return reportConfig
}

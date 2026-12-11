import { Request } from 'express'

import type { ParsedQs } from 'qs'
import { ReportType, RequestStatus } from '../../../types/UserReports'
import { DashboardService, ReportingService } from '../../../services'
import { AsyncReportUtilsParams } from '../../../types/AsyncReportUtils'
import LocalsHelper from '../../../utils/localsHelper'
import { QueryData } from 'src/dpr/components/_async/async-filters-form/types'
import { buildQuerySummary } from 'src/dpr/components/_async/request-details/utils'
import { components } from 'src/dpr/types/api'
import ReportQuery from 'src/dpr/types/ReportQuery'
import { Services } from 'src/dpr/types/Services'
import { InteractiveQueryStrings, qsToQueryObject } from 'src/dpr/utils/queryMappers'
import { setActiveJourneySortSearch, getActiveJourneyValue } from 'src/dpr/utils/sessionHelper'
import { ChildReportExecutionData } from 'src/dpr/types/ExecutionData'
import { RequestedReportBuilder } from '../my-reports/requested-reports/builder'
import { joinQueryStrings } from 'src/dpr/utils/urlHelper'
import { getDashboardRequestDataFromRequestQuery, getReportRequestDataFromRequestQuery } from './internal/utils'
import { getDashboardRequestDataFromRequestBody, getReportRequestDataFromRequestBody } from './filters/utils'
import {
  RequestDashboardParams,
  RequestProductParams,
  RequestProductResult,
  RequestReportParams,
  UpdateStoreParams,
} from './types'
import { ReportData } from '../my-reports/builder'

export const cancelRequest = async ({ req, res, services }: AsyncReportUtilsParams) => {
  const { token, dprUser } = LocalsHelper.getValues(res)
  const { reportId, id, executionId, type } = req.params

  let service: ReportingService | DashboardService = services.reportingService
  if (type === ReportType.REPORT) service = services.reportingService
  if (type === ReportType.DASHBOARD) service = services.dashboardService

  const response = await service.cancelAsyncRequest(token, reportId as string, id as string, executionId as string)

  if (response && response['cancellationSucceeded']) {
    await services.requestedReportService.updateStatus(executionId as string, dprUser.id, RequestStatus.ABORTED)
  }
}

/**
 * Sends the request for the async report
 *
 * @param {AsyncReportUtilsParams} { req, res, services }
 * @return {*}
 */
export const request = async ({ req, res, services, internal = false }: AsyncReportUtilsParams) => {
  const { token } = LocalsHelper.getValues(res)
  const requestArgs = { req, token }

  const requestData = await requestProduct({
    ...requestArgs,
    services,
    internal,
  })

  const { executionData } = requestData

  if (executionData.executionId && executionData.tableId) {
    await updateStore({
      req,
      res,
      services,
      ...requestData,
    })
  } else {
    throw new Error('No execution data returned')
  }

  return executionData
}

/**
 * Request the product by type
 *
 * @param {RequestProductParams} {
 *   req,
 *   token,
 *   services,
 *   internal = false,
 * }
 * @return {*}  {Promise<RequestProductResult>}
 */
const requestProduct = async ({
  req,
  token,
  services,
  internal = false,
}: RequestProductParams): Promise<RequestProductResult> => {
  const type = internal ? (req.params as { type: ReportType }).type : (req.body as { type: ReportType }).type

  switch (type) {
    case ReportType.REPORT:
      return internal
        ? requestReport(await getReportRequestDataFromRequestQuery(req, token, services), req, token, services)
        : requestReport(await getReportRequestDataFromRequestBody(req, token, services), req, token, services)

    case ReportType.DASHBOARD:
      return internal
        ? requestDashboard(await getDashboardRequestDataFromRequestQuery(req, token, services), req, token, services)
        : requestDashboard(await getDashboardRequestDataFromRequestBody(req, token, services), req, token, services)

    default:
      throw new Error(`Unsupported report type: ${type}`)
  }
}

/**
 * Updates the store with the request details
 *
 * @param {UpdateStoreParams} {
 *   req,
 *   res,
 *   services,
 *   queryData,
 *   interactiveQueryData,
 *   executionData,
 *   childExecutionData,
 *   reportMeta,
 *   internalRequestId,
 * }
 * @return {*}  {Promise<void>}
 */
const updateStore = async ({
  req,
  res,
  services,
  queryData,
  interactiveQueryData,
  executionData,
  childExecutionData,
  reportMeta,
  internalRequestId,
}: UpdateStoreParams): Promise<void> => {
  const { dprUser } = LocalsHelper.getValues(res)

  const requestedReportDataBuilder = new RequestedReportBuilder(req, res)
    .withReportMetaData(reportMeta)
    .withExecutionData(executionData)
    .withChildExecutionData(childExecutionData)
    .withQueryData(queryData)
    .withInteractiveQuery(interactiveQueryData)

  if (internalRequestId) {
    requestedReportDataBuilder.withInternalRequestId(internalRequestId)
  }

  const requestedReportData = requestedReportDataBuilder.build()

  if (!requestedReportData) {
    return
  }

  await services.requestedReportService.addReport(dprUser.id, requestedReportData)

  const removedExecutionIds = await services.requestedReportService.removeDuplicateRequestedReports(dprUser.id)

  if (!removedExecutionIds.length) {
    return
  }

  await services.recentlyViewedService.removeSupersededViewedReports(removedExecutionIds, dprUser.id)
}

/**
 * Request the report - get the execution data
 *
 * @param {RequestReportParams} {
 *     reportId,
 *     id,
 *     queryParams,
 *     sortData,
 *     querySummary,
 *     filterData,
 *     fields,
 *     definition,
 *     schedule,
 *     internalRequestId,
 *     interactiveQueryStrings,
 *   }
 * @param {Request} req
 * @param {string} token
 * @param {Services} services
 * @return {*}  {Promise<RequestProductResult>}
 */
const requestReport = async (
  {
    reportId,
    id,
    queryParams,
    sortData,
    querySummary,
    filterData,
    fields,
    definition,
    schedule,
    internalRequestId,
    interactiveQueryStrings,
  }: RequestReportParams,
  req: Request,
  token: string,
  services: Services,
): Promise<RequestProductResult> => {
  const reportMeta: ReportData = {
    type: ReportType.REPORT,
    reportId,
    id,
    description: definition.variant.description ?? definition.description ?? '',
    name: definition.variant.name,
    reportName: definition.name,
    ...(schedule && { schedule }),
  }

  const childVariants = definition.variant.childVariants ?? []

  const query = new ReportQuery({
    fields,
    queryParams,
    reportType: ReportType.REPORT,
  }).toRecordWithFilterPrefix(true) as Record<string, string>

  const requestResponse = await services.reportingService.requestAsyncReport(token, reportId, id, {
    ...query,
  })

  const { executionId, tableId } = requestResponse

  if (!executionId || !tableId) {
    throw new Error('Execution of report request failed - no execution data returned')
  }

  const executionData = {
    executionId,
    tableId,
  }

  setActiveJourneySortSearch(req, { reportId, id, tableId }, sortData)

  const queryData = {
    querySummary,
    filterData,
    query,
    ...(sortData && { sortData }),
  }

  const interactiveQueryData = getInteractiveQueryData(req, id, reportId, fields, interactiveQueryStrings)

  const childExecutionData = await requestChildVariants(
    childVariants,
    services,
    ReportType.REPORT,
    token,
    reportId,
    queryData.query,
  )

  return {
    reportMeta,
    executionData,
    childExecutionData,
    queryData,
    interactiveQueryData,
    internalRequestId,
  }
}

/**
 * Request the child variants
 *
 * @param {(Array<components['schemas']['ChildVariantDefinition']>
 *     | Array<components['schemas']['DashboardDefinition']>)} childVariants
 * @param {Services} services
 * @param {ReportType} reportType
 * @param {string} token
 * @param {string} reportId
 * @param {SetQueryFromFiltersResult} [queryData]
 * @return {*}  {Promise<Array<ChildReportExecutionData>>}
 */
const requestChildVariants = async (
  childVariants:
    Array<components['schemas']['ChildVariantDefinition']> | Array<components['schemas']['DashboardDefinition']>,
  services: Services,
  reportType: ReportType,
  token: string,
  reportId: string,
  childQueryParams:
    { variantId: string; query: Record<string, string> | ParsedQs }[] | Record<string, string> | undefined,
): Promise<Array<ChildReportExecutionData>> => {
  const results: Array<ChildReportExecutionData | null> = await Promise.all(
    childVariants.map(async childVariant => {
      const queryParams = Array.isArray(childQueryParams)
        ? ((childQueryParams.find(params => params.variantId === childVariant.id)?.query as Record<string, string>) ??
          {})
        : (childQueryParams ?? {})

      const fields: components['schemas']['FieldDefinition'][] =
        reportType === ReportType.DASHBOARD
          ? ((<components['schemas']['DashboardDefinition']>childVariant).filterFields ?? [])
          : ((<components['schemas']['ChildVariantDefinition']>childVariant).specification?.fields ?? [])

      const query = new ReportQuery({
        fields,
        queryParams,
        reportType,
      }).toRecordWithFilterPrefix(true) as Record<string, string>

      const response =
        reportType === ReportType.DASHBOARD
          ? await services.dashboardService.requestAsyncDashboard(token, reportId, childVariant.id, query)
          : await services.reportingService.requestAsyncReport(token, reportId, childVariant.id, query)

      const { executionId, tableId } = response

      if (!executionId || !tableId) {
        if (reportType === ReportType.DASHBOARD) {
          return null
        }

        throw new Error('requestChildVariants: No executionId or tableId in response')
      }

      return {
        executionId,
        tableId,
        variantId: childVariant.id,
      }
    }),
  )

  return results.filter((result): result is ChildReportExecutionData => result !== null)
}

/**
 * Sets the interactive query data
 *
 * If there is are interactive query strings in the request
 * use those in place the defaults.
 *
 * @param {Request} req
 * @param {string} id
 * @param {string} reportId
 * @param {components['schemas']['FieldDefinition'][]} fields
 * @param {InteractiveQueryStrings} [interactiveQueryStrings]
 * @return {*}
 */
const getInteractiveQueryData = (
  req: Request,
  id: string,
  reportId: string,
  fields: components['schemas']['FieldDefinition'][],
  interactiveQueryStrings?: InteractiveQueryStrings,
) => {
  const args = { id, reportId }
  const interactiveDefaultFiltersSearch = getActiveJourneyValue(req, args, 'interactiveDefaultFiltersSearch')
  const interactiveDefaultColumnsSearch = getActiveJourneyValue(req, args, 'defaultColumnsSearch')

  const filtersSearch = interactiveQueryStrings?.filters || interactiveDefaultFiltersSearch
  const columnsSearch = interactiveQueryStrings?.columns || interactiveDefaultColumnsSearch

  const newFiltersSearch = joinQueryStrings(filtersSearch, columnsSearch, interactiveQueryStrings?.pagination)

  let interactiveQueryData: QueryData | undefined

  if (newFiltersSearch) {
    const interactiveQueryObject = qsToQueryObject(newFiltersSearch)
    const interactiveQuerySummary = buildQuerySummary(interactiveQueryObject, fields)

    interactiveQueryData = {
      query: interactiveQueryObject,
      querySummary: interactiveQuerySummary,
    }
  }

  return interactiveQueryData
}

/**
 * Request the dashboard - get the execution data
 *
 * @param {RequestDashboardParams} {
 *     reportId,
 *     id,
 *     fields,
 *     childVariants,
 *     queryParams,
 *     querySummary,
 *     filterData,
 *     definition,
 *     internalRequestId,
 *     interactiveQueryStrings,
 *   }
 * @param {Request} req
 * @param {string} token
 * @param {Services} services
 * @return {*}  {Promise<RequestProductResult>}
 */
const requestDashboard = async (
  {
    reportId,
    id,
    fields,
    childVariants,
    queryParams,
    querySummary,
    childQueryParams,
    filterData,
    definition,
    internalRequestId,
    interactiveQueryStrings,
  }: RequestDashboardParams,
  req: Request,
  token: string,
  services: Services,
): Promise<RequestProductResult> => {
  const reportMeta: ReportData = {
    type: ReportType.DASHBOARD,
    reportId,
    id,
    description: definition.description ?? '',
    name: definition.name,
    reportName: definition.name,
  }

  // Main query / parent query
  const query = new ReportQuery({
    fields,
    queryParams,
    reportType: ReportType.DASHBOARD,
  }).toRecordWithFilterPrefix(true) as Record<string, string>

  const requestResponse = await services.dashboardService.requestAsyncDashboard(token, reportId, id, {
    ...query,
  })

  const { executionId, tableId } = requestResponse

  if (!executionId || !tableId) {
    throw new Error('Execution of report request failed - no execution data returned')
  }

  const executionData = {
    executionId,
    tableId,
  }

  const queryData = {
    querySummary,
    filterData,
    query,
  }

  const interactiveQueryData = getInteractiveQueryData(req, id, reportId, fields, interactiveQueryStrings)

  const childExecutionData = await requestChildVariants(
    childVariants,
    services,
    ReportType.DASHBOARD,
    token,
    reportId,
    childQueryParams,
  )

  return {
    reportMeta,
    executionData,
    childExecutionData,
    queryData,
    interactiveQueryData,
    internalRequestId,
  }
}

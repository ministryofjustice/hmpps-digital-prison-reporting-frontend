import { Request, Response } from 'express'
import { Services } from 'src/dpr/types/Services'
import { ReportType, RequestStatus } from 'src/dpr/types/UserReports'
import { getDefinitionByType, getFields } from 'src/dpr/utils/definitionUtils'
import {
  getChildQueryParams,
  getInteractiveQueryStringRequest,
  getParentParams,
  getPrerequestQueryRequest,
  qsToQueryObject,
} from 'src/dpr/utils/queryMappers'
import { getActiveJourneyValue } from 'src/dpr/utils/sessionHelper'
import { buildFilterData, buildSortData } from 'src/dpr/components/_async/async-filters-form/utils'
import { buildQuerySummary } from 'src/dpr/components/_async/request-details/utils'
import { components } from 'src/dpr/types/api'
import { FilterFieldWithVariant } from 'src/dpr/components/_dashboards/dashboard-filters/utils'

/**
 * Checks whether an internal request exists in state for the current internal request
 *
 * @param {Request} req
 * @param {Response} res
 * @param {Services} services
 * @return {*}
 */
export const checkStoreForValidInternalRequestState = async (req: Request, res: Response, services: Services) => {
  const userId = res.locals['dprUser'].id
  const { internalRequestId } = req.params as { internalRequestId: string }

  // check if report exists in recently viewed reports
  const existingReport = await services.recentlyViewedService.getReportByInternalRequestId(internalRequestId, userId)

  if (!existingReport) return undefined

  // Report exists in state - check its status is not expired - otherwise return undefined
  if (existingReport.status !== RequestStatus.READY) return undefined

  return existingReport
}

/**
 * Extracts the relevant report meta from the request to make an internal request
 *
 * @param {Request} req
 * @param {string} token
 * @param {Services} services
 * @return {*}
 */
export const getReportRequestDataFromRequestQuery = async (req: Request, token: string, services: Services) => {
  const { reportId, id, internalRequestId } = req.params as { reportId: string; id: string; internalRequestId: string }
  const { query } = req

  const definition = await services.reportingService.getDefinition(token, reportId, id)
  const fields = getFields(definition)

  const definitionSummary = await services.reportingService.getDefinitionSummary(token, reportId)
  const variantSummary = definitionSummary.variants.find(v => v.id === id)
  const schedule = variantSummary?.schedule

  // Pre-filters params
  const queryParams = getQueryParamsForRequest(req, reportId, id, fields, query as Record<string, string | string[]>)

  // Interactive params
  const interactiveQueryStrings = getInteractiveQueryStringRequest(fields, query as Record<string, string | string[]>)

  const sortData = buildSortData(queryParams)
  const querySummary = buildQuerySummary(queryParams, fields)
  const filterData = buildFilterData(queryParams)

  return {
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
  }
}

/**
 * Extracts the relevant dashboard meta from the request to make an internal request
 *
 * @param {Request} req
 * @param {string} token
 * @param {Services} services
 * @return {*}
 */
export const getDashboardRequestDataFromRequestQuery = async (req: Request, token: string, services: Services) => {
  const { reportId, id, internalRequestId } = req.params as { reportId: string; id: string; internalRequestId: string }
  const { query } = req

  const defData = await getDefinitionByType(ReportType.DASHBOARD, services, token, reportId, id)
  const definition = defData.definition as components['schemas']['DashboardDefinition']
  const fields = defData.fields as FilterFieldWithVariant[]
  const childVariants = definition.childVariants ?? []

  // Pre filters params
  const queryParams = getQueryParamsForRequest(req, reportId, id, fields, query as Record<string, string | string[]>)

  // Interactive params
  const interactiveQueryStrings = getInteractiveQueryStringRequest(fields, query as Record<string, string | string[]>)

  const querySummary = buildQuerySummary(queryParams, fields)
  const filterData = buildFilterData(queryParams)

  const parentQueryParams = getParentParams(definition, fields, queryParams as Record<string, string>)
  const childQueryParams = getChildQueryParams(childVariants, fields, queryParams as Record<string, string>)

  return {
    reportId,
    id,
    fields,
    childVariants,
    queryParams: parentQueryParams,
    querySummary,
    childQueryParams,
    filterData,
    definition,
    internalRequestId,
    interactiveQueryStrings,
  }
}

const getQueryParamsForRequest = (
  req: Request,
  reportId: string,
  id: string,
  fields: components['schemas']['FieldDefinition'][],
  query: Record<string, string | string[]>,
) => {
  const preRequestParams = getPrerequestQueryRequest(fields, query as Record<string, string | string[]>)
  const defaultFiltersQs = getActiveJourneyValue(req, { reportId, id }, 'defaultFiltersSearch')
  const defaultSortQueryString = getActiveJourneyValue(req, { reportId, id }, 'defaultSortQueryString')

  return mergePrerequestDefaults(preRequestParams, defaultFiltersQs, defaultSortQueryString)
}

/**
 * Merges the default pre-filters query with the incoming pre-filters request
 * - incoming request takes precendence
 *
 * @param {(Record<string, string | string[]>)} preRequestParams
 * @param {string} [defaultFiltersQs]
 * @param {string} [defaultSortQs]
 * @return {*}
 */
const mergePrerequestDefaults = (
  preRequestParams: Record<string, string | string[]>,
  defaultFiltersQs?: string,
  defaultSortQs?: string,
) => {
  const defaultFilters = defaultFiltersQs ? qsToQueryObject(defaultFiltersQs) : {}
  const defaultSort = defaultSortQs ? qsToQueryObject(defaultSortQs) : {}

  const hasFilters = Object.keys(preRequestParams).some(key => key.startsWith('filters.'))

  const hasSorting = 'sortColumn' in preRequestParams || 'sortedAsc' in preRequestParams

  return {
    ...(hasFilters ? {} : defaultFilters),
    ...(hasSorting ? {} : defaultSort),
    ...preRequestParams,
  }
}

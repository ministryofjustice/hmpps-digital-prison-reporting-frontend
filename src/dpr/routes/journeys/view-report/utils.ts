import { Request, Response } from 'express'
import { buildPollingAction } from 'src/dpr/components/my-reports/my-reports-list-item/my-reports-list-item-actions/utils'
import {
  extractFiltersFromQuery,
  normalizeQueryStringArray,
  qsToQueryObject,
  queryObjectToQs,
} from '../../../utils/queryMappers'

import { QuerySummaryItem } from '../../../components/_async/request-details/types'
import { buildQuerySummary } from '../../../components/_async/request-details/utils'
import ColumnsUtils from '../../../components/_reports/report-heading/report-columns/report-columns-form/utils'
import { components } from '../../../types/api'
import { Services } from '../../../types/Services'
import { LoadType, RequestedReport } from '../../../types/UserReports'
import { getFields } from '../../../utils/definitionUtils'
import LocalsHelper from '../../../utils/localsHelper'
import { getActiveJourneyValue } from '../../../utils/sessionHelper'
import { joinQueryStrings } from '../../../utils/urlHelper'
import { ReportData } from '../my-reports/builder'
import { ViewedReportBuilder } from '../my-reports/recently-viewed/builder'
import { getMyReport } from '../my-reports/utils'
import { ViewReportRouteParams } from './types'

/**
 * Apply interactive query to a REPORT
 *
 * @param {Request} req
 * @param {Response} res
 * @param {Services} services
 * @param {('columns' | 'filters')} applyType
 * @return {*}
 */
export const applyReportInteractiveQuery = async (
  req: Request,
  res: Response,
  services: Services,
  applyType: 'columns' | 'filters',
  loadType: LoadType,
) => {
  const { reportId, id } = <{ id: string; reportId: string }>req.params
  const { token } = LocalsHelper.getValues(res)

  // Get the definition
  const definition =
    (res.locals['definition'] as components['schemas']['SingleVariantReportDefinition']) ??
    (await services.reportingService.getDefinition(token, reportId, id))

  const fields = getFields(definition) || []

  return applyInteractiveQuery(req, res, applyType, loadType, fields)
}

/**
 * Apply interactive query to a DASHBOARD
 *
 * @param {Request} req
 * @param {Response} res
 * @param {Services} services
 * @param {('columns' | 'filters')} applyType
 * @return {*}
 */
export const applyDashboardInteractiveQuery = async (
  req: Request,
  res: Response,
  applyType: 'columns' | 'filters',
  loadType: LoadType,
) => {
  return applyInteractiveQuery(req, res, applyType, loadType)
}

/**
 * Apply the interactive query
 *
 * @param {Request} req
 * @param {Response} res
 * @param {('columns' | 'filters')} applyType
 * @param {components['schemas']['FieldDefinition'][]} fields
 */
const applyInteractiveQuery = async (
  req: Request,
  res: Response,
  applyType: 'columns' | 'filters',
  loadType: LoadType,
  fields?: components['schemas']['FieldDefinition'][],
) => {
  const { tableId, id, reportId } = <{ id: string; reportId: string; tableId: string }>req.params

  // Get the stored interactive query data
  const sessionkey = loadType === LoadType.ASYNC ? { id, tableId, reportId } : { id, reportId }
  const queryDataFromSession = getActiveJourneyValue(req, sessionkey, 'currentReportSearch')

  let queryData: Record<string, string | string[]> = {}
  let filtersData: Record<string, string | string[]> = {}
  let columnsData: Record<string, string | string[]> = {}

  if (queryDataFromSession) {
    queryData = qsToQueryObject(queryDataFromSession, '')
    filtersData = qsToQueryObject(queryDataFromSession, 'filters.')
    columnsData = qsToQueryObject(queryDataFromSession, 'columns')
  }

  // Set the query values from the current query
  const preventDefault = queryData?.['preventDefault']
  const pageSize = queryData?.['pageSize']
  const selectedPage = applyType === 'columns' ? queryData?.['selectedPage'] : '1'
  const sortColumn = queryData?.['sortColumn']
  const sortedAsc = queryData?.['sortedAsc']

  // Create merged form data
  let formData: Record<string, string | string[]> = {
    ...(preventDefault && { preventDefault }),
    ...(selectedPage && { selectedPage }),
    ...(pageSize && { pageSize }),
    ...(sortColumn && { sortColumn }),
    ...(sortedAsc && { sortedAsc }),
    ...(filtersData && filtersData),
    ...(columnsData && columnsData),
  }

  formData =
    applyType === 'columns' && fields
      ? applyColumns(req, queryData, formData, fields)
      : applyFilters(req, queryData, formData)

  const filtersString = queryObjectToQs(formData)

  // Redirect back to report
  res.redirect(`${req.baseUrl}?${filtersString}`)
}

/**
 * Apply columns
 *
 * @param {Request} req
 * @param {(Record<string, string | string[]>)} queryData
 * @param {(Record<string, string | string[]>)} formData
 * @param {components['schemas']['FieldDefinition'][]} fields
 * @return {*}
 */
const applyColumns = (
  req: Request,
  queryData: Record<string, string | string[]>,
  formData: Record<string, string | string[]>,
  fields: components['schemas']['FieldDefinition'][],
) => {
  const { columns: reqColumns } = req.body

  // Normalize the req columns - should always be an array
  let bodyColumns: string[] = []
  if (reqColumns) {
    bodyColumns = Array.isArray(reqColumns) ? reqColumns : [reqColumns]
  }

  // ensure mandatory cols are present and set the updated columns
  const mandatoryCols = ColumnsUtils.mandatoryColumns(fields)
  const columns = Array.from(new Set([...mandatoryCols, ...bodyColumns]))

  // Keep the filter values the same as current
  let filters = {}
  if (queryData) {
    filters = Object.keys(queryData)
      .filter(key => key.includes('filters.'))
      .reduce((acc, key) => ({ ...acc, [key]: queryData[key] }), {})
  }

  return { ...formData, columns, ...filters }
}

/**
 * Apply filters
 *
 * @param {(Record<string, string | string[]>)} queryData
 * @param {(Record<string, string | string[]>)} formData
 * @return {*}
 */
const applyFilters = (
  req: Request,
  queryData: Record<string, string | string[]>,
  formData: Record<string, string | string[]>,
) => {
  // Ensure current columns stay the same and are normalized
  const columns = normalizeQueryStringArray(queryData?.['columns']) || []
  const filters = Object.fromEntries(
    Object.keys(req.body)
      .filter(key => key.startsWith('filters.'))
      .map(key => [key, req.body[key]]),
  )

  return { ...formData, ...filters, columns }
}

/**
 * Reset filters action
 *
 * @param {Request} req
 * @param {Response} res
 */
const resetFilters = (
  req: Request,
  res: Response,
  sessionKey: { id: string; reportId: string; tableId?: string | undefined },
) => {
  // Create the reset querystring
  const finalQuery = resetFiltersQueryString(req, sessionKey)

  // Redirect with new query string - query string will handle all rendered elements
  if (finalQuery) {
    res.redirect(`${req.baseUrl}?${finalQuery}`)
  }
}

/**
 * Creates the query string to reset the filters
 *
 * @param {Request} req
 * @param {{ id: string; reportId: string; tableId?: string }} sessionKey
 * @return {*}  {string}
 */
const resetFiltersQueryString = (
  req: Request,
  sessionKey: { id: string; reportId: string; tableId?: string | undefined },
): string => {
  const defaultSessionKey = { id: sessionKey.id, reportId: sessionKey.reportId }
  const defaultFiltersSearch = getActiveJourneyValue(req, defaultSessionKey, 'interactiveDefaultFiltersSearch')
  const savedInteractiveDefaultsSearch = getActiveJourneyValue(req, defaultSessionKey, 'savedInteractiveDefaultsSearch')

  // Set the effective qs: if saved defaults, use those. Otherwise use DPD defaults
  const effectiveQueryString =
    savedInteractiveDefaultsSearch && savedInteractiveDefaultsSearch.length
      ? savedInteractiveDefaultsSearch
      : defaultFiltersSearch

  // Get all the current stuff
  const currentColumnsSearch = getActiveJourneyValue(req, sessionKey, 'currentReportColumnsSearch')
  const currentSortSearch = getActiveJourneyValue(req, sessionKey, 'currentSortSearch')
  const currentPageSizeSearch = getActiveJourneyValue(req, sessionKey, 'currentPageSizeSearch')

  // Create the final querystring
  return joinQueryStrings(effectiveQueryString, currentColumnsSearch, currentSortSearch, currentPageSizeSearch)
}

/**
 * Creates the query string to reset the columns
 *
 * @param {Request} req
 * @param {{ id: string; reportId: string; tableId?: string }} sessionKey
 * @return {*}  {string}
 */
const resetColumnsQueryString = (
  req: Request,
  sessionKey: { id: string; reportId: string; tableId?: string | undefined },
): string => {
  // get the default DPD filters
  const defaultSessionKey = { id: sessionKey.id, reportId: sessionKey.reportId }
  const defaultColumnsSearch = getActiveJourneyValue(req, defaultSessionKey, 'defaultColumnsSearch')

  // Get all the current stuff
  const currentReportFiltersSearch = getActiveJourneyValue(req, sessionKey, 'currentReportFiltersSearch')
  const currentSortSearch = getActiveJourneyValue(req, sessionKey, 'currentSortSearch')
  const currentPageSizeSearch = getActiveJourneyValue(req, sessionKey, 'currentPageSizeSearch')

  // Create the final querystring
  return joinQueryStrings(defaultColumnsSearch, currentReportFiltersSearch, currentSortSearch, currentPageSizeSearch)
}

/**
 * Creates the default query string
 *
 * @param {Request} req
 * @return {*} {(string | undefined)}
 */
const createDefaultQueryString = (req: Request): string | undefined => {
  const { id, reportId, tableId } = req.params as {
    id: string
    reportId: string
    tableId: string
  }

  // Get the interactive report defaults
  const sessionKey = { id, reportId }

  // Definition defaults
  const defaultFiltersSearch = getActiveJourneyValue(req, sessionKey, 'interactiveDefaultFiltersSearch')
  const defaultColumnsSearch = getActiveJourneyValue(req, sessionKey, 'defaultColumnsSearch')
  const defaultSort = getActiveJourneyValue(req, sessionKey, 'defaultSortQueryString')

  // User defined values
  const savedInteractiveDefaultsSearch = getActiveJourneyValue(req, sessionKey, 'savedInteractiveDefaultsSearch')
  const requestedSort = getActiveJourneyValue(req, { id, reportId, tableId }, 'requestedSortSearch')

  /**
   * Redirect only when the request has no query params.
   * Apply any available default columns, filters and sort.
   */
  const hasIncomingQueryParams = Object.keys(req.query).length > 0

  if (hasIncomingQueryParams) {
    return undefined
  }

  // Filters: saved defaults override interactive default
  const filtersToApply = savedInteractiveDefaultsSearch?.length ? savedInteractiveDefaultsSearch : defaultFiltersSearch

  // Sort precedence: requested > default > none
  const sortToApply = requestedSort ?? defaultSort

  let query = defaultColumnsSearch

  if (filtersToApply) {
    query = query ? joinQueryStrings(query, filtersToApply) : filtersToApply
  }

  if (sortToApply) {
    query = query ? joinQueryStrings(query, sortToApply) : sortToApply
  }

  return query || undefined
}

/**
 * Redirects the report to use the defaults
 *
 * @param {Response} res
 * @param {Request} req
 * @return {*}
 */
export const redirectWithDefaults = (res: Response, req: Request) => {
  const finalQuery = createDefaultQueryString(req)
  if (finalQuery) {
    const baseUrl = req.originalUrl.split('?')[0].replace(/\/$/, '')
    res.redirect(`${baseUrl}?${finalQuery}`)
    return true
  }
  return false
}

/**
 * Updates the report state to expired and redirects
 *
 * @param {Request} req
 * @param {Response} res
 * @param {Services} services
 */
export const updateStateToExpiredAndRedirect = async (req: Request, res: Response, services: Services) => {
  const { tableId } = req.params as ViewReportRouteParams
  const { dprUser } = LocalsHelper.getValues(res)

  // set the report to expired
  await services.recentlyViewedService.setToExpiredByTableId(tableId, dprUser.id)
  await services.requestedReportService.setToExpiredByTableId(tableId, dprUser.id)

  // get the updated report state
  const updatedReportState = await getMyReport({ tableId }, 'recentlyViewedReports', services, dprUser.id)

  const pollingUrl = updatedReportState ? buildPollingAction(res, req, updatedReportState)?.href : '/'

  // redirect to polling page, or safe fallback
  res.redirect(pollingUrl ?? '/')
}

/**
 * Updates the state for a viewed ASYNC report
 *
 * @param {Request} req
 * @param {Response} res
 * @param {Services} services
 * @param {RequestedReport} reportStateData
 * @param {string} userId
 * @param {components['schemas']['FieldDefinition'][]} fields
 */
export const updateLastViewedAsync = async (
  req: Request,
  res: Response,
  services: Services,
  reportStateData: RequestedReport,
  userId: string,
  fields: components['schemas']['FieldDefinition'][],
) => {
  const {
    type,
    reportId,
    reportName,
    description,
    id,
    name,
    executionId,
    tableId,
    query,
    url,
    schedule,
    internalRequestId,
  } = reportStateData

  const reportData = { type, reportId, reportName, description, id, name, schedule }
  const executionData = { executionId, tableId }

  const filtersQuery = extractFiltersFromQuery(req.query)
  const interactiveQueryData: { query: Record<string, string | string[]>; querySummary: QuerySummaryItem[] } = {
    query: <Record<string, string | string[]>>req.query,
    querySummary: buildQuerySummary(filtersQuery, fields),
  }

  const recentlyViewedReportData = new ViewedReportBuilder(req, res)
    .withReportMetaData(reportData)
    .withExecutionData(executionData)
    .withInteractiveQuery(interactiveQueryData)
    .withRequestData(query, url, internalRequestId)
    .build()

  if (executionId) await services.requestedReportService.updateLastViewed(executionId, userId)
  await services.recentlyViewedService.setRecentlyViewed(recentlyViewedReportData, userId)
}

/**
 * Updates the last viewed state for a sync report
 *
 * @param {Request} req
 * @param {Services} services
 * @param {*} stateData
 * @param {string} userId
 * @param {components['schemas']['FieldDefinition'][]} fields
 */
export const updateLastViewedSync = async (
  req: Request,
  res: Response,
  services: Services,
  reportData: ReportData,
  userId: string,
  fields: components['schemas']['FieldDefinition'][],
) => {
  const filtersQuery = extractFiltersFromQuery(req.query)
  const interactiveQueryData: { query: Record<string, string>; querySummary: QuerySummaryItem[] } = {
    query: <Record<string, string>>req.query,
    querySummary: buildQuerySummary(filtersQuery, fields),
  }

  const recentlyViewedReportData = new ViewedReportBuilder(req, res)
    .withReportMetaData(reportData)
    .withInteractiveQuery(interactiveQueryData)
    .build()

  await services.recentlyViewedService?.setRecentlyViewed(recentlyViewedReportData, userId)
}

export default {
  applyDashboardInteractiveQuery,
  applyReportInteractiveQuery,
  resetFilters,
  resetFiltersQueryString,
  resetColumnsQueryString,
  redirectWithDefaults,
}

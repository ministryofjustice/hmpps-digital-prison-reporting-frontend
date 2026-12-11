import { Request, Response } from 'express'

// Types
import { DashboardParentChildData } from 'src/dpr/utils/TemplateBuilder/ParentChildDataBuilder/types'
import { components } from '../../types/api'
import { DashboardDataResponse } from '../../types/Metrics'
import { Services } from '../../types/Services'
import { LoadType, ReportType, RequestedReport } from '../../types/UserReports'
import { FilterType } from '../_filters/filter-input/enum'
import { GranularDateRangeFilterValue, PartialDate } from '../_filters/types'
import { DashboardSection, MoJTableHead } from './dashboard-visualisation/types'

// Classes
import ReportQuery from '../../types/ReportQuery'

// Helpers
import { GroupedAuditSuggestions } from 'src/dpr/services/dashboardAuditService/types'
import DefinitionUtils from '../../utils/definitionUtils'
import ErrorHandler from '../../utils/ErrorHandler/ErrorHandler'
import { createTableRows } from './dashboard-list/utils'
import { createDashboardSections } from './dashboard-section/utils'
import DataPresentation from './DataPresentation'
import { getChildQueryParams, getParentParams } from 'src/dpr/utils/queryMappers'

export default class Dashboard extends DataPresentation {
  sections!: DashboardSection[]

  dashboardData!: DashboardDataResponse[]

  parentDataNotFound = false

  parentChildData: DashboardParentChildData[] = []

  partialDate!: PartialDate | undefined

  dashboardFeatureFlags: Record<string, boolean>

  audit!: GroupedAuditSuggestions

  constructor(
    services: Services,
    res: Response,
    req: Request,
    definition: components['schemas']['DashboardDefinition'],
    summary: components['schemas']['VariantDefinitionSummary'] | undefined,
    loadType: LoadType,
    requestData?: RequestedReport | undefined,
  ) {
    super(services, res, req, definition, summary, loadType, ReportType.DASHBOARD, requestData)

    this.dashboardFeatureFlags = res.app.locals['featureFlags'].flags
  }

  build = async () => {
    const reportMeta = this.buildReportMeta(ReportType.DASHBOARD)

    this.buildDashboardDetails()

    await this.buildFilters()

    await this.buildSavedDefaultsConfig()

    this.buildAppliedFilters()

    await this.getData()

    if (this.expired) {
      return {
        expired: this.expired,
      }
    }

    this.buildSections()

    await this.buildActions(ReportType.DASHBOARD)

    this.auditDashboard()

    return {
      dashboardConfig: {
        ...reportMeta,
        ...this.reportDetails,
        sections: this.sections,
        filters: this.filterData,
        appliedFilters: this.appliedFilters,
        ...this.savedDefaultsConfig,
        ...this.actions,
        ...(this.extractedRequestData && this.extractedRequestData),
        ...(this.audit && { audit: this.audit, dataset: this.getDatasetAsTable() }),
      },
    }
  }

  /**
   * Gets all the report data
   *
   */
  getData = async () => {
    this.getCurrentFiltersQuery()

    const childVariants = (this.definition as components['schemas']['DashboardDefinition'])?.childVariants

    if (childVariants) {
      await this.getParentChildData()
    } else {
      await this.getDashboardData()
    }
  }

  /**
   * Gets the dashboard data
   */
  getDashboardData = async () => {
    try {
      this.dashboardData = this.loadType === LoadType.SYNC ? await this.getSyncData() : await this.getAsyncData()
    } catch (error) {
      const dprError = new ErrorHandler(error).formatError()
      if (dprError.status === 404) {
        this.expired = true
      } else {
        throw error
      }
    }
  }

  private getAsyncData = async () => {
    this.buildReportQuery()
    const dashboardQueryRecord = this.reportQuery.toRecordWithFilterPrefix(true)

    const dashboardResultData = await this.services.dashboardService.getAsyncDashboard(
      this.token,
      this.reportId,
      this.id,
      this.tableId,
      dashboardQueryRecord,
    )

    return Array.isArray(dashboardResultData) ? dashboardResultData.flat().filter(Boolean) : []
  }

  private getSyncData = async () => {
    this.buildReportQuery()
    const reportQueryRecord = this.reportQuery.toRecordWithFilterPrefix(true)

    const dashboardData: DashboardDataResponse[][] = await this.services.dashboardService.getSyncDashboard(
      this.token,
      this.id,
      this.reportId,
      reportQueryRecord,
    )

    return Array.isArray(dashboardData) ? dashboardData.flat().filter(Boolean) : []
  }

  getParentChildData = async () => {
    try {
      this.dashboardData = this.loadType === LoadType.SYNC ? await this.getSyncData() : await this.getAsyncData()
    } catch (error) {
      const dprError = new ErrorHandler(error).formatError()
      if (dprError.status === 404) this.parentDataNotFound = true
      this.dashboardData = []
    }

    const childVariants = (this.definition as components['schemas']['DashboardDefinition'])?.childVariants

    this.parentChildData = !childVariants
      ? []
      : await this.getChildData(childVariants, this.services, this.token, this.req, this.requestData)

    this.expired = this.parentChildData.length > 0 && this.parentChildData.every(item => item.notFound)
  }

  /**
   * Gets the parent and child data for a parent child dashboard, returns in a single array with the parent data first, followed by the child data
   * NOTE: Only available for Async
   *
   */
  getChildData = async (
    childVariants: components['schemas']['DashboardDefinition'][],
    services: Services,
    token: string,
    req: Request,
    requestData?: RequestedReport,
  ): Promise<DashboardParentChildData[]> => {
    const { reportId } = <{ reportId: string }>req.params
    const childExecutionData = requestData?.childExecutionData

    if (!childExecutionData) {
      throw new Error('getParentChildData: No execution data found for child variants')
    }

    const fields = this.fields ?? []
    const childQueryParams = getChildQueryParams(
      childVariants,
      this.fields ?? [],
      this.filtersQueryParams as Record<string, string>,
    )

    const allChildData = await Promise.all(
      childVariants.map(async childVariant => {
        const currentQuery = childQueryParams.find(params => params.variantId === childVariant.id)?.query as Record<
          string,
          string
        >

        const query = new ReportQuery({
          fields,
          template: 'parent-child',
          queryParams: currentQuery ?? {},
          reportType: ReportType.DASHBOARD,
        }).toRecordWithFilterPrefix(true)

        const childData = childExecutionData.find(e => e.variantId === childVariant.id)
        if (!childData || !childData.tableId) {
          throw new Error('getParentChildData: No matching child execution data found')
        }
        const { tableId: childTableId } = childData

        try {
          const childDashboard = await services.dashboardService.getAsyncDashboard(
            token,
            reportId,
            childVariant.id,
            childTableId,
            query,
          )

          return {
            id: childVariant.id,
            metadata: childVariant.metadata,
            data: childDashboard.flat().filter(Boolean),
            notFound: false,
          }
        } catch (error) {
          const dprError = new ErrorHandler(error).formatError()
          let notFound = false
          if (dprError.status === 404) notFound = true

          return {
            id: childVariant.id,
            metadata: undefined,
            data: [],
            notFound,
          }
        }
      }),
    )

    const parentData = { id: this.definition.id, data: this.dashboardData, notFound: this.parentDataNotFound }

    return [parentData, ...allChildData]
  }

  /**
   * Gets the relevant report details from the report definition
   *
   */
  buildDashboardDetails = async () => {
    const reportDefinition =
      this.res.locals['reportDefinitionSummary'] ??
      (await DefinitionUtils.getReportSummary(this.reportId, this.services.reportingService, this.token))

    const { name, description } = this.definition

    this.reportDetails = {
      reportName: reportDefinition.name,
      name,
      description: description || reportDefinition.description || '',
      printable: false,
      fields: this.fields ?? [],
    }
  }

  buildSections = () => {
    this.sections = createDashboardSections(
      this.definition as components['schemas']['DashboardDefinition'],
      this.dashboardData,
      this.parentChildData,
      this.reportQuery.toRecordWithFilterPrefix(true),
      this.dashboardFeatureFlags,
      this.partialDate,
    )
  }

  buildPartialDate = () => {
    let partialDate: PartialDate | undefined
    const granularDateRangeFilter = <GranularDateRangeFilterValue | undefined>(
      this.filterData.find(f => f.type === FilterType.granularDateRange.toLowerCase())
    )
    if (granularDateRangeFilter) {
      partialDate = granularDateRangeFilter.value.partialDate
    }
    this.partialDate = partialDate
  }

  /**
   * Builds the report query
   */
  buildReportQuery = () => {
    const fields = this.fields ?? []

    const parentQueryParams = getParentParams(
      this.definition as components['schemas']['DashboardDefinition'],
      fields,
      this.filtersQueryParams as Record<string, string>,
    )

    this.reportQuery = new ReportQuery({
      fields,
      queryParams: parentQueryParams,
      reportType: ReportType.DASHBOARD,
    })
  }

  auditDashboard = () => {
    if (!this.services.dashboardAuditService.enabled) {
      return undefined
    }

    this.audit = this.services.dashboardAuditService.audit(
      this.definition as components['schemas']['DashboardDefinition'],
      this.sections,
      this.dashboardData,
    )
  }

  getDatasetAsTable = () => {
    const rows = createTableRows(this.dashboardData)
    const head: MoJTableHead[] = rows.length
      ? Object.keys(this.dashboardData[0]).map(key => {
          return { text: key || '' }
        })
      : []

    return {
      rows,
      head,
    }
  }
}

import type { Request, Response } from 'express'
import {
  AsyncReportQueryData,
  ParamsConfig,
  ReportType,
  RequestedDashboard,
  RequestedReport,
} from '../../../../types/UserReports'
import { StoreItemBuilder } from '../builder'
import { RequestStatus } from '../../../../utils/ReportStatus/types'
import { components } from '../../../../types/api'
import { queryObjectToQs } from 'src/dpr/utils/queryMappers'

export class RequestedReportBuilder extends StoreItemBuilder {
  filters!: ParamsConfig

  sort!: ParamsConfig

  constructor(
    readonly req: Request,
    res: Response,
  ) {
    super(res)
  }

  private buildFilters = () => {
    if (!this.queryData || !this.queryData.filterData) return undefined

    const { filterData } = this.queryData

    return {
      data: filterData,
      queryString: new URLSearchParams(filterData).toString(),
    }
  }

  private buildSortData = () => {
    if (!this.queryData || !this.queryData?.sortData) return undefined

    const { sortData } = this.queryData

    return {
      data: sortData ?? {},
      queryString: new URLSearchParams(sortData).toString(),
    }
  }

  private buildRequestUrls = () => {
    const url = new URL(this.req.originalUrl, `${this.req.protocol}://${this.req.get('host')}`)
    const { pathname, search, origin } = url

    const pollingUrlData = this.setPollingUrlData(origin)

    const requestUrlData = {
      fullUrl: `${origin}${this.req.originalUrl}`,
      pathname,
      search,
    }

    let reportUrlData
    if (this.internalRequestId && this.interactiveQuery) {
      reportUrlData = this.setReportSearch(this.interactiveQuery.query)
    }

    return {
      origin,
      request: requestUrlData,
      polling: pollingUrlData,
      ...(reportUrlData && { report: reportUrlData }),
    }
  }

  private setPollingUrlData = (origin: string) => {
    const { executionId } = this.executionData

    const pollingPath = this.req.baseUrl.replace('/filters', `/${executionId}/status`)

    const pollingFullUrl = `${origin}${pollingPath}`

    return {
      fullUrl: pollingFullUrl,
      pathname: pollingPath,
    }
  }

  private setReportSearch = (interactiveQuery: Record<string, string | string[]>) => {
    return {
      search: `?${queryObjectToQs(interactiveQuery)}`,
    }
  }

  private buildStatus = () => {
    return RequestStatus.SUBMITTED
  }

  private buildTimestamp = () => {
    return {
      requested: new Date(),
    }
  }

  private buildQuery = (): AsyncReportQueryData | undefined => {
    if (!this.queryData?.query || !this.queryData.querySummary) return undefined

    const { query: data, querySummary: summary } = this.queryData

    return {
      data,
      summary,
    }
  }

  private buildSections = () => {
    if (!this.reportType && this.reportType !== ReportType.DASHBOARD) return undefined

    const bodySections = this.req.body.sections

    const sections: components['schemas']['DashboardSectionDefinition'][] = bodySections
      ? JSON.parse(this.req.body.sections)
      : []

    return sections.filter(section => section.display).map(section => ({ name: section.display || '' }))
  }

  build = (): RequestedReport => {
    const filters = this.buildFilters()
    const sortBy = this.buildSortData()
    const url = this.buildRequestUrls()
    const status = this.buildStatus()
    const timestamp = this.buildTimestamp()
    const query = this.buildQuery()
    const interactiveQuery = this.buildInteractiveQuery()
    const metrics = this.buildSections()

    const requestedReportData: RequestedReport | RequestedDashboard = {
      ...this.reportData,
      ...this.executionData,
      ...(this.childExecutionData && { childExecutionData: this.childExecutionData }),
      ...(filters && { filters }),
      ...(sortBy && { sortBy }),
      ...(query && { query }),
      ...(interactiveQuery && { interactiveQuery }),
      ...(metrics && { metrics }),
      ...(this.internalRequestId && { internalRequestId: this.internalRequestId }),
      url,
      status,
      timestamp,
    }

    return requestedReportData
  }
}

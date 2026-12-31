import { QueryData, SetQueryFromFiltersResult } from 'src/dpr/components/_async/async-filters-form/types'
import type { ParsedQs } from 'qs'
import { Request, Response } from 'express'
import { ChildReportExecutionData, ExecutionData } from 'src/dpr/types/ExecutionData'
import { Services } from 'src/dpr/types/Services'
import { ReportData } from '../my-reports/builder'
import { QuerySummaryItem } from 'src/dpr/components/_async/request-details/types'
import { components } from 'src/dpr/types/api'
import { InteractiveQueryStrings } from 'src/dpr/utils/queryMappers'
import { ReportType } from 'src/dpr/types/UserReports'

export interface RequestReportRouteParam extends Record<string, string | undefined> {
  type: ReportType
  reportId: string
  id: string
  executionId?: string
  internalRequestId?: string
}

export interface RequestProductParams {
  req: Request
  token: string
  services: Services
  internal?: boolean | undefined
}

export interface RequestProductResult {
  executionData: ExecutionData
  childExecutionData: Array<ChildReportExecutionData>
  queryData?: SetQueryFromFiltersResult | undefined
  interactiveQueryData?: QueryData | undefined
  reportMeta: ReportData
  internalRequestId?: string | undefined
}

export interface RequestReportParams {
  reportId: string
  id: string
  queryParams: Record<string, string> | ParsedQs
  sortData: Record<string, string> | undefined
  querySummary: QuerySummaryItem[]
  filterData: Record<string, string>
  fields: components['schemas']['FieldDefinition'][]
  definition: components['schemas']['SingleVariantReportDefinition']
  schedule: string | null | undefined
  internalRequestId?: string | undefined
  interactiveQueryStrings?: InteractiveQueryStrings
}

export interface RequestDashboardParams {
  reportId: string
  id: string
  queryParams: Record<string, string> | ParsedQs
  childQueryParams?: { variantId: string; query: Record<string, string> | ParsedQs }[] | undefined
  fields: components['schemas']['FieldDefinition'][]
  querySummary: QuerySummaryItem[]
  childVariants: components['schemas']['DashboardDefinition'][]
  filterData: Record<string, string>
  definition: components['schemas']['DashboardDefinition']
  internalRequestId?: string | undefined
  interactiveQueryStrings?: InteractiveQueryStrings
}

export interface UpdateStoreParams {
  req: Request
  res: Response
  services: Services
  queryData?: SetQueryFromFiltersResult | undefined
  interactiveQueryData?: QueryData | undefined
  executionData: ExecutionData
  childExecutionData: Array<ChildReportExecutionData>
  reportMeta: ReportData
  internalRequestId?: string | undefined
}

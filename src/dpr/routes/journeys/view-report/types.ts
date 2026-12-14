import { ReportType } from 'src/dpr/types/UserReports'

export interface ViewReportRouteParams extends Record<string, string | undefined> {
  type: ReportType
  reportId: string
  id: string
  tableId?: string
}

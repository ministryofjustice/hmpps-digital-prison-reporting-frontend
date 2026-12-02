import { Response, Request, NextFunction } from 'express'
import { Services } from './Services'
import { components } from './api'
import { ReportType } from './UserReports'
import { RenderFiltersReturnValue } from '../components/_async/async-filters-form/types'

export interface AsyncReportUtilsParams {
  req: Request
  res: Response
  next?: NextFunction
  services: Services
  internal?: boolean | undefined
}

export interface EmbeddedReportUtilsParams {
  req?: Request
  res: Response
  next?: NextFunction
  services: Services
}

export interface RequestReportData {
  interactiveFilters?: components['schemas']['FilterDefinition'][]
  reportName: string
  name: string
  description: string
  reportId: string
  id: string
  csrfToken: string
  template?: string
  sections: components['schemas']['DashboardSectionDefinition'][]
  type: ReportType
  defaultInteractiveQueryString?: string
  hasDefaults: boolean
  defaultsSaved?: string
  saveDefaultsEnabled: boolean
  children: string[]
}

export interface RequestDataResult {
  title: string
  filtersDescription: string
  filtersData?: RenderFiltersReturnValue | undefined
  reportData: RequestReportData
  subscriptionConfig: SubscriptionActionConfig | undefined
}

export interface SubscriptionActionConfig {
  schedule: string
  subscribeAction: string
  unsubscribeAction: string
  subscribed: boolean
  subscriptionsEnabled: boolean
  currentUrl: string
  csrfToken: string
  subscriptionUrl: string | undefined
}

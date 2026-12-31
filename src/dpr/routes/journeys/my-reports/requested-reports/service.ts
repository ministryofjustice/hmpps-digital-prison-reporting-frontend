import UserDataStore from '../../../../data/reportDataStore'
import { RequestedReport, RequestStatus, StoredReportData } from '../../../../types/UserReports'
import ReportStoreService from '../../../../services/reportStoreService'
import logger from '../../../../utils/logger'
import { ReportStoreConfig } from '../../../../types/ReportStore'

class RequestedReportService extends ReportStoreService {
  constructor(userDataStore: UserDataStore) {
    super(userDataStore)
  }

  async addReport(userId: string, reportStateData: RequestedReport) {
    const userConfig = await this.getState(userId)
    userConfig.requestedReports.unshift(reportStateData)
    await this.saveState(userId, userConfig)
  }

  async removeReport(executionId: string, userId: string) {
    const userConfig = await this.getState(userId)
    const index = this.findIndexByExecutionId(executionId, userConfig.requestedReports)
    if (index === -1) return

    userConfig.requestedReports.splice(index, 1)
    await this.saveState(userId, userConfig)
  }

  async getReportByExecutionId(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    return userConfig.requestedReports.find(report => report.executionId === id)
  }

  async getReportByTableId(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    return userConfig.requestedReports.find(report => report.tableId === id)
  }

  async getAllReports(userId: string): Promise<RequestedReport[]> {
    const userConfig = await this.getState(userId)
    return userConfig.requestedReports
  }

  async updateLastViewed(id: string, userId: string) {
    const userConfig = await this.getState(userId)
    const index = this.findIndexByExecutionId(id, userConfig.requestedReports)
    if (index === -1) {
      return
    }
    const report: RequestedReport = userConfig.requestedReports[index]
    report.timestamp.lastViewed = new Date()
    userConfig.requestedReports[index] = report
    await this.saveState(userId, userConfig)
  }

  async updateStatus(id: string, userId: string, status: RequestStatus, errorMessage?: string) {
    const userConfig = await this.getState(userId)
    const index = this.findIndexByExecutionId(id, userConfig.requestedReports)
    if (index === -1) {
      return
    }
    const report = userConfig.requestedReports[index]
    userConfig.requestedReports[index] = this.updateDataByStatus(report, status, errorMessage)
    await this.saveState(userId, userConfig)
  }

  async updateChildStatus(id: string, userId: string, status: RequestStatus, tableId: string) {
    const userConfig = await this.getState(userId)

    const index = this.findIndexByExecutionId(id, userConfig.requestedReports)
    if (index === -1) {
      return
    }

    const report: RequestedReport = userConfig.requestedReports[index]

    const { childExecutionData } = report
    if (!childExecutionData || !childExecutionData.length) {
      return
    }

    const childExeData = childExecutionData.find(chEx => chEx.tableId === tableId)
    if (!childExeData) {
      return
    }

    childExeData.status = status

    userConfig.requestedReports[index] = report
    await this.saveState(userId, userConfig)
  }

  async setToExpired(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    const index = this.findIndexByExecutionId(id, userConfig.requestedReports)
    if (index === -1) {
      return
    }

    await this.saveExpiredState(userConfig, index, userId)
  }

  async setToExpiredByTableId(id: string | undefined, userId: string) {
    const userConfig = await this.getState(userId)

    const index = id ? this.findIndexByTableId(id, userConfig.requestedReports) : -1
    if (index !== -1) {
      await this.saveExpiredState(userConfig, index, userId)
    } else {
      logger.info(`Unable to expire requested report - ${id} not found in state`)
    }
  }

  async saveExpiredState(userConfig: ReportStoreConfig, index: number, userId: string) {
    const report: RequestedReport = userConfig.requestedReports[index]
    if (!report || report.status === RequestStatus.EXPIRED) {
      return
    }

    const updated = {
      ...report,
      status: RequestStatus.EXPIRED,
      timestamp: {
        ...report.timestamp,
        expired: new Date(),
      },
    }

    userConfig.requestedReports[index] = updated
    await this.saveState(userId, userConfig)
  }

  /**
   * Removes old stale data from requested reports
   * - When a report is viewed it is given a lastViewed ts.
   * - If the requested data has a lastViewed ts and
   * - has no corresponding viewed entry
   * - then that requested data is stale and can be removed
   *
   * @param {string} userId
   * @param {StoredReportData[]} viewedReports
   * @memberof RequestedReportService
   */
  async cleanList(userId: string, viewedReports: StoredReportData[]) {
    const userConfig = await this.getState(userId)

    const originalCount = userConfig.requestedReports.length

    userConfig.requestedReports = userConfig.requestedReports.filter(requestedReport => {
      const { executionId, timestamp } = requestedReport

      if (!timestamp.lastViewed || !executionId) {
        return true
      }

      return viewedReports.some(report => report.executionId === executionId)
    })

    const removedCount = originalCount - userConfig.requestedReports.length

    if (removedCount > 0) {
      await this.saveState(userId, userConfig)
      logger.info(`RequestedReports: Removed ${removedCount} stale reports from list`)
    }
  }

  setReportUrl(report: RequestedReport) {
    const { tableId, url, type } = report

    let pathname
    let fullUrl

    if (url && url.polling?.pathname) {
      let reportUrlArr = Array.from(new Array(2))
      reportUrlArr = url.polling.pathname.replace('/request-report', '/view-report/async').split('/')
      reportUrlArr[reportUrlArr.length - 2] = tableId
      reportUrlArr[reportUrlArr.length - 1] = type
      const reportUrl = reportUrlArr.join('/')

      const search = url.report?.search ? url.report.search : ''
      pathname = `${reportUrl}${search}`
      fullUrl = `${url.origin}${pathname}`
    }

    return {
      pathname,
      fullUrl,
    }
  }

  updateDataByStatus(report: RequestedReport, status?: RequestStatus | undefined, errorMessage?: string) {
    const ts = new Date()
    if (status) report.status = status
    switch (status) {
      case RequestStatus.FAILED:
        report.timestamp.failed = ts
        if (errorMessage) report.errorMessage = errorMessage
        break
      case RequestStatus.EXPIRED:
        report.timestamp.expired = ts
        break
      case RequestStatus.ABORTED:
        report.timestamp.aborted = ts
        break
      case RequestStatus.FINISHED: {
        report.timestamp.completed = ts
        if (report.url) {
          report.url.report = {
            ...report.url.report,
            ...this.setReportUrl(report),
          }
        }
        break
      }
      case RequestStatus.SUBMITTED:
        report.timestamp.requested = ts
        break
      case RequestStatus.STARTED:
      case RequestStatus.PICKED:
        break
      default:
        report.timestamp.lastViewed = ts
        break
    }

    return report
  }

  /**
   * Remove duplicate report from state
   *
   * @param {RequestedReport[]} reports
   * @return {*}  {RequestedReport[]}
   * @memberof RequestedReportService
   */
  removeDuplicateRequestedReports = async (userId: string): Promise<string[]> => {
    const userConfig = await this.getState(userId)
    const reports = userConfig.requestedReports

    if (reports.length < 2) {
      return []
    }

    const latest = reports[0]
    const latestFilters = latest.url?.request?.search?.trim() ?? ''

    const duplicates = reports.slice(1).filter(report => {
      if (!report.executionId) {
        return false
      }

      const sameReport = report.reportId === latest.reportId && report.id === latest.id

      if (!sameReport) {
        return false
      }

      const reportFilters = report.url?.request?.search?.trim() ?? ''

      return report.executionId === latest.executionId || reportFilters === latestFilters
    })

    if (duplicates.length === 0) {
      return []
    }

    const duplicateExecutionIds = duplicates.map(report => report.executionId || '')

    userConfig.requestedReports = reports.filter((report, index) => {
      return index === 0 || !duplicates.includes(report)
    })

    await this.saveState(userId, userConfig)

    return duplicateExecutionIds
  }
}

export { RequestedReportService }
export default RequestedReportService

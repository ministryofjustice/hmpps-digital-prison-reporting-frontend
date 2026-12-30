import ReportStoreService from '../../../../services/reportStoreService'
import UserDataStore from '../../../../data/reportDataStore'
import { RequestStatus, RequestedReport, RecentlyViewedReport, StoredReportData } from '../../../../types/UserReports'
import { ReportStoreConfig } from '../../../../types/ReportStore'
import logger from '../../../../utils/logger'

class RecentlyViewedStoreService extends ReportStoreService {
  constructor(userDataStore: UserDataStore) {
    super(userDataStore)
  }

  async getAllReports(userId: string): Promise<StoredReportData[]> {
    const userConfig = await this.getState(userId)
    return userConfig.recentlyViewedReports
  }

  async getReportByExecutionId(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    return userConfig.recentlyViewedReports.find(report => report.executionId === id)
  }

  async getReportByTableId(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    return userConfig.recentlyViewedReports.find(report => report.tableId === id)
  }

  async getReportByInternalRequestId(id: string, userId: string) {
    const userConfig = await this.getState(userId)

    return userConfig.recentlyViewedReports.find(report => report.internalRequestId === id)
  }

  async setRecentlyViewed(reportData: RequestedReport, userId: string) {
    const userConfig = await this.getState(userId)
    const { executionId } = reportData

    const index = executionId
      ? this.findIndexByExecutionId(executionId, userConfig.recentlyViewedReports)
      : await this.findIndexByReportId(reportData.id, userConfig.recentlyViewedReports)

    // Remove the old entry before inserting the new at index 0
    if (index > -1) {
      userConfig.recentlyViewedReports.splice(index, 1)
    }

    await this.addReport(reportData, userId, userConfig)
  }

  async addReport(reportData: RecentlyViewedReport, userId: string, userConfig: ReportStoreConfig) {
    userConfig.recentlyViewedReports.unshift(reportData)
    await this.saveState(userId, userConfig)
  }

  async setToExpired(id: string, userId: string) {
    const userConfig = await this.getState(userId)
    const index = this.findIndexByExecutionId(id, userConfig.recentlyViewedReports)
    if (index === -1) {
      return
    }

    await this.saveExpiredState(userConfig, index, userId)
  }

  async setToExpiredByTableId(id: string | undefined, userId: string) {
    const userConfig = await this.getState(userId)

    const index = id ? this.findIndexByTableId(id, userConfig.recentlyViewedReports) : -1
    if (index !== -1) {
      await this.saveExpiredState(userConfig, index, userId)
    } else {
      logger.info(`Unable to expire viewed report - ${id} not found in state`)
    }
  }

  async saveExpiredState(userConfig: ReportStoreConfig, index: number, userId: string) {
    const report: RecentlyViewedReport = userConfig.recentlyViewedReports[index]
    if (!report) return

    const updatedReport: RecentlyViewedReport = {
      ...report,
      status: RequestStatus.EXPIRED,
      timestamp: {
        ...report.timestamp,
        expired: new Date(),
      },
    }

    const updatedUserConfig: ReportStoreConfig = {
      ...userConfig,
      recentlyViewedReports: userConfig.recentlyViewedReports.map((r, i) => (i === index ? updatedReport : r)),
    }

    await this.saveState(userId, updatedUserConfig)
  }

  async removeReport(
    userId: string,
    reportId?: string | undefined,
    id?: string | undefined,
    tableId?: string | undefined,
  ) {
    const userConfig = await this.getState(userId)
    const { recentlyViewedReports } = userConfig

    let index = -1
    if (tableId) {
      // is an ASYNC report so can find it with the table ID
      index = this.findIndexByTableId(tableId, recentlyViewedReports)
    } else if (id && reportId) {
      // is a SYNC report - so only accessible via an ID and report ID
      index = this.findIndexByReportAndVariantId(id, reportId, recentlyViewedReports)
    }

    if (index >= 0) {
      userConfig.recentlyViewedReports.splice(index, 1)
      await this.saveState(userId, userConfig)
    }
  }

  async removeSupersededViewedReports(removedExecutionIds: string[], userId: string): Promise<void> {
    if (removedExecutionIds.length === 0) return

    const userConfig = await this.getState(userId)
    const { recentlyViewedReports } = userConfig

    const executionIdsToRemove = new Set(removedExecutionIds)

    const updatedReports = recentlyViewedReports.filter(report => {
      return !report.executionId || !executionIdsToRemove.has(report.executionId)
    })

    if (updatedReports.length === recentlyViewedReports.length) return

    userConfig.recentlyViewedReports = updatedReports

    await this.saveState(userId, userConfig)
  }
}

export { RecentlyViewedStoreService }
export default RecentlyViewedStoreService

import logger from '../../../../utils/logger'
import type { DownloadPermissionConfig } from '../../../../types/Download'
import ReportStoreService from '../../../../services/reportStoreService'
import UserDataStore from '../../../../data/reportDataStore'
import { ServiceFeatureConfig } from '../../../../types/DprConfig'

class DownloadPermissionService extends ReportStoreService {
  enabled: boolean

  feedbackEnabled: boolean

  constructor(userDataStore: UserDataStore, serviceFeatureConfig: ServiceFeatureConfig) {
    super(userDataStore)
    this.enabled = Boolean(serviceFeatureConfig.download)
    this.feedbackEnabled = Boolean(serviceFeatureConfig.feedbackOnDownload)
    if (!this.enabled) logger.info(`Download: disabled `)
  }

  async saveDownloadPermissionData(userId: string, reportId: string, id: string): Promise<void> {
    if (!this.enabled) return

    const userConfig = await this.getState(userId)

    // Init downloads if not present
    userConfig.downloadPermissions ??= []

    const permissionExists = userConfig.downloadPermissions.some(permission => {
      return permission.reportId === reportId && permission.id === id
    })

    if (!permissionExists) {
      userConfig.downloadPermissions.push({ reportId, id })
      logger.info(`Download permission granted for ${userId}: ${reportId} - ${id}`)
      await this.saveState(userId, userConfig)
    }
  }

  async removeDownloadPermissionData(userId: string, id: string): Promise<void> {
    if (!this.enabled) return

    const userConfig = await this.getState(userId)
    const { downloadPermissions } = userConfig

    if (!downloadPermissions) return

    const index = downloadPermissions.findIndex(permission => permission.id === id)

    if (index === -1) return

    downloadPermissions.splice(index, 1)

    await this.saveState(userId, userConfig)
  }

  async downloadEnabledForReport(userId: string, reportId: string, id: string): Promise<boolean> {
    if (!this.enabled) return false

    if (!this.feedbackEnabled) return true

    const userConfig = await this.getState(userId)

    return (
      userConfig.downloadPermissions?.some(permission => {
        return permission.id === id && permission.reportId === reportId
      }) ?? false
    )
  }

  async getAllDownloadPermissions(userId: string): Promise<DownloadPermissionConfig[]> {
    if (!this.enabled) return []

    const userConfig = await this.getState(userId)
    return userConfig.downloadPermissions || []
  }
}

export { DownloadPermissionService }
export default DownloadPermissionService

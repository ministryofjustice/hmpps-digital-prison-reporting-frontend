import { RequestHandler } from 'express'
import { Services } from '../../../../types/Services'
import { request } from '../utils'
import { checkStoreForValidInternalRequestState } from './utils'
import ErrorHandler from 'src/dpr/utils/ErrorHandler/ErrorHandler'

class RequestReportController {
  layoutPath: string

  services: Services

  constructor(layoutPath: string, services: Services) {
    this.layoutPath = layoutPath
    this.services = services
  }

  GET: RequestHandler = async (req, res, next) => {
    try {
      // Check if report has already been run and is not expired
      const existingReport = await checkStoreForValidInternalRequestState(req, res, this.services)

      if (existingReport && existingReport.url?.report?.fullUrl) {
        res.redirect(existingReport.url?.report?.fullUrl)
      } else {
        const executionData = await request({
          req,
          res,
          services: this.services,
          internal: true,
        })

        const { executionId } = executionData
        if (executionId) {
          const { type, reportId, id } = req.params

          if (executionId) {
            res.redirect(`/dpr/request-report/${type}/${reportId}/${id}/${executionId}/status`)
          }
        } else {
          res.end()
        }
      }
    } catch (error) {
      req.body ??= {}
      req.body.title = 'Request failed'
      req.body.errorDescription = `Your ${req.params['type']} has failed to generate.`
      req.body.error = new ErrorHandler(error).formatError()

      next(req.body.error)
    }
  }
}

export { RequestReportController }
export default RequestReportController

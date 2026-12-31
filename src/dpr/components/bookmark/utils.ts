import { Request, Response } from 'express'
import { BookmarkService } from '../../services'
import { getActiveJourneyValue } from '../../utils/sessionHelper'
import { getRouteLocals } from '../../utils/localsHelper'
import { RequestReportRouteParam } from 'src/dpr/routes/journeys/request-report/types'

const setUpBookmark = (
  res: Response,
  req: Request,
  bookmarkService: BookmarkService,
  bookmarked?: boolean | undefined,
  isAjax?: boolean | undefined,
) => {
  const showBookmark = bookmarkService.enabled
  let linkText = 'Add bookmark'
  let linkType = 'add'

  const { id, reportId } = req.params as RequestReportRouteParam
  const currentUrl = req.originalUrl || '/'
  const { bookmarkActionEndpoint } = getRouteLocals(res)

  let reportIsBookmarked = false
  if (id && reportId) {
    reportIsBookmarked = <boolean>getActiveJourneyValue(req, { id, reportId }, 'reportIsBookmarked')
  }

  if (reportIsBookmarked || bookmarked) {
    linkText = 'Remove bookmark'
    linkType = 'remove'
  }

  return {
    bookmarkActionEndpoint,
    showBookmark,
    linkText,
    linkType,
    currentUrl,
    isAjax,
  }
}

export { setUpBookmark }

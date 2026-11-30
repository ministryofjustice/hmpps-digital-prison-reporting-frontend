import { RequestHandler } from 'express'

export default class InternalLinkingController {
  GET: RequestHandler = async (_req, res) => {
    const interactiveColummsParams =
      '&columns=field2&columns=field6&columns=field1&columns=field3&columns=field4&columns=field7'
    const interactiveFiltersParams =
      '?filters.field1=value1.1&filters.field3.start=2004-02-01&filters.field3.end=2005-05-04&filters.field7=2004-02-01&filters.field8=value8.1&filters.field8=value8.4'
    const interactiveSortParams = '&sortColumn=field2&sortedAsc=false'
    const interactivePaginationParams = '&selectedPage=1&pageSize=20'

    const preRequestLinks = [
      {
        ids: 'request-examples/request-example-success',
        internalId: 'uniqueInternalRequestId1',
        params: '',
        title: 'No filters applied',
      },
      {
        ids: 'request-examples/request-example-success',
        internalId: 'uniqueInternalRequestId1',
        params:
          '?filters.field1=value1.1&filters.field3.start=2004-02-01&filters.field3.end=2005-05-04&filters.field7=2005-02-02&filters.field8=value8.1&filters.field8=value8.4&sortColumn=field2&sortedAsc=false',
        title: 'Pre-request filters applied',
      },
    ]

    const interactiveFilterslinks = [
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: interactiveFiltersParams,
        title: 'Interactive filters applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: `${interactiveFiltersParams}${interactiveColummsParams}`,
        title: 'Interactive filters and columns applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: `${interactiveFiltersParams}${interactiveSortParams}`,
        title: 'Interactive filters and sort applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: `${interactiveFiltersParams}${interactivePaginationParams}`,
        title: 'Interactive filters and pagination applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: `${interactiveFiltersParams}${interactiveColummsParams}${interactiveSortParams}`,
        title: 'Interactive filters, columns & sort applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId2',
        params: `${interactiveFiltersParams}${interactiveColummsParams}${interactiveSortParams}${interactivePaginationParams}`,
        title: 'Interactive filters, columns, sort, pagination applied',
      },
    ]

    const preInteractiveFiltersLinks = [
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestId3',
        params: interactiveFiltersParams,
        title: 'Interactive filters and pre-filters applied',
      },
    ]

    res.render('views/pages/platform/internalLinking.njk', {
      links: [...preRequestLinks, ...interactiveFilterslinks, ...preInteractiveFiltersLinks],
    })
  }
}

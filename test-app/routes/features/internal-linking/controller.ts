import { RequestHandler } from 'express'

export default class InternalLinkingController {
  GET: RequestHandler = async (_req, res) => {
    // REPORTS

    /** -------------------------------------------------------
     * PRE-REQUEST FILTERS
     */

    const preRequestParams = [
      'filters.field1=value1.1',
      'filters.field3.start=2004-02-01',
      'filters.field3.end=2005-05-04',
      'filters.field7=2005-02-02',
      'filters.field8=value8.1',
      'filters.field8=value8.4',
      'sortColumn=field2',
      'sortedAsc=false',
    ].join('&')

    const preRequestLinks = [
      {
        ids: 'request-examples/request-example-success',
        internalId: 'uniqueInternalRequestId1',
        params: '',
        title: 'No filters applied',
      },
      {
        ids: 'request-examples/request-example-success',
        internalId: 'uniqueInternalRequestId2',
        params: `?${preRequestParams}`,
        title: 'Pre-request filters applied',
      },
    ]

    /** -------------------------------------------------------
     * INTERACTIVE
     */

    const interactiveColummsParams = ['columns=field2', 'columns=field6', 'columns=field1', 'columns=field4'].join('&')

    const interactiveFiltersParams = [
      'filters.field1=value1.1',
      'filters.field2=value2.2',
      'filters.field3.start=2004-02-01',
      'filters.field3.end=2005-05-04',
      'filters.field7=2004-02-02',
      'filters.field8=value8.1&filters.field8=value8.4',
    ].join('&')

    const interactiveSortParams = ['sortColumn=field2', 'sortedAsc=false'].join('&')

    const interactivePaginationParams = ['selectedPage=2', 'pageSize=10'].join('&')

    const interactiveFilterslinks = [
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId1',
        params: ``,
        title: 'Interactive filters no params',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId2',
        params: `?${interactiveFiltersParams}`,
        title: 'Interactive filters applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId3',
        params: `?${interactiveColummsParams}`,
        title: 'Interactive columns applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId4',
        params: `?${interactiveSortParams}`,
        title: 'Interactive sort applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId5',
        params: `?${interactivePaginationParams}`,
        title: 'Interactive pagination applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId6',
        params: `?${interactiveFiltersParams}&${interactiveColummsParams}`,
        title: 'Interactive filters and columns applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId7',
        params: `?${interactiveFiltersParams}&${interactiveSortParams}`,
        title: 'Interactive filters and sort applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId8',
        params: `?${interactiveFiltersParams}&${interactivePaginationParams}`,
        title: 'Interactive filters and pagination applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId9',
        params: `?${interactiveFiltersParams}&${interactiveColummsParams}&${interactiveSortParams}`,
        title: 'Interactive filters, columns & sort applied',
      },
      {
        ids: 'feature-testing/feature-testing-interactive',
        internalId: 'uniqueInternalRequestInteractiveId10',
        params: `?${interactiveFiltersParams}&${interactiveColummsParams}&${interactiveSortParams}&${interactivePaginationParams}`,
        title: 'Interactive filters, columns, sort, pagination applied',
      },
    ]

    /** -------------------------------------------------------
     * PRE & INTERACTIVE
     */

    const preInteractiveFiltersLinks_interactive = [
      'filters.field3.start=2004-02-01',
      'filters.field3.end=2005-05-04',
      'filters.field8=value8.1&filters.field8=value8.2&filters.field8=value8.3',
    ].join('&')

    const preInteractiveFiltersLinks_pre = [
      'filters.field1=value1.3',
      'filters.field2=value2.3',
      'filters.field7=2004-05-01',
    ].join('&')

    const preInteractiveFiltersLinks = [
      {
        ids: 'mock-report/variantId-35',
        internalId: 'uniqueInternalRequestAsyncInteractiveId1',
        params: ``,
        title: 'No Interactive filters or pre-filters applied',
      },
      {
        ids: 'mock-report/variantId-35',
        internalId: 'uniqueInternalRequestAsyncInteractiveId2',
        params: `?${preInteractiveFiltersLinks_interactive}&${preInteractiveFiltersLinks_pre}&${interactiveSortParams}&${interactivePaginationParams}`,
        title: 'Interactive filters and pre-filters applied',
      },
    ]

    // DASHBOARDS

    /** -------------------------------------------------------
     * PRE-REQUEST FILTERS
     */

    const preRequestDashboardParams = ['filters.establishment_id=DEF'].join('&')

    const interactiveRequestDashboardParams = [
      'filters.date.granularity=daily',
      'filters.date.start=2025-02-01',
      'filters.date.end=2026-01-01',
    ].join('&')

    /** -------------------------------------------------------
     * INTERACTIVE FILTERS
     */

    const dashboardLinks = [
      {
        ids: 'feature-testing/test-dashboard-8',
        internalId: 'uniqueInternalRequestDashboardId1',
        params: ``,
        title: 'Dashboard with defaults',
      },
      {
        ids: 'feature-testing/test-dashboard-8',
        internalId: 'uniqueInternalRequestDashboardId2',
        params: `?${preRequestDashboardParams}`,
        title: 'Dashboard with pre-filters',
      },
      {
        ids: 'feature-testing/test-dashboard-8',
        internalId: 'uniqueInternalRequestDashboardId3',
        params: `?${interactiveRequestDashboardParams}`,
        title: 'Dashboard with interactive filters',
      },
      {
        ids: 'feature-testing/test-dashboard-8',
        internalId: 'uniqueInternalRequestDashboardId4',
        params: `?${preRequestDashboardParams}&${interactiveRequestDashboardParams}`,
        title: 'Dashboard with pre and interactive filters',
      },
    ]

    res.render('views/pages/platform/internalLinking.njk', {
      reportlinks: [...preRequestLinks, ...interactiveFilterslinks, ...preInteractiveFiltersLinks],
      dashboardLinks: [...dashboardLinks],
    })
  }
}

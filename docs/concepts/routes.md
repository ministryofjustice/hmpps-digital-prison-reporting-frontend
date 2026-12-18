---
layout: layouts/get-started.njk
title: Reporting routes
subsection: Platform Concept
---

The HMPPS Datahub Library provides a set of predefined routes that applications can integrate to give users access to reporting functionality.

These routes handle the processes involved in requesting, viewing and managing reports and dashboards, using the library's middleware, controllers and utilities.

Applications do not need to implement these processes themselves. Once integrated, users access the functionality by navigating through the provided routes.

The routes are grouped into two main categories:

- **Managing reports:** Routes for discovering, organising and accessing reports and dashboards.
- **Requesting and viewing reports:** Routes for requesting, processing and displaying reporting data.

For instructions on integrating these routes into your application, see the integration guide.

### Contents

- [Route parameters](#route-parameters)
- [Managing reports](#managing-reports)
- [Requesting and viewing reports](#requesting-and-viewing-reports)
- [Synchronous routes](#synchronous-routes)
- [Asynchronous routes](#asynchronous-routes)
- [Further reading](#further-reading)

<hr class='dpr-docs-hr'/>

## Route parameters

The reporting routes use the following parameters:

| Parameter | Description |
|-----------|-------------|
| `:type` | The reporting type: `report` or `dashboard`. |
| `:reportId` | The report or data product ID. |
| `:id` | The report or dashboard variant ID. |
| `:executionId` | Identifies an asynchronous request while it is processing. |
| `:tableId` | Identifies the stored dataset created by an asynchronous request. |

<hr class='dpr-docs-hr'/>

## Managing reports

The library provides routes that allow users to discover, manage and return to reports and dashboards.

### Datahub homepage

```js
/dpr
```

Displays the Datahub homepage, providing access to:

- The report catalogue.
- The user's reports, including previously requested and recently viewed reports.

### Report catalogue

```js
/dpr/report-catalogue
```

Displays the report catalogue, allowing users to browse and discover available reports and dashboards.

Users can select a report or dashboard to begin the request process.

### My reports

```js
/dpr/my-reports
```

Displays the user's My reports page, providing access to:

- **Requested reports:** Reports and dashboards previously requested by the user, including their current status.
- **Recently viewed:** Reports and dashboards the user has recently accessed.
- **Bookmarks:** Reports and dashboards the user has bookmarked, where this functionality is configured.

Each list can also be accessed through its own route:

| Route | Description |
|-------|-------------|
| `/dpr/my-reports/requested-reports/list` | Displays previously requested reports and dashboards. |
| `/dpr/my-reports/recently-viewed/list` | Displays recently viewed reports and dashboards. |
| `/dpr/my-reports/bookmarks/list` | Displays bookmarked reports and dashboards. |

<hr class='dpr-docs-hr'/>

## Requesting and viewing reports

The library provides routes for both synchronous and asynchronous reporting.

These routes manage the process of retrieving data and displaying reports or dashboards.

The request type determines which routes are used and how the data is retrieved.

For more information about the differences between these processes, see:

- [Synchronous requests](./sync-requests)
- [Asynchronous requests](./async-requests)

<hr class='dpr-docs-hr'/>

## Synchronous routes

Synchronous requests retrieve data directly from the master dataset.

The user must remain on the page while the request is processed, and the data is retrieved each time the report or dashboard is loaded.

The synchronous process uses two routes:

1. Load report
2. View report

### Load report

```js
/dpr/view-report/sync/:type/:reportId/:id/load-report
```

This route initiates a synchronous request and displays a loading page while the data is retrieved.

The loading page:

- Displays information about the requested report or dashboard.
- Waits for the data to be retrieved from the master dataset.
- Automatically redirects the user to the view route once the data is ready.

Users must remain on the page until the request completes.

### View report

```js
/dpr/view-report/sync/:type/:reportId/:id/report
```

Displays the requested report or dashboard using data retrieved directly from the master dataset.

Users can interact with the available reporting features, including:

- Applying interactive filters.
- Changing the displayed columns, where supported.
- Downloading or printing the results.

Interactions that require updated data result in further queries against the master dataset.

No separate dataset is created or stored.

<hr class='dpr-docs-hr'/>

## Asynchronous routes

Asynchronous requests prepare and store data in the background, allowing users to leave the page while their request is processed.

The asynchronous process uses three routes:

1. Request report
2. Check request status
3. View report

### Request report

```js
/dpr/request-report/:type/:reportId/:id/filters
```

This is the entry point for requesting a report or dashboard asynchronously.

The route allows users to configure and submit their request, including:

- Selecting available pre-filters to narrow down the master dataset.
- Applying available sorting options.
- Submitting the request for processing.

When the request is submitted, the backend begins preparing the required data.

An `executionId` is returned to identify the request while it is processing.

The user is then directed to the request status route.

### Request status

```js
/dpr/request-report/:type/:reportId/:id/:executionId/status
```

Displays the progress of an asynchronous request while the backend prepares the data.

The status page:

- Shows the current processing status.
- Polls for status updates every second.
- Automatically redirects the user to the report or dashboard when processing completes.

Because processing takes place asynchronously, users can leave or close the page without interrupting the request.

They can return later through My reports to check its status or view the results.

Once processing completes, a `tableId` is returned that identifies the stored dataset created by the request.

This ID is used by the view route to retrieve the prepared data.

### View report

```js
/dpr/view-report/async/:type/:reportId/:id/:tableId/:type
```

Displays the requested report or dashboard using the stored dataset created during asynchronous processing.

The `tableId` identifies the dataset associated with the request.

Users can interact with the available reporting features, including:

- Applying interactive filters.
- Changing the displayed columns, where supported.
- Downloading or printing the results.
- Refreshing the report or dashboard to request updated data.

Unlike synchronous reporting, subsequent data queries use the stored dataset rather than the original master dataset.

The stored dataset remains available for 24 hours, after which the request expires and must be refreshed.

<hr class='dpr-docs-hr'/>

## Further reading

For more information about the reporting processes and the underlying data architecture, see:

- [Datasets and data flow](./datasets-and-workflow): How datasets are retrieved, prepared and used by reports and dashboards.
- [Filtering](./filtering): How pre-filters and interactive filters work.
- [Asynchronous requests](./async-requests): The asynchronous request lifecycle, including background processing and report expiry.
- [Synchronous requests](./sync-requests): How synchronous requests retrieve data directly from master datasets.

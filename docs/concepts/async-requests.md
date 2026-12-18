---
layout: layouts/get-started.njk
title: Asynchronous requests
subsection: Platform Concept
---

The reporting system supports two methods of requesting reports and dashboards: synchronous and asynchronous.

Asynchronous requests are the primary method used throughout the system, offering more features and flexibility when working with large datasets.

Unlike synchronous requests, which require users to wait for the request to complete, asynchronous requests are processed in the background. This allows users to leave the page and return when their data is ready.

## Contents

- [How asynchronous requests work](#how-asynchronous-requests-work)
- [Why use asynchronous requests](#why-use-asynchronous-requests)

<hr class='dpr-docs-hr'/>

## How asynchronous requests work

When a user requests a report or dashboard, the system processes the request in the background, prepares the required data and stores it for viewing.

### 1. Requesting a report or dashboard

Before requesting a report or dashboard, users can select any available pre-filters to narrow down the data they need.

Once the user submits their request:

1. The request is sent to the backend for processing.
2. The selected pre-filters are applied to the master dataset.
3. The required data is collected and stored in a new table.
4. A unique table ID is associated with the request, allowing the system to identify and retrieve the resulting dataset.

The time taken to process a request can vary depending on the size of the dataset and the complexity of the query.

### 2. Processing the request

While the request is being processed, users are shown a status page with updates on its progress.

Because processing takes place asynchronously in the backend, users do not need to remain on this page.

Users can:

- **Wait for the request to complete:** The status page continues to provide progress updates. Once the data is ready, the user is automatically redirected to the report or dashboard.
- **Leave and return later:** Users can navigate away or close the page without interrupting the request. They can return to the system when their data is ready.

This is particularly useful for requests involving large datasets or complex queries that may take longer to complete.

### 3. Accessing requested reports

Users can access their requests through the **My reports** component as part of the DPR homepage route.

This provides a list of previously requested, and viewed reports, along with their current status.

From here, users can:

- Check whether a request is still processing.
- View a report or dashboard once its status is ready.
- Return to previously requested data without submitting the same request again.

When a request is ready, users can select **View report** to open the report or dashboard.

### 4. Viewing and interacting with the data

Once a request has completed, the report or dashboard is displayed using the dataset created during processing.

Users can interact with this data without creating a new dataset.

Depending on the report or dashboard, available features include:

- **Interactive filters:** Refine the displayed data using the dataset created by the original request.
- **Column selection:** Reports can allow users to change which columns are displayed.

These interactions use the existing dataset, avoiding the need to query the original master dataset again.

This helps improve performance, particularly when working with large datasets.

### 5. Refreshing the data

The dataset created by an asynchronous request represents the data available at the time the request was processed.

It does not automatically update when the underlying master dataset changes.

To retrieve fresh data, users can select **Refresh** from the report or dashboard view.

This takes the user back to the request page, where they can submit a new request.

The new request is processed in the background and creates a new dataset containing the latest available data.

### 6. Report expiry

Asynchronous requests remain available for **24 hours**.

After this period, the request expires and its data can no longer be viewed.

Expired reports and dashboards must be refreshed to create a new request and retrieve fresh data.

This ensures that users do not continue working with outdated datasets indefinitely.

<hr class='dpr-docs-hr'/>

## Why use asynchronous requests

Asynchronous processing provides several benefits:

- **Handles large datasets:** Requests can process large amounts of data without requiring users to wait on the page.
- **Background processing:** Users can continue with other tasks while their request is being prepared.
- **Progress updates:** Users can monitor the status of their requests.
- **Improved performance:** Once processed, interactions are performed against a smaller, stored dataset rather than repeatedly querying the master dataset.
- **Reusable results:** Users can return to previously requested reports and dashboards without processing the same request again.
- **Data freshness:** Reports have a defined lifespan, with the option to refresh them when new data is required.

Together, these features provide a more flexible and efficient way of requesting and working with reporting data.

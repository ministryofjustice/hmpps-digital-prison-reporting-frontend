---
layout: layouts/get-started.njk
title: Synchronous requests
subsection: Platform Concept
---

The reporting system supports both synchronous and asynchronous requests for reports and dashboards.

Synchronous requests retrieve data directly from the master dataset, without creating or storing a separate dataset.

Unlike asynchronous requests, synchronous requests must complete before the user can view the results. Users must remain on the page while the request is processing.

## Contents

- [How synchronous requests work](#how-synchronous-requests-work)
- [Performance considerations](#performance-considerations)
- [Synchronous vs asynchronous requests](#synchronous-vs-asynchronous-requests)
- [When to use synchronous requests](#when-to-use-synchronous-requests)

<hr class='dpr-docs-hr'/>

## How synchronous requests work

When a user requests a report or dashboard, the system queries the master dataset and returns the results directly.

### 1. Requesting a report or dashboard

Unlike asynchronous requests, synchronous requests do not support pre-filters.

When a user requests a report or dashboard:

1. The request is sent to the backend for processing.
2. The master dataset is queried to retrieve the required data.
3. The results are returned directly to the application.
4. The report or dashboard is displayed using the returned data.

No separate table is created, and the results are not stored for subsequent requests.

The time taken to load a report or dashboard depends on the size of the dataset and the complexity of the query.

### 2. Processing the request

Synchronous requests are processed while the user waits for a response.

Unlike asynchronous requests, processing does not continue independently if the user leaves the page.

Users must remain on the page until the request completes. Navigating away or closing the page before completion means the request is lost.

There is no background processing or option to return later to retrieve the results.

### 3. Viewing and interacting with the data

Once the request completes, the report or dashboard is displayed using the data returned from the master dataset.

Users can interact with the results using the available features, including:

- **Interactive filters:** Refine the displayed data by querying the master dataset again.
- **Column selection:** Reports can allow users to change which columns are displayed.
- **Downloads:** Download data in an available format.
- **Printing:** Print the displayed report or dashboard.

Unlike asynchronous requests, synchronous requests do not have a stored dataset to query.

Each request retrieves data directly from the master dataset, which can result in longer loading times, particularly when applying interactive filters.

### 4. Reloading the data

Synchronous reports and dashboards retrieve their data each time they are loaded.

Because the data is queried directly from the master dataset, there is no stored dataset to refresh or expire.

Each new request retrieves the data currently available from the master dataset.

<hr class='dpr-docs-hr'/>

## Performance considerations

Synchronous requests are generally better suited to smaller datasets or queries that can return results quickly.

Because every request queries the master dataset, performance can be affected by:

- **Dataset size:** Larger datasets may take longer to query.
- **Query complexity:** More complex queries can increase processing time.
- **Interactive filtering:** Each filter change requires another query against the master dataset.
- **Repeated requests:** Data must be retrieved again each time the report or dashboard is loaded.

For larger datasets or more complex reporting requirements, asynchronous requests are generally preferable.

<hr class='dpr-docs-hr'/>

## Synchronous vs asynchronous requests

| Feature                          | Synchronous                          | Asynchronous                               |
| -------------------------------- | ------------------------------------ | ------------------------------------------ |
| Pre-filters                      | Not supported                        | Supported                                  |
| Data source                      | Master dataset                       | Stored subset of master dataset            |
| Background processing            | No                                   | Yes                                        |
| Users can leave while processing | No                                   | Yes                                        |
| Progress updates                 | No                                   | Yes                                        |
| Separate data table              | No                                   | Yes                                        |
| Interactive filters              | Query the master dataset             | Query the stored subset                    |
| Data retrieval                   | Every request                        | Initial request creates a reusable dataset |
| My reports                       | Not available                        | Available                                  |
| Data expiry                      | Not applicable                       | After 24 hours                             |
| Performance                      | Depends on querying the full dataset | Subsequent queries use a smaller dataset   |

<hr class='dpr-docs-hr'/>

## When to use synchronous requests

Synchronous requests may be suitable when:

- The dataset is relatively small.
- Queries are simple and return results quickly.
- Pre-filtering is not required.
- Users need to retrieve data directly from the master dataset.

For larger datasets, complex queries or reports requiring pre-filters, asynchronous requests provide a more flexible and efficient approach.

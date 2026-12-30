---
layout: layouts/get-started.njk
title: Datasets and data flow
subsection: Platform Concept
---

## Contents

- [Overview](#overview)
- [Master datasets](#master-datasets)
- [Datasets and reporting](#datasets-and-reporting)
- [Retrieving data](#retrieving-data)
- [Stored datasets and table IDs](#stored-datasets-and-table-ids)
- [Filtering and data flow](#filtering-and-data-flow)
- [Data freshness](#data-freshness)
- [Performance considerations](#performance-considerations)
- [Summary](#summary)

<hr class='dpr-docs-hr'/>

## Overview

The reporting system separates the process of retrieving and preparing data from the process of presenting it.

Reports and dashboards use the same underlying data retrieval mechanisms but provide different ways of displaying and interacting with the results.

Each report or dashboard definition is backed by a single dataset. Data can be retrieved directly from a master dataset or from a smaller, stored subset of that dataset, depending on the request type.

Reports and dashboards should use focused datasets with simple queries wherever possible. Keeping datasets small and queries straightforward helps improve performance, particularly when working with large volumes of data.

Where dashboards require multiple datasets, parent-child dashboards allow them to be presented together without combining them into a single dataset.

<hr class='dpr-docs-hr'/>

## Master datasets

Master datasets are the primary source of data used by reports and dashboards.

They contain the data available for reporting and are queried whenever the system needs to retrieve or prepare data.

Depending on the report or dashboard, a master dataset may contain a large volume of records. Querying this data can take time, particularly when applying complex filters or retrieving large amounts of information.

To manage this, the reporting system supports two approaches to retrieving data:

- **Synchronous requests:** Query the master dataset directly and return the results.
- **Asynchronous requests:** Query the master dataset to create a smaller, stored subset that can be used for subsequent queries.

Both approaches use the same underlying data but differ in how it is retrieved, stored and accessed.

<hr class='dpr-docs-hr'/>

## Datasets and reporting

Each report or dashboard definition is backed by a single dataset.

The dataset provides the information needed to populate a report or its visualisations.

### Keeping datasets focused

Reports and dashboards should use datasets that are focused on the information they need to present.

Large, complex datasets can result in slower queries and longer loading times, particularly when applying filters or retrieving large amounts of data.

Where possible:

- Keep datasets small and focused on a specific reporting requirement.
- Avoid unnecessarily complex queries that combine large amounts of data.
- Only retrieve the data needed for the report or dashboard.
- Prefer smaller, more focused reports and dashboards over large, complex ones.

This helps improve performance and makes reports and dashboards easier to maintain.

### Working with multiple datasets

When a dashboard needs to present information from multiple datasets, parent-child dashboards are the recommended approach.

Parent-child dashboards allow multiple dashboard definitions to be combined into a single view, with each definition retaining its own dataset.

This means:

- Each dataset can remain focused on a specific reporting requirement.
- Different datasets can be queried independently.
- Visualisations from multiple datasets can be presented together.
- Compatible filters can be shared across the combined dashboard.

This avoids the need to create a single large, complex dataset to support every visualisation.

Where possible, authors should favour smaller, focused datasets and use parent-child dashboards when information from multiple datasets needs to be presented together.

<hr class='dpr-docs-hr'/>

## Retrieving data

The way data is retrieved depends on whether a report or dashboard uses synchronous or asynchronous requests.

### Synchronous data retrieval

Synchronous requests retrieve data directly from the master dataset.

When a request is made:

1. The application sends a request to retrieve the required data.
2. The master dataset is queried.
3. The results are returned directly to the application.
4. The report or dashboard displays the returned data.

No separate dataset is created or stored.

Each time the report or dashboard is loaded, or an interactive filter is applied, a new query is made against the master dataset.

This means the data is retrieved each time it is needed, but it can also result in longer loading times when working with large datasets or complex queries.

For more information, see [Synchronous requests](./synchronous-requests).

### Asynchronous data retrieval

Asynchronous requests use a different approach, separating the initial data preparation from subsequent interactions.

When a request is made:

1. The user selects any available pre-filters.
2. The application submits the request for background processing.
3. The master dataset is queried using the selected pre-filters.
4. The resulting data is stored in a new table.
5. A unique table ID identifies the stored dataset.
6. Once processing completes, the stored dataset becomes available for viewing.

Reports and dashboards then retrieve their data from this stored dataset rather than querying the original master dataset.

Subsequent interactions, such as applying interactive filters, use the stored dataset.

This avoids repeatedly querying the full master dataset and can significantly improve performance.

For more information, see [Asynchronous requests](./asynchronous-requests).

<hr class='dpr-docs-hr'/>

## Stored datasets and table IDs

Stored datasets are created as part of the asynchronous request process.

They contain the subset of data retrieved from the master dataset using the selected pre-filters.

Each stored dataset is associated with a unique **table ID**, which allows the system to identify and retrieve the data associated with a particular request.

### Why are stored datasets used?

Stored datasets provide several benefits:

- **Reduced query times:** Subsequent queries operate against a smaller dataset rather than the full master dataset.
- **Reusable data:** The same dataset can be queried multiple times without repeating the initial data preparation.
- **Improved responsiveness:** Interactive filters and other interactions can return results more quickly.
- **Independent processing:** The initial dataset can be prepared in the background without requiring the user to remain on the request page.

### How table IDs are used

When an asynchronous request completes, its table ID is used to identify the stored dataset.

The application uses this ID when requesting data for the report or dashboard.

For example:

1. A user requests a report containing data for a particular establishment.
2. The system queries the master dataset and creates a table containing the relevant records.
3. The new table is assigned a unique table ID.
4. The report uses this table ID when retrieving its data.
5. Any subsequent interactive filtering queries the same stored dataset.

The table ID allows the system to reuse the prepared data throughout the lifetime of the request.

<hr class='dpr-docs-hr'/>

## Filtering and data flow

Filters determine which records are retrieved and displayed.

The way filters affect data flow depends on the request type.

### Pre-filters

Pre-filters are available for asynchronous requests and are applied when the initial dataset is created.

They determine which records from the master dataset are included in the stored subset.

Once the dataset has been created, records excluded by the pre-filters are no longer available to subsequent queries against that dataset.

To change the initial selection, a new request must be made.

### Interactive filters

Interactive filters allow users to refine the data displayed in a report or dashboard.

Unlike pre-filters, they do not create a new stored dataset.

Instead, they query the existing data source:

- **Synchronous requests:** Interactive filters query the master dataset directly.
- **Asynchronous requests:** Interactive filters query the stored dataset identified by the table ID.

This distinction is important because it affects both the data available for filtering and the time taken to retrieve results.

For more information, see [Filtering](./filtering).

<hr class='dpr-docs-hr'/>

## Data freshness

The reporting system handles data freshness differently depending on the request type.

### Synchronous requests

Synchronous requests retrieve data directly from the master dataset each time a request is made.

This means the results reflect the data available in the master dataset at the time of the query.

There is no stored dataset to refresh or expire.

### Asynchronous requests

Asynchronous requests create a stored dataset containing the data retrieved during the initial processing.

This dataset represents the data available when the request was processed.

Changes to the master dataset are not automatically reflected in an existing stored dataset.

To retrieve updated data, users must make a new request.

This creates a new stored dataset using the latest available data from the master dataset.

### Dataset expiry

Stored datasets created by asynchronous requests remain available for **24 hours**.

After this period, the request expires and the stored data can no longer be viewed.

Users must refresh the report or dashboard to submit a new request and retrieve fresh data.

This prevents stored datasets from being used indefinitely and encourages users to work with up-to-date information.

<hr class='dpr-docs-hr'/>

## Performance considerations

The choice between synchronous and asynchronous requests has an important impact on performance.

However, regardless of the request type, keeping datasets focused and queries simple is one of the most effective ways to improve performance.

### Querying master datasets

Master datasets can contain large amounts of data.

Queries against these datasets may take longer depending on:

- The number of records being queried.
- The complexity of the query.
- The filters being applied.
- The amount of data being returned.

With synchronous requests, these factors affect every request, including interactive filtering.

### Querying stored datasets

Asynchronous requests reduce the need to repeatedly query the master dataset.

The initial request may take longer because the system needs to prepare and store the required data.

However, once the dataset has been created, subsequent queries can be much faster because they operate against a smaller subset.

This is particularly beneficial when users need to apply multiple interactive filters or repeatedly explore the same data.

### Designing for performance

Good performance starts with how datasets, reports and dashboards are designed.

Authors should:

- **Keep queries simple:** Avoid unnecessary joins, complex calculations and large data transformations.
- **Keep datasets focused:** Only include the information needed for the reporting requirement.
- **Keep reports and dashboards focused:** Avoid creating large reports or dashboards that attempt to cover too many reporting requirements.
- **Use parent-child dashboards:** When multiple datasets are needed, use parent-child dashboards rather than combining everything into a single large dataset.
- **Consider the request type:** Use asynchronous requests for larger datasets or more complex queries where preparing a reusable dataset can improve performance.

Even with asynchronous processing, large and complex queries can take considerable time to complete.

Asynchronous processing improves how these requests are handled, but it does not remove the cost of querying and preparing large amounts of data.

### Choosing the appropriate request type

Synchronous requests may be suitable for smaller datasets and simple queries that return results quickly.

Asynchronous requests are generally better suited to larger datasets or more complex reporting requirements, where preparing a reusable dataset can improve performance.

Both approaches provide access to reporting data, but asynchronous requests offer additional flexibility by separating data preparation from data interaction.

<hr class='dpr-docs-hr'/>

## Summary

The reporting system uses master datasets as the source of data for reports and dashboards.

Each report or dashboard definition is backed by a single dataset, and authors should aim to keep these datasets small and focused.

Synchronous requests query master datasets directly each time data is needed.

Asynchronous requests create a stored subset of the master dataset, identified by a unique table ID, which can be reused for subsequent queries.

When dashboards require multiple datasets, parent-child dashboards allow them to be presented together while keeping their datasets independent.

By keeping datasets focused, queries simple and data retrieval separate from presentation, the system can support flexible reporting while maintaining good performance.

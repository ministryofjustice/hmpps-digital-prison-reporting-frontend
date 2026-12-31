---
layout: layouts/reports.njk
title: Reports
---

The HMPPS Datahub Library provides the functionality to request, view and interact with reports through a set of predefined routes.

Reports present data in a tabular format, allowing users to explore, filter and download information from a dataset.

Each report is configured through a Data Product Definition (DPD), which describes its dataset, available filters, columns and other properties. The library retrieves these definitions through an API and uses them to provide the appropriate reporting functionality.

<hr class='dpr-docs-hr'/>

## How reports work

Each report is backed by a single dataset and can be requested either synchronously or asynchronously.

- **Asynchronous reports:** Data is prepared in the background and stored for subsequent queries. Users can leave while their request is processing and return when the report is ready.
- **Synchronous reports:** Data is retrieved directly from the master dataset each time the report is loaded. Users must wait for the request to complete.

For more information about these processes, see the asynchronous and synchronous request guides.

<hr class='dpr-docs-hr'/>

## Report features

The library provides a range of features for viewing and interacting with report data.

Depending on the report's configuration, users can:

- **Filter data:** Apply interactive filters to refine the displayed results.
- **Manage columns:** Choose which columns are displayed in the report.
- **Sort data:** Change the order in which records are displayed.
- **Download data:** Export report data in an available format.
- **Print reports:** Print the displayed report.
- **Refresh data:** Request an updated dataset for asynchronous reports.

These features are provided through the library's reporting routes and are available according to the report's definition.

<hr class='dpr-docs-hr'/>

## Report configuration

Reports are configured through Data Product Definitions (DPDs).

A report definition determines the dataset used, the columns available for display, the filters that can be applied and other reporting options.

The frontend library interprets these definitions to determine how the report is presented and which features are available.

This documentation focuses on how reports behave within the frontend library. For detailed guidance on creating and configuring report definitions, refer to the dedicated DPD documentation.

<hr class='dpr-docs-hr'/>

## Further reading

- [Datasets and data flow](./concepts/datasets-and-workflow): Understand how reporting data is retrieved and prepared.
- [Filtering](./concepts/filtering): Learn how pre-filters and interactive filters work.
- [Asynchronous requests](./concepts/async-requests): Understand background processing, stored datasets and report expiry.
- [Synchronous requests](./concepts/sync-requests): Learn how reports retrieve data directly from master datasets.
- [Reporting routes](./concepts/routes): Learn how reports retrieve data directly from master datasets.

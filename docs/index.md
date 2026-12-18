---
layout: layouts/get-started.njk
title: Datahub Reporting Overview
---

The HMPPS Datahub Library provides a consistent way to integrate reports and dashboards into applications across the DPS programme.

Built using the [GOV.UK Design System](https://design-system.service.gov.uk/) and [MoJ Pattern Library](https://design-patterns.service.justice.gov.uk/), it provides reusable reporting functionality so developers can focus on their applications rather than building reporting features from scratch.

## Getting started

To integrate the library into your application, follow the integration guide.

The guide covers how to set up the library and make its reporting functionality available within your application.

## Explore the documentation

Use the navigation to explore the documentation.

The documentation is organised into the following sections:

- **Concepts** Understand how the reporting system works, including datasets, data flow and reporting requests.
- **Features** Learn about additional functionality provided by the library, including managing reports.
- **Integration** Learn how to integrate the library into your service.
- **Reports** Learn how reports work and the functionality available to users.
- **Dashboards** Explore dashboard visualisations, filtering and data requirements.

## How the library works

The HMPPS Datahub Library provides a set of routes that applications can integrate to give users access to reporting functionality.

These routes handle processes such as requesting, viewing and interacting with reports and dashboards, using the library's middleware, controllers and utilities.

Developers do not need to implement these processes themselves or call the underlying functions directly.

### Data Product Definitions

Reports and dashboards are configured through Data Product Definitions (DPDs).

These definitions describe datasets, filters, visualisations and other properties. They are retrieved through an API and interpreted by the frontend library.

This documentation focuses on how the frontend library uses these definitions and the functionality it provides.

For comprehensive guidance on creating and configuring Data Product Definitions, see the [DPD documentation](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

## Contributing

You can contribute to the HMPPS Datahub Library by commenting on [existing discussions](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/discussions) or starting a [new discussion](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/discussions/new) on GitHub.

## Changelog

See the [Changelog](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/blob/main/CHANGELOG.md) for details of changes to the library.

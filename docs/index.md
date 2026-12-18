---
layout: layouts/get-started.njk
title: Get started
---

The HMPPS Datahub Library is designed to help present data consistently across the DPS programme.

It uses and extends the following libraries:

- [GOV.UK Design System](https://design-system.service.gov.uk/)
- [MoJ Pattern Library](https://design-patterns.service.justice.gov.uk/)

## About this library

This documentation covers the frontend reporting library and the functionality it provides to applications integrating with the reporting system.

The library provides a set of routes that applications can integrate to give users access to reporting functionality, including requesting, viewing and interacting with reports and dashboards.

These routes handle the reporting processes using the library's middleware, controllers and utilities. Developers do not need to implement these processes themselves or call the underlying functions directly.

Reports and dashboards are configured through Data Product Definitions (DPDs), which describe their datasets, filters, visualisations and other properties. These definitions are retrieved through an API and interpreted by the frontend library.

While this documentation includes examples of DPD configuration where relevant, it focuses on how the frontend library uses these definitions and the functionality it provides.

For comprehensive guidance on creating and configuring Data Product Definitions, refer to the dedicated [DPD documentation](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

## Using the Library

For a guide on how to integrate the component library into your project, see the [How to guide](/integration-guides/integrating-the-library)

## Contributing to the Library

You can contribute to the HMPPS Datahub Library by commenting on [existing discussions](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/discussions) or starting a [new discussion](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/discussions/new) on GitHub.

## Change log

The changelog can be found here: [Changelog](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-frontend/blob/main/CHANGELOG.md)

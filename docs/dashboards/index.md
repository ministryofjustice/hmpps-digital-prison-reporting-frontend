---
layout: layouts/dashboards.njk
title: Dashboards
---

Dashboards present data through a collection of visualisations, making information easier to understand, explore and compare.

They can combine different visualisation types to present related information in a single view.

<hr class='dpr-docs-hr'/>

## Structure

A dashboard's structure is defined by its [dashboard definition](./dashboard-definition).

A dashboard consists of:

- A title and description.
- Zero or more **sections** used to organise content.
- Zero or more **visualisations** within each section.

Sections help group related visualisations, making dashboards easier to navigate and understand.

<hr class='dpr-docs-hr'/>

## Visualisations

Each visualisation is configured using a [visualisation definition](./visualisations), which determines how its data is presented.

The following visualisation types are supported:

- [`list`](/dashboards/visualisations/list)
- [`scorecard`](/dashboards/visualisations/scorecard-vis)
- [`scorecard-group`](/dashboards/visualisations/scorecard-group)
- [`bar`](/dashboards/visualisations/bar-vis)
- [`line`](/dashboards/visualisations/line-vis)
- [`doughnut`](/dashboards/visualisations/doughnut)
- [`matrix-timeseries`](/dashboards/visualisations/matrix-timeseries)
- [`line-timeseries`](/dashboards/visualisations/line-timeseries)
- [`boxplot`](/dashboards/visualisations/boxplot)

Different visualisation types are suited to different reporting requirements, such as comparing values, identifying trends or presenting summary statistics.

<hr class='dpr-docs-hr'/>

## Data

Each dashboard definition is backed by a **single master dataset**.

Individual visualisations use smaller datasets derived from the master dataset, containing the information needed to produce each visualisation.

For more information, see [Visualisation dataset](./visualisations/visualisation-dataset).

Where information from multiple datasets is required, [parent-child dashboards](./parent-child-dashboards) allow multiple dashboard definitions to be presented together, while each retains its own dataset.

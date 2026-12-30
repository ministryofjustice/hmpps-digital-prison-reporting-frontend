---
layout: layouts/get-started.njk
title: Filtering
subsection: Platform Concept
---

The reporting system supports both pre-filters and interactive filters, allowing users to control which data is included in a report or dashboard.

Filters are applied at different stages, with pre-filters determining the initial dataset and interactive filters allowing users to further refine the results.

## Contents

- [Pre-filters](#pre-filters)
- [Interactive filters](#interactive-filters)
- [How filters are applied](#how-filters-are-applied)
- [Filter scope](#filter-scope)

<hr class='dpr-docs-hr'/>

## Pre-filters

Pre-filters are used to narrow down a master dataset before a report or dashboard is displayed.

- Users select their filter values before requesting the data.
- The selected values are used to query the master dataset and create a smaller subset of data.
- This subset is stored in a new table and used as the data source for subsequent queries.
- Pre-filters cannot be changed without requesting a new dataset.

<hr class='dpr-docs-hr'/>

## Interactive filters

Interactive filters allow users to refine the displayed data without creating a new dataset.

- Interactive filters are available when viewing a report or dashboard.
- Users can change their values and apply them to refresh the displayed data.
- Interactive filters are applied to the dataset created by the pre-filters, rather than the original master dataset.
- This allows queries to run against a smaller dataset, improving performance.

<hr class='dpr-docs-hr'/>

## How filters are applied

When a user requests data:

1. The user selects any required pre-filter values.
2. The selected values are used to query the master dataset.
3. A new table is created containing the filtered subset of data.
4. The report or dashboard loads its data from this table.
5. Any interactive filters are applied against this subset when the user updates the displayed data.

For example, a report or dashboard might define the following filters:

- **Establishment**: A pre-filter used to select a prison before requesting the data.
- **Date range**: An interactive filter allowing users to change the reporting period.

The establishment pre-filter determines which records are included in the initial dataset. The date range filter then allows users to narrow down those records without querying the original master dataset again.

<hr class='dpr-docs-hr'/>

## Filter scope

Pre-filters determine the initial dataset available for querying. Interactive filters are then applied to this dataset according to their filter definitions.

Interactive filters can only refine the data included in the initial subset. To access records excluded by the pre-filters, users must request a new dataset with different pre-filter values.

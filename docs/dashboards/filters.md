---
layout: layouts/dashboards.njk
title: Filtering
subsection: Dashboards
---

Dashboard filters allow users to control which data is displayed in a dashboard.

Standard dashboards use filters defined on a single dataset, while parent-child dashboards can combine filters from multiple dashboard definitions into a shared interface.

## Contents

- [Defining dashboard filters](#defining-dashboard-filters)
- [Parent-child dashboards](#parent-child-dashboards)
- [Merging dashboard filters](#merging-dashboard-filters)

<hr class='dpr-docs-hr'/>

## Defining dashboard filters

Dashboard filters are defined on the dataset within the data product definition.

For general guidance on configuring filters, see [Filter authoring guidance](/features/filtering/authoring-guidance)..

For an explanation of how pre-filters and interactive filters work, see [Filtering](/concepts/filtering).

<hr class='dpr-docs-hr'/>

## Parent-child dashboards

Parent-child dashboards allow filters from multiple dashboard variants to be displayed together in a single filter panel.

Each dashboard variant retains its own dataset. For more information, see [Datasets and data flow](/concepts/datasets-and-workflow).

Although filters are displayed together, each filter only affects the dataset that defined it. When filters are submitted, their values are automatically routed to the appropriate dashboard variants.

Authors can choose whether filters are displayed separately or merged into a single shared filter.

### Separate filters

Use different filter IDs when filters should be displayed independently.

For example, a parent dashboard could define a `parentDaterange` filter while a child dashboard defines a `childDaterange` filter.

Both filters would appear in the filter panel, allowing users to select different date ranges for each dashboard.

Each filter only affects the dataset in which it is defined.

### Shared filters

Use the same filter ID when filters should be shared between dashboard variants.

For example, if both the parent and child dashboards define a `date` filter, these can be merged into a single shared filter.

Users select a date range once, and the selected value is applied to both datasets.

Shared filters must have compatible configurations. See [Merging dashboard filters](#merging-dashboard-filters) for the rules and examples.

<hr class='dpr-docs-hr'/>

## Merging dashboard filters

When multiple dashboard variants define compatible filters with the same ID, those filters are merged into a single shared filter.

This allows users to apply the same filter value across multiple datasets without having to configure each filter separately.

Filters must meet certain compatibility requirements before they can be merged. Some settings must match exactly, while others can be combined.

This section explains the merging rules, with examples of valid and invalid configurations.

### Contents

- [Filter compatibility](#filter-compatibility)
- [Default values](#default-values)
- [Static options](#static-options)
- [Date range constraints](#date-range-constraints)
- [Configuration errors](#configuration-errors)

<hr class='dpr-docs-hr'/>

### Filter compatibility

Filters with the same ID must have compatible configurations to be merged.

The following rules apply:

- **Filter type:** Filters must have the same type.
- **Interactive status:** Interactive filters and pre-filters are handled separately. They can share the same ID without being merged.
- **Mandatory filters:** If any filter is mandatory, the merged filter will also be mandatory.
- **Default values:** If multiple filters define default values, those values must match.
- **Static options:** Filters that support static options must define identical options, including their names, display values and order.
- **Date range constraints:** Date range filters must have overlapping ranges where `min` and `max` are configured.

For more information about default values, static options and date range constraints, see the sections below.

If filters with the same ID have incompatible configurations, the dashboard will fail validation and display an error explaining the conflicts.

Authors should use different filter IDs when filters need different configurations or should operate independently.

<hr class='dpr-docs-hr'/>

### Default values

When using the same filter ID across multiple dashboard variants, default values should be consistent.

If only one filter defines a default value, that value is used by the merged filter. If multiple filters define defaults, those values must match.

#### No defaults

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange"
  }
}
```

The merged filter will have no default value.

#### One default

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2025-03-02 - 2026-03-01"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange"
  }
}
```

The merged filter will use:

```js
"defaultValue": "2025-03-02 - 2026-03-01"
```

The default can be defined by any dashboard variant. It does not need to be defined by the parent.

#### Matching defaults

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2025-03-02 - 2026-03-02"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2025-03-02 - 2026-03-02"
  }
}
```

The filters will be merged and the default value preserved.

#### Conflicting defaults

Filters with the same ID cannot be merged when they define different default values.

For example:

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2025-03-02 - 2026-03-02"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2024-03-02 - 2025-03-02"
  }
}
```

This will produce a validation error:

```txt
Cannot merge dashboard filters:
- Filter 'date': default values do not match
```

To resolve this, authors should either:

- Use matching default values to create a shared filter.
- Use different filter IDs to create separate filters.

<hr class='dpr-docs-hr'/>

### Static options

Filters that support static options require additional validation when being merged.

This applies to the following filter types:

- Select
- Radio
- Autocomplete
- Autocomplete multi
- Multiselect

When multiple dashboard variants define a filter with the same ID, their `staticOptions` must match exactly.

This includes:

- The option `name`.
- The option `display` value.
- The order in which options are defined.

#### Matching options

```js
// Parent dataset:
{
  "name": "status",
  "filter": {
    "type": "Select",
    "staticoptions": [
      { "name": "active", "display": "Active" },
      { "name": "inactive", "display": "Inactive" }
    ]
  }
}

// Child dataset:
{
  "name": "status",
  "filter": {
    "type": "Select",
    "staticoptions": [
      { "name": "active", "display": "Active" },
      { "name": "inactive", "display": "Inactive" }
    ]
  }
}
```

These filters will be merged into a single shared filter.

#### Conflicting options

If the options differ in name, display value or order, the filters cannot be merged.

The dashboard will fail validation:

```txt
Cannot merge dashboard filters:
- Filter 'status': static options do not match
```

Authors should ensure that shared filters define identical static options.

If different options are required, use different filter IDs.

<hr class='dpr-docs-hr'/>

### Date range constraints

Date range filters support optional `min` and `max` values.

When date range filters are merged, the resulting filter uses the intersection of all configured ranges. This ensures users can only select dates that are valid for every dataset sharing the filter.

The following rules apply:

- **Minimum (`min`):** Use the latest configured minimum.
- **Maximum (`max`):** Use the earliest configured maximum.
- **Missing bounds:** If only one filter defines a bound, use that value. If neither defines it, the bound remains unrestricted.

#### Merging date ranges

For example, consider two dashboards with different date constraints:

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
    "max": "2025-12-31"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2022-01-01",
    "max": "2024-12-31"
  }
}
```

The merged filter uses the overlapping range:

```js
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2022-01-01",
    "max": "2024-12-31"
  }
}
```

The same rules apply when only one bound is configured. For example, if the parent defines `min` and the child defines `max`, the merged filter will use both values.

#### Non-overlapping ranges

Date range filters can only be merged when their configured ranges overlap.

For example:

- Parent: `2020-01-01` to `2021-12-31`
- Child: `2023-01-01` to `2024-12-31`

These ranges do not overlap, so there is no valid date range that can be applied to both datasets.

The dashboard will fail validation:

```txt
Cannot merge dashboard filters:
- Filter 'date': date ranges do not overlap (min: 2023-01-01, max: 2021-12-31)
```

Authors should either adjust the date constraints to provide an overlapping range or use different filter IDs to keep them separate.

#### Default values and date ranges

When a date range default value is present, it will be constrained to fit within the merged `min` and `max`.

For example:

```js
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2003-02-01 - 2006-05-04"
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2004-02-01",
    "max": "2007-05-04"
  }
}
```

Produces:

```js
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2004-02-01 - 2006-05-04",
    "min": "2004-02-01",
    "max": "2007-05-04"
  }
}
```

If the default range falls entirely outside the merged bounds, the default value is removed.

Authors should ensure that default values are appropriate for the date constraints defined across all dashboard variants.

<hr class='dpr-docs-hr'/>

### Configuration errors

When filters with the same ID have incompatible configurations, the dashboard will fail validation.

The system collects all filter merge validation errors and reports them together, allowing authors to identify and resolve multiple issues at once.

For example:

```txt
Cannot merge dashboard filters:
- Filter 'establishment': static options do not match
- Filter 'date': default values do not match
- Filter 'category': filter types do not match
- Filter 'reporting_period': date ranges do not overlap (min: 2025-01-01, max: 2024-12-31)
```

To resolve these errors, authors should either:

- Align the configurations of filters intended to be shared.
- Use different filter IDs when filters should remain independent.

Filters with the same ID and interactive status must have compatible configurations.

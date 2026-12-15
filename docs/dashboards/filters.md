---
layout: layouts/dashboards.njk
title: Filters
subsection: Dashboards
---

## Defining dashboard filters

Dashboard filters are defined directly on the dataset in the Data product defintion. See [here](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema) for more info on how to do this.

## Filtering standard dashboards

Standard dashboards (those without parent-child relationships) support both pre-filters and interactive filters, allowing users to control which data is displayed.

Unlike parent-child dashboards, standard dashboards have a single dashboard definition, so there is no need to merge filters or determine which dashboard a filter belongs to.

## Parent Child Dashboard

Parent child dashboards allow filter definitions from multiple dashboard variants to be rendered in a single filter panel.

Although filters may be displayed together, each filter only affects the dataset that defined it. When filters are submitted, they are automatically routed to the appropriate dashboard variants before report execution.

Shared filters are the exception to this rule. When multiple dashboard variants define the same filter, the filter may be merged into a single shared filter. In this case, the filter value is applied to every dataset that participates in the merged filter.

Authors should carefully consider filter ids, default values and date range constraints when defining filters across dashboard variants.

### Separate Filters

Use different ids when filters should be rendered independently.

```json
// Parent dataset:
{
  "name": "parentDaterange",
  "display": "Parent Daterange",
  "type": "daterange",
  "filter": {
    "type": "daterange",
  }
},

// Child dataset:
{
  "name": "childDaterange",
  "display": "Child Daterange",
  "type": "daterange",
  "filter": {
    "type": "daterange",
  }
},
```

Produces both filters:

```txt
Parent Daterange
Child Daterange
```

### Shared Filters

Use the same id when filters should be merged.

```json
// Parent dataset:
{
  "name": "sharedDaterange",
  "display": "Shared Daterange",
  "type": "daterange",
  "filter": {
    "type": "daterange",
  }
},

// Child dataset:
{
  "name": "sharedDaterange",
  "display": "Shared Daterange",
  "type": "daterange",
  "filter": {
    "type": "daterange",
  }
},
```

Produces:

```txt
Shared Daterange
```

The resulting filter will be applied to all datasets that define that filter.

### Default Values

When using the same filter id across multiple dashboard variants, default values should also be consistent.

The following configurations will be merged:

#### No defaults

```json
// Parent dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
  }
}

// Child dataset:
{
  "name": "date",
  "filter": {
    "type": "daterange",
  }
}
```

#### One default

```JSON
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
    "type": "daterange",
  }
}
```

The merged filter will use:

```ts
defaultValue: '2025-03-02 - 2026-03-01'
```

#### Matching defaults

```json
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

#### Conflicting Defaults

Filters will **not** be merged when the same filter id is configured with different default values.

Example:

```json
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

This will produce two separate filters.

To create a shared filter, all variants should use the same default value.
To create separate filters, variants should use different filter ids.

### Date Range Constraints

Date range filters support optional `min` and `max` values.

When date range filters are merged, the resulting filter must remain valid for every dataset that shares it.

To achieve this, the merged filter uses the intersection of all configured ranges.

#### Matching Ranges

```json
// Parent:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
    "max": "2025-12-31"
  }
}

// Child:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
    "max": "2025-12-31"
  }
}
```

Produces:

```ts
{
  name: 'date',
  min: '2020-01-01',
  max: '2025-12-31'
}
```

#### Different Ranges

```json
// Parent:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
    "max": "2025-12-31"
  }
}

// Child:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2022-01-01",
    "max": "2024-12-31"
  }
}
```

Produces:

```json
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2022-01-01",
    "max": "2024-12-31"
  }
}
```

The merged filter uses:

- The latest configured `min`.
- The earliest configured `max`.

This ensures users can only select dates that are valid for every dataset that shares the filter.

#### Partially Defined Ranges

Date range filters do not need to define both bounds.

```json
// Parent:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
  }
}

Child:
{
  "name": "date",
  "filter": {
    "type": "daterange",
  }
}
```

Produces:

```json
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "min": "2020-01-01",
  }
}
```

Likewise:

```json
// Parent:
{
  "name": "date",
  "filter": {
    "type": "daterange",
  }
}

// Child:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "max": "2025-12-31",
  }
}
```

Produces:

```json
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "max": "2025-12-31",
  }
}
```

#### Default Values and Date Ranges

When a date range default value is present, it will be constrained to fit within the merged `min` and `max`.

Example:

```json
// Parent:
{
  "name": "date",
  "filter": {
    "type": "daterange",
    "defaultValue": "2003-02-01 - 2006-05-04"
  }
}

// Child:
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

```json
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

This ensures that merged date range defaults always remain within the valid bounds of the merged filter.

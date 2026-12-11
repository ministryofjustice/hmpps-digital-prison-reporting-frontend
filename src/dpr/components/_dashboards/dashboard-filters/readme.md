# Parent Child Dashboard Filters

## Overview

Parent Child Dashboards support combining filters from a parent dashboard and its child dashboards into a single filter panel.

This allows users to apply filters once while ensuring that each dashboard only receives the filters that are relevant to its own dataset.

## How It Works

Each dashboard variant defines:

- A dataset
- A collection of filter fields

For example:

```ts
{
  id: 'Parent',
  filterFields: [
    {
      name: 'establishment'
    },
    {
      name: 'date'
    }
  ],
  childVariants: [
    {
      id: 'Child1',
      filterFields: [
        {
          name: 'category'
        }
      ]
    }
  ]
}
```

Before rendering, all filters are combined into a single collection.

Each filter field is assigned a `variantId` corresponding to the dashboard variant that defined it.

Example:

```ts
[
  {
    name: 'establishment',
    variantId: 'Parent',
  },
  {
    name: 'date',
    variantId: 'Parent',
  },
  {
    name: 'category',
    variantId: 'Child1',
  },
]
```

This combined collection is then used to determine:

- Which filters should be rendered.
- Which query parameters should be passed to each dataset execution.

---

## Filter Merging

If multiple dashboard variants define what is considered the same filter, the filters are merged into a single rendered filter.

### Filters are considered the same when

The following properties match:

| Property | Notes |
|-----------|--------|
| `name` | Filter identifier |
| `filter.type` | The filter type must match |
| `filter.interactive` | Interactive and pre-filters are treated separately |

### Default Values

Default values are handled specially.

#### Filters are merged when

- Neither filter defines a default value.
- Only one filter defines a default value.
- Both filters define the same default value.

#### Filters are not merged when

Both filters define a default value and the values differ.

Example:

```ts
Parent:
{
  name: 'daterange',
  defaultValue: '2004-03-02',
}

Child:
{
  name: 'daterange',
  defaultValue: '2007-04-01',
}
```

Produces:

```ts
[
  parentDateFilter,
  childDateFilter,
]
```

This avoids ambiguous behaviour.

---

## Shared Filters

When filters are merged, the `variantId` is removed.

Example:

```ts
Parent:
{
  name: 'establishment',
}

Child:
{
  name: 'establishment',
}
```

Produces:

```ts
{
  name: 'establishment',
}
```

The absence of a `variantId` indicates that the filter is shared by multiple datasets.

---

## Mandatory Filters

Mandatory status is merged using the most restrictive rule.

If any merged filter is mandatory, the resulting filter is mandatory.

Example:

```ts
Parent:
{
  name: 'date',
  mandatory: true,
}

Child:
{
  name: 'date',
  mandatory: false,
}
```

Produces:

```ts
{
  name: 'date',
  mandatory: true,
}
```

This ensures that all datasets can be executed safely.

---

## Date Range Filters

Date range filters require additional merge behaviour.

### Range Intersection

When multiple date range filters are merged, the resulting range is the intersection of all configured ranges.

Given:

```ts
Parent:
{
  min: '2020-01-01',
  max: '2025-12-31',
}

Child:
{
  min: '2022-01-01',
  max: '2024-12-31',
}
```

The merged filter becomes:

```ts
{
  min: '2022-01-01',
  max: '2024-12-31',
}
```

### Min Rules

| Situation | Result |
|------------|---------|
| No mins configured | `undefined` |
| One min configured | Use that value |
| Multiple mins configured | Use the latest min |

### Max Rules

| Situation | Result |
|------------|---------|
| No maxes configured | `undefined` |
| One max configured | Use that value |
| Multiple maxes configured | Use the earliest max |

This ensures that the rendered date range is always valid for every dataset that shares the filter.

---

## Date Range Default Values

After the date range has been merged, the default value is constrained to fit within the merged range.

Example:

```ts
defaultValue:
'2003-02-01 - 2006-05-04'

min:
'2004-02-01'

max:
'2007-05-04'
```

Produces:

```ts
defaultValue:
'2004-02-01 - 2006-05-04'
```

Similarly:

```ts
defaultValue:
'2005-02-01 - 2008-05-04'

min:
'2004-02-01'

max:
'2007-05-04'
```

Produces:

```ts
defaultValue:
'2005-02-01 - 2007-05-04'
```

This guarantees that the initial filter value is always within the bounds of the merged filter definition.

---

## Author Guidance

Authors can choose how filters behave by controlling filter ids.

### Separate Filters

Use different ids when filters should be rendered independently.

```ts
Parent:
dateParent

Child:
dateChild
```

Produces:

```txt
Date Parent
Date Child
```

### Shared Filters

Use the same id when filters should be merged.

```ts
Parent:
date

Child:
date
```

Produces:

```txt
Date
```

The resulting filter will be applied to all datasets that define that filter.

#### Default Values

When using the same filter id across multiple dashboard variants, default values should also be consistent.

The following configurations will be merged:

##### No defaults

```ts
Parent:
{
  name: 'date'
}

Child:
{
  name: 'date'
}
```

##### One default

```ts
Parent:
{
  name: 'date',
  defaultValue: '2025-03-02 - 2026-03-02'
}

Child:
{
  name: 'date'
}
```

The merged filter will use:

```ts
defaultValue: '2025-03-02 - 2026-03-02'
```

##### Matching defaults

```ts
Parent:
{
  name: 'date',
  defaultValue: '2025-03-02 - 2026-03-02'
}

Child:
{
  name: 'date',
  defaultValue: '2025-03-02 - 2026-03-02'
}
```

The filters will be merged and the default value preserved.

#### Conflicting Defaults

Filters will **not** be merged when the same filter id is configured with different default values.

Example:

```ts
Parent:
{
  name: 'date',
  defaultValue: '2025-03-02 - 2026-03-02'
}

Child:
{
  name: 'date',
  defaultValue: '2024-03-02 - 2025-03-02'
}
```

This will produce two separate filters.

To create a shared filter, all variants should use the same default value.
To create separate filters, variants should use different filter ids.

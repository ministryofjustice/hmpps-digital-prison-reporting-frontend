---
layout: layouts/dashboards.njk
title: Data constraints
subsection: Dashboards
---

## Overview

Dashboards require incoming data to follow certain formats and conventions so that the frontend can interpret, transform and display it correctly.

This page describes the constraints that dashboard datasets must satisfy, including supported date formats and requirements for time-series data.

Authors should ensure that their datasets return data in the expected formats, as incorrectly formatted data may cause visualisations or certain dashboard features to behave unexpectedly.

## Dates and time series

Dashboards support time-based data at daily, monthly and annual granularity.

When a dataset provides a time series, the date values must follow the expected format for their granularity.

### Supported date formats

| Granularity | Required format | Example      |
| ----------- | --------------- | ------------ |
| Daily       | `YYYY-MM-DD`    | `2024-01-18` |
| Monthly     | `YYYY-MM`       | `2024-01`    |
| Annual      | `YYYY`          | `2024`       |

These formats allow the frontend to:

- Interpret dates consistently.
- Sort data chronologically.
- Identify the latest available data.
- Group and display data correctly in charts and tables.

Dates must use these formats regardless of how they are intended to be displayed.

For example, a monthly date should be returned as `2024-01`, not `Jan 2024` or `01/2024`.

### Formatting dates in dataset definitions

When authoring a dataset definition, use the `format_date()` function to convert date values into the required format.

The following formats must be used:

| Granularity | Formula | Example output |
|---|---|---|
| Daily | `format_date(${ts}, 'yyyy-MM-dd')` | `2024-01-18` |
| Monthly | `format_date(${ts}, 'yyyy-MM')` | `2024-01` |
| Annual | `format_date(${ts}, 'yyyy')` | `2024` |

For example, a daily time-series field should use:

```json
{
  "formula": "format_date(${ts}, 'yyyy-MM-dd')"
}
```

**Important:** The format strings are case-sensitive.

Use lowercase `yyyy` for the year, uppercase `MM` for the month and lowercase `dd` for the day.

Using uppercase `DD` can produce unexpected results, such as `2026-10-41`, because it may be interpreted as the day of the year rather than the day of the month.

Always use the formats shown above to ensure the frontend receives valid date values.

The dataset should return dates in the required format, allowing the frontend to handle their presentation.

### How dates are displayed

The frontend automatically formats dates for presentation.

| Granularity | Incoming value | Displayed value |
| ----------- | -------------- | --------------- |
| Daily       | `2024-01-18`   | `18/01/2024`    |
| Monthly     | `2024-01`      | `Jan 24`        |
| Annual      | `2024`         | `2024`          |

Authors should not format dates for presentation within their dataset queries.

The dataset should return the required date format and allow the frontend to handle how it is displayed.

## Time series in visualisations

Some visualisations require time-series data to be present in their definition.

These include:

- `line-timeseries`
- `matrix-timeseries`

These visualisations use the time-series values to organise and display data over time.

Other visualisations may not display time-series information directly but can still depend on it for determining which data to show.

### Displaying the latest data

The `showLatest` option allows visualisations to display only the latest available set of data.

This is particularly useful for visualisations such as bar charts, where the intention is to show the most recent values rather than changes over time.

For example, consider a dataset containing monthly establishment populations:

| ts      | establishment   | population |
| ------- | --------------- | ---------- |
| 2024-01 | Establishment A | 500        |
| 2024-01 | Establishment B | 350        |
| 2024-02 | Establishment A | 520        |
| 2024-02 | Establishment B | 370        |
| 2024-03 | Establishment A | 540        |
| 2024-03 | Establishment B | 390        |

A bar chart displaying establishment populations may only need the latest available figures.

With `showLatest: true`, the frontend identifies the latest time-series value (`2024-03`) and filters out the earlier records.

The resulting data is:

| ts      | establishment   | population |
| ------- | --------------- | ---------- |
| 2024-03 | Establishment A | 540        |
| 2024-03 | Establishment B | 390        |

The bar chart can then display the latest population for each establishment without needing to display the time-series dimension itself.

### Why date formatting matters

The frontend relies on correctly formatted dates to identify the latest available data.

If a dataset returns dates in an unexpected format, the frontend may be unable to correctly sort or compare them.

For example:

```js
Jan 2024
Feb 2024
Dec 2023
```

These values do not follow the required monthly format.

Instead, the dataset should return:

```js
2024-01
2024-02
2023-12
```

This allows the frontend to correctly identify `2024-02` as the latest available period.

Incorrectly formatted dates can affect:

- Time-series charts.
- Chronological sorting.
- Date formatting in tables.
- Visualisations using `showLatest: true`.

**If a dataset provides time-series data, it must use the supported date formats, even when the visualisation does not display dates directly.**

## Author guidance

When preparing datasets for dashboards:

- **Use the supported date formats.** Return daily, monthly or annual dates in the expected format.
- **Keep dates consistent.** All values within a time-series field should use the same granularity.
- **Avoid presentation formatting.** Do not return dates formatted for display, such as `18/01/2024` or `Jan 24`.
- **Consider how time-series data will be used.** Some visualisations require time-series data, while others use it to identify the latest available values.
- **Use `showLatest` where appropriate.** For visualisations intended to show current or latest values, use this option to exclude historical records.

Following these conventions ensures that dashboard visualisations can interpret and present data consistently.

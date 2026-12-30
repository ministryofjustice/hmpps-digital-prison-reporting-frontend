---
layout: layouts/dashboards.njk
title: Scorecard Group
subsection: Visualisation definition
---

<img src="/assets/images/charts/scorecard-group/scorecard-group-2.png" alt="" style="margin-bottom: 30px"/>

The `scorecard-group` chart visualisation type represents data as a collection `scorecard` visualisations in a group.

A scorecard is used to display:

- A **snapshot value** of a data point at a specific point in time.
- The data **trend** over time, within a user selected date range.
- The RAG **score/status** for the presented value.

## Contents

- [When to use](#when-to-use)
- [How it works](#how-it-works)
- [Definition](#definition)
- [Data constraints](#data-constraints)
- [Examples](#examples)

<hr class='dpr-docs-hr'/>

## When to use

Use scorecard group when:

- You want to display a group of scorecards
- You want multiple rows in a data subset displayed as scorecards

<hr class='dpr-docs-hr'/>

## How it works

A scorecard group uses multiple rows in a dataset to create the visualisation.

A scorecard group can be generated from a list, or from columns defined in a dataset. See the [examples](#examples) below for instruction in how to do this.

See the [scorecard](/dashboards/visualisations/scorecard) for details on how a scorecard works

<hr class='dpr-docs-hr'/>

## Definition

```js
{
  id: 'scorecard-group-definition-example',
  type: 'scorecard-group',
  display: 'Scorecard Group title',
  description: 'scorecard-group visualisation description',
  option: {
    ...
  }
  column: {
    ...
  }
}
```

See the [Targeting data](/dashboards/visualisations/visualisation-dataset) for and how to target data with the `column` field

### Options:

See [Custom buckets](/dashboards/visualisations/custom-buckets##custom-buckets) for `options` documentation

<hr class='dpr-docs-hr'/>

## Data constraints

- To display trend data, a date column must be present in the **master dataset**
- Ensure that your measure includes a `type` of `timestamp` when specifying a timestamp measure.
- The `timestamp` date format must be `YYYY-MM-DD`

for more information on date formatting see [Data constraints](../data-constraints.md).

<hr class='dpr-docs-hr'/>

## Examples

These examples demonstrate how to present multiple rows within a dataset as a scorecard group.

- [Scorecard group from list data](#scorecard-group-from-list-data)
- [Scorecard group from columms](#scorecard-group-from-columns)

### Example Dataset

For these examples we will use a mocked dataset representing data quality totals.

| ts         | est_id | has_metric_two | has_metric_one | has_metric_three | metric_three_is_missing |
|------------|--------|----------------|----------------|------------------|-------------------------|
| Nov 25.    | ABC    | 21             | 91             | 54               | 63                      |
| Nov 25.    | DEF    | 34             | 21             | 12               | 12                      |
| Nov 25.    | JKL    | 23             | 63             | 87               | 54                      |
| Nov 25.    | GHI    | 86             | 64             | 36               | 87                      |
... omitted past ts data

<hr class='dpr-docs-hr'/>

## Scorecard group from list data

The example creates a scorecard group using values in a list. We will be showing MetricOne metrics by establishment ID.

To do this we define 2 measures

- the column we want to use as the list: `est_id`
- the column we want to use as the numeric value: `has_metric_one`

We must also define `displayValue` in the `measure` for the numeric value:

- Informs which column the numeric value should be taken from, and which is the description column.
- instructs that the group is to be generated from a list

In this dataset we have 4 unique values for `est_id`, therefore we will have 4 scorecards in our group

### Definition

```js
{
  id: 'data-quality-MetricOne',
  type: 'scorecard-group',
  display: 'MetricOne score',
  description: '',
  option: {
    useRagColour: true,
    bucket: [{ min: 0, max: 500 }, { min: 501, max: 700 }, { min: 701 }],
  },
  column: {
    key: [{ id: 'establishment_id' }],
    measure: [
      {
        id: 'establishment_id',       // defines the value to use as the scorecard title
        display: ''                   // optional prefix display value e.g. 'Establishment ID:'
      },
      {
        id: 'has_metric_one',
        displayValue: true,           // instructs that this column is to be used as the numeric value
      },
    ],
  },
}
```

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard-group/scorecard-group.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Scorecard group from columns

This example demonstrates how to create a scorecard group using columns in a dataset as scorecard titles and values. The example shows data quality metrics as a group for each establishment

- Define all columns in the `measure` array that you want display, with a `display` field to add the scorecard title
- Define the column(s) in the `key` array that we want to group by.

Each value in the group column will be used as new group:

- `est_id` is defined as our group
- `est_id` has 6 unique values in the dataset
- therefore we will have 6 groups - One for each value.

### Definition

```js
{
  id: 'data-quality-no-MetricTwo',
  type: 'scorecard-group',
  display: 'Data quality scores',
  description: '',
  option: {
    bucket: [{ min: 0, max: 500 }, { min: 501, max: 700 }, { min: 701 }],
    useRagColour: true,
  },
  column: {
    key: [
      {
        id: 'est_id',
        display: 'Establishment ID',
      },
    ],
    measure: [
      {
        id: 'has_metric_two',
        display: 'Has MetricTwo',
      },
      {
        id: 'metric_two_is_missing',
        display: 'MetricTwo is missing',
      },
      {
        id: 'metric_three_is_missing',
        display: 'MetricThree is missing',
      },
      {
        id: 'has_metric_three',
        display: 'Has MetricThree',
      },
      {
        id: 'metric_one_is_missing',
        display: 'MetricOne is missing',
      },
      {
        id: 'has_metric_one',
        display: 'Has MetricOne',
      },
    ],
  },
}
```

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard-group/scorecard-group-2.png" alt=""/>

<hr class='dpr-docs-hr'/>

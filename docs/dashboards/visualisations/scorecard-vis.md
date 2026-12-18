---
layout: layouts/dashboards.njk
title: Scorecard
subsection: Visualisation definition
---

<img src="/assets/images/charts/scorecard/scorecard-section-rag.png" alt="" style="margin-bottom: 30px"/>

The `scorecard` chart visualisation type represents data as a scorecard.

A scorecard is used to display:

- The **value** of a data point at a specific point in time.
- The data **trend** over time, within a user selected date range.
- The RAG **score/status** for the presented value.

## Contents

- [When to use](#when-to-use)
- [When not to use](#when-not-to-use)
- [How it works](#how-it-works)
- [Definition](#definition)
- [Data constraints](#data-constraints)
- [Examples](#examples)

<hr class='dpr-docs-hr'/>

## When to use

Use this visualisation type when:

- you need to display data as a **single** scorecard.
- you need to display a **single** column value as a scorecard

<hr class='dpr-docs-hr'/>

## When not to use

If you want to display a group of scorecards using a single visualisation definition you should use [Scorecard group](/dashboards/visualisations/scorecard-group)

Use [Scorecard group](/dashboards/visualisations/scorecard-group) when:

- You have **multiple rows** in your visualisation dataset
- You want to display a group of scorecards

<hr class='dpr-docs-hr'/>

## How it works

### Value

The metric value and description is taken from the value in the single `measure` column provided in the definition

If timestamp data is present in the data, the value is taken from the latest data in the dataset

### Score

The data score is represented as a colour to denote its status.

See [Data Scoring & Bucketing](/dashboards/visualisations/custom-buckets) for docs on how data is scored and bucketed, and how to define custom buckets.

If not data score or custom bucketing is found then the data score is not displayed.

### Trend

The trend data for the metric value is derived from the difference between the earliest and latest value in the dataset.

If no timestamp data is found then the trend is not displayed

<hr class='dpr-docs-hr'/>

## Definition

```js
{
  id: 'scorecard-definition-example',
  type: 'scorecard',
  display: 'The description displayed in the scorecard',
  description: 'scorecard visualisation description',
  option: {
    ...
  }
  column: {
    key: [ ... ],
    measure: [{ id: 'column-id' }]  // Always expects only a single measure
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

- [Simple scorecard](#simple-scorecard)
- [Scorecard section](#scorecard-section)
- [Simple scorecard with filter](#simple-scorecard-with-filter)
- [Scorecard with filter for alternate dataset](#scorecard-with-filter-for-alternate-dataset)
- [RAG Scores](#rag-scores)
- [Custom bucket colours](#custom-bucket-colours)
- [Custom buckets](#custom-buckets)

<hr class='dpr-docs-hr'/>

## Simple scorecard

This exmaple demonstrates how to define a scorecard in its simplest form.

### Dataset

| ts         | est_id | has_metric_two  | metric_two_is_missing  | has_metric_three | metric_three_is_missing |
|------------|--------|-----------------|------------------------|------------------|-------------------------|
| 2025-06-01 | ABC    | 74              | 485                    | 300              | 500                     |
| 2025-07-01 | ABC    | 80              | 701                    | 280              | 320                     |
| 2025-08-01 | ABC    | 56              | 725                    | 220              | 214                     |
| 2025-09-01 | ABC    | 30              | 765                    | 220              | 214                     |
| 2025-10-01 | ABC    | 42              | 765                    | 220              | 214                     |
| 2025-11-01 | ABC    | 21              | 765                    | 220              | 214                     |

### Definition

```js
{
  id: 'simple-scorecard',
  type: 'scorecard',
  display: 'No of prisoners with MetricTwo',
  description: 'Example definition description',
  column: {
    key: [{ id: 'est_id' }],
    measure: [{ id: 'has_metric_two' }],
  },
}
```

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-simple.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Simple scorecard with filter

The example demonstrates how to a define scorecard that get its value by using the `filter` field

- If the filter return no rows then the scorecard is not displayed.

### Dataset

| ts         | est_id | has_metric_two | has_metric_three |
|------------|--------|----------------|------------------|
| 2025-06-01 | ABC    | 21             | 485              |
| 2025-06-01 | DEF    | 27             | 485              |
| 2025-07-01 | ABC    | 80             | 701              |
| 2025-07-01 | DEF    | 84             | 701              |
| 2025-08-01 | ABC    | 56             | 725              |
| 2025-08-01 | DEF    | 34             | 725              |
| 2025-09-01 | ABC    | 30             | 765              |
| 2025-09-01 | DEF    | 36             | 765              |
| 2025-10-01 | ABC    | 42             | 765              |
| 2025-10-01 | DEF    | 44             | 765              |
| 2025-11-01 | ABC    | 12             | 765              |
| 2025-11-01 | DEF    | 33             | 765              |

### Definition

```js
{
  id: 'simple-scorecard',
  type: 'scorecard',
  display: 'No of prisoners with MetricTwo',
  description: 'Example definition description',
  column: {
    key: [{ id: 'est_id' }],
    measure: [{ id: 'has_metric_two' }],
    filter: [
      {
        id: 'est_id',
        equals: 'GHI'
      }
    ],
  },
}
```

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-filter.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Scorecard with filter for alternate dataset

### Dataset

| ts         | est_id | wing     | diet       | total  |
|------------|--------|----------|------------|--------|
| 2025-11-01 |        |          |            | 30     |
| 2025-11-01 |        |          | Diet one   | 12     |
| 2025-11-01 |        |          | Diet three | 8      |
| 2025-11-01 |        |          | Diet four  | 10     |
| 2025-11-01 |  ABC   |          |            | 30     |
| 2025-11-01 |  ABC   | north    |            | 15     |
| 2025-11-01 |  ABC   | south    |            | 15     |
| 2025-11-01 |  ABC   | north    | Diet one   | 1      |
| 2025-11-01 |  ABC   | north    | Diet three | 5      |
| 2025-11-01 |  ABC   | north    | Diet four  | 9      |
| 2025-11-01 |  ABC   | south    | Diet one   | 11     |
| 2025-11-01 |  ABC   | south    | Diet three | 3      |
| 2025-11-01 |  ABC   | south    | Diet four  | 1      |
... omitted past ts rows.

### Definition

```js
{
  id: 'section-2',
  display: 'Diet totals',
  description: '',
  visualisation: [
    {
      id: 'sc-diet-totals',
      type: 'scorecard',
      display: 'Total Diet ones',
      column: {
        key: [],
        measure: [{ id: 'count' }],
        filter: [
          {
            id: 'diet',
            equals: 'Diet one',
          },
        ],
        expectNull: true,
      },
    },
    {
      id: 'sc-diet-totals-by-wing',
      type: 'scorecard',
      display: 'Diet ones in ABC, in North wing',
      column: {
        key: [{ id: 'establishment_id' }, { id: 'wing' }],
        measure: [{ id: 'count' }],
        filter: [
          {
            id: 'diet',
            equals: 'Diet one',
          },
          {
            id: 'establishment_id',
            equals: 'ABC',
          },
          {
            id: 'wing',
            equals: 'north',
          },
        ],
        expectNull: true,
      },
    }
  ],
}
```

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-diet-filters.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Scorecard section

Defining multiple `scorecard` visualisation types adjacent to each other within a section will create a scorecard group.

### Dataset

| ts         | est_id | has_metric_two | has_metric_three | has_metric_one |
|------------|--------|----------------|------------------|----------------|
| 2025-06-01 | ABC    | 81             | 89               | 36             |
| 2025-07-01 | ABC    | 80             | 34               | 80             |
| 2025-08-01 | ABC    | 56             | 67               | 30             |
| 2025-09-01 | ABC    | 30             | 56               | 67             |
| 2025-10-01 | ABC    | 42             | 43               | 42             |
| 2025-11-01 | ABC    | 94             | 61               | 51             |

### Definition

```js
{
  id: 'section-2',
  display: 'Data quality scorecards with RAG colours',
  description: '',
  visualisation: [
    {
      id: 'simple-scorecard-MetricTwo',
      type: 'scorecard',
      display: 'No of prisoners with MetricTwo',
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_two' }],
      },
    },
    {
      id: 'simple-scorecard-MetricOne',
      type: 'scorecard',
      display: 'No of prisoners with MetricOne',
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_one' }],
      },
    },
    {
      id: 'simple-scorecard-MetricThree',
      type: 'scorecard',
      display: 'No of prisoners with MetricThree',
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_three' }],
      },
    },
  ],
}
```

see [here](/dashboards/visualisations/visualisation-dataset) for more info on targeting data

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-section.png" alt=""/>

<hr class='dpr-docs-hr'/>

## RAG Scores

This examples display RAG scores within the scorecard:

- defines `useRagColour: true` to enable RAG colouring.
- Assumes that the dataset contains a rag score through a scoring engine.

### Dataset

| ts         | est_id | has_metric_two | has_metric_three | has_metric_one |
|------------|--------|----------------|------------------|----------------|
| 2025-06-01 | ABC    | 37             | 85               | 75             |
| 2025-07-01 | ABC    | 80             | 34               | 80             |
| 2025-08-01 | ABC    | 56             | 67               | 30             |
| 2025-09-01 | ABC    | 30             | 56               | 67             |
| 2025-10-01 | ABC    | 42             | 43               | 42             |
| 2025-11-01 | ABC    | 87             | 29               | 38             |

### Definition

```js
{
  id: 'section-2',
  display: 'Data quality scorecards with RAG colous',
  description: '',
  visualisation: [
    {
      id: 'simple-scorecard-MetricTwo',
      type: 'scorecard',
      display: 'No of prisoners with MetricTwo',
      option: {
        useRagColour: true
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_two' }],
      },
    },
    {
      id: 'simple-scorecard-MetricOne',
      type: 'scorecard',
      display: 'No of prisoners with MetricOne',
      option: {
        useRagColour: true
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_one' }],
      },
    },
    {
      id: 'simple-scorecard-MetricThree',
      type: 'scorecard',
      display: 'No of prisoners with MetricThree',
      description: 'Example definition description',
      option: {
        useRagColour: true
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_three' }],
      },
    },
  ],
},
```

see [here](/dashboards/visualisations/visualisation-dataset) for more info on targeting data

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-section-rag.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Custom bucket colours

Define custom colours to your buckets:

- Defines 3 buckets with custom `hexColour` values that define the bucket colour.
- Example sssumes that the dataset contains a rag score through a scoring engine.

### Dataset

| ts         | est_id | has_metric_two | has_metric_three | has_metric_one |
|------------|--------|----------------|------------------|----------------|
| 2025-06-01 | ABC    | 70             | 30               | 60             |
| 2025-07-01 | ABC    | 80             | 34               | 80             |
| 2025-08-01 | ABC    | 56             | 67               | 30             |
| 2025-09-01  | ABC    | 30             | 56               | 67             |
| 2025-10-01 | ABC    | 42             | 43               | 42             |
| 2025-11-01 | ABC    | 98             | 13               | 51             |


### Definition

```js
{
  id: 'section-2',
  display: 'Data quality scorecards with RAG colous',
  description: '',
  visualisation: [
    {
      id: 'simple-scorecard-MetricTwo',
      type: 'scorecard',
      display: 'No of prisoners with MetricTwo',
      option: {
        bucket: [
          { hexColour: '#912b88' },
          { hexColour: '#28a197' },
          { hexColour: '#f47738' }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_two' }],
      },
    },
    {
      id: 'simple-scorecard-MetricOne',
      type: 'scorecard',
      display: 'No of prisoners with MetricOne',
      option: {
        bucket: [
          { hexColour: '#912b88' },
          { hexColour: '#28a197' },
          { hexColour: '#f47738' }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_one' }],
      },
    },
    {
      id: 'simple-scorecard-MetricThree',
      type: 'scorecard',
      display: 'No of prisoners with MetricThree',
      option: {
        bucket: [
          { hexColour: '#912b88' },
          { hexColour: '#28a197' },
          { hexColour: '#f47738' }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_three' }],
      },
    },
  ],
},
```

see [here](/dashboards/visualisations/visualisation-dataset) for more info on targeting data

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-bucket-colours.png" alt=""/>

<hr class='dpr-docs-hr'/>

## Custom buckets

In this example custom buckets are defined in the definition to set the RAG scores for the scorecard value

### Dataset

| ts         | est_id | has_metric_two | has_metric_three | has_metric_one |
|------------|--------|----------------|------------------|----------------|
| 2025-06-01 | ABC    | 70             | 30               | 60             |
| 2025-07-01 | ABC    | 80             | 34               | 80             |
| 2025-08-01 | ABC    | 56             | 67               | 30             |
| 2025-09-01 | ABC    | 30             | 56               | 67             |
| 2025-10-01 | ABC    | 42             | 43               | 42             |
| 2025-11-01 | ABC    | 98             | 13               | 51             |

### Definition

```js
{
  id: 'section-2',
  display: 'Data quality scorecards with RAG colous',
  description: '',
  visualisation: [
    {
      id: 'simple-scorecard-MetricTwo',
      type: 'scorecard',
      display: 'No of prisoners with MetricTwo',
      option: {
        useRagColour: true,
        bucket: [
          { max: 40 },
          { min: 41, max: 60 },
          { min: 61 }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_two' }],
      },
    },
    {
      id: 'simple-scorecard-MetricOne',
      type: 'scorecard',
      display: 'No of prisoners with MetricOne',
      option: {
        useRagColour: true,
        bucket: [
          { max: 50 },
          { min: 51, max: 55 },
          { min: 56 }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_one' }],
      },
    },
    {
      id: 'simple-scorecard-MetricThree',
      type: 'scorecard',
      display: 'No of prisoners with MetricThree',
      option: {
        useRagColour: true,
        bucket: [
          { max: 20 },
          { min: 21, max: 70 },
          { min: 71 }
        ],
      },
      column: {
        key: [{ id: 'est_id' }],
        measure: [{ id: 'has_metric_three' }],
      },
    },
  ],
},
```

See [Custom buckets](/dashboards/visualisations/custom-buckets##custom-buckets) for documentation on defining custom buckets.
see [here](/dashboards/visualisations/visualisation-dataset) for more info on targeting data.

### Visualisation

This will produce the following chart visualisation

<img src="/assets/images/charts/scorecard/scorecard-custom-buckets.png" alt=""/>

<hr class='dpr-docs-hr'/>

---
layout: layouts/features/filters.njk
title: Filter authoring guidance
subsection: Features - Filtering
---

When defining filters, authors should consider how users will understand and interact with them.

### Use descriptive display names

Give each filter a clear, descriptive display name that accurately reflects what it is filtering.

Users should be able to understand the purpose of a filter from its name without needing additional explanation.

Avoid vague or overly technical labels that may be unfamiliar to users.

### Keep filters to a minimum

Only include filters that are necessary and useful for the report or dashboard.

Too many filters can make the interface harder to understand and increase the effort required to find and apply the right values.

Consider which filters users genuinely need and avoid adding options that provide little value.

### Provide helpful hints

Use the `hint` property in filter definitions to provide additional guidance where a filter's purpose or expected input is not immediately obvious.

This is particularly useful for free-text filters, where users may not know what values are accepted.

Hints should explain what users are expected to enter or select, rather than simply repeating the filter label.

### Choose appropriate filter types

Avoid using free-text filters when users are expected to enter a value from a known set of options.

Instead, consider using:

- **Select:** When users need to choose a single value from a predefined list.
- **Radio:** When users need to choose a single value from a small number of visible options.
- **Autocomplete:** When users need to search for and select a value from a larger list.

Using predefined options helps users understand which values are available and reduces the risk of invalid or inconsistent inputs.

For the complete configuration reference, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

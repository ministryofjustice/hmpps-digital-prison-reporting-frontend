---
layout: layouts/features/filters.njk
title: Filter types
subsection: Features - Filtering
---

The reporting library supports standard GOV.UK Design System form components alongside additional filter types designed for more complex filtering requirements.

This page describes the available custom filter types, how they work and when to use them.

For a complete list of supported filter types, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema/blob/main/schema/1.1.0/data-product-definition-schema.json#L290).

## Contents

- [Autocomplete](#autocomplete)
- [Autocomplete multi](#autocomplete-multi)
- [Date range](#date-range)
- [Multiselect](#multiselect)
- [Reference filters](#reference-filters)
  - [Establishment](#establishment)
  - [Alerts](#alerts)
  - [Wings](#wings)

<hr class='dpr-docs-hr'/>

## Autocomplete

### What it does

The `autocomplete` filter allows users to search for and select a single value from a list of available options.

As the user types, the available options are narrowed down to match their search, making it easier to find a specific value without having to browse a long list.

Only one value can be selected at a time.

### How to use it

#### Using a mouse

- **Search for an option:** Click the input field and start typing to narrow down the available options.
- **Select an option:** Click an option from the list of matching results.
- **Clear a selection:** Remove the selected value to search for another option.

#### Using a keyboard

- **Show all options:** Focus the input field and press the down arrow key to display all available options.
- **Search for an option:** Start typing to narrow down the available options.
- **Navigate options:** Use the up and down arrow keys to move through the available options.
- **Select an option:** Press Enter when the desired option is highlighted.
- **Clear a selection:** Remove the selected value to search for another option.
- **Close the options:** Press Escape to close the list without making a selection.
- **Move to the next field:** Press Tab to leave the autocomplete filter.

### When to use it

Use an autocomplete filter when:

- Users need to select a single value from a large list of options.
- A standard select filter would be difficult to navigate because of the number of available options.
- Users are likely to know the name, or part of the name, of the value they are looking for.

For smaller lists of options, a standard select or radio filter may be more appropriate.

### Configuration

The following properties can be configured in the filter definition:

- **`minimumLength`:** The minimum number of characters users must enter before keyword matching takes effect.

For the complete configuration reference, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

<hr class='dpr-docs-hr'/>

## Autocomplete multi

### What it does

The `autocompletemulti` filter allows users to search for and select multiple values from a list of available options.

Users can search for options using keywords, select multiple values and remove selections as needed.

The filter supports two display modes:

- **Hide all options (default):** Options are initially hidden and are revealed when they match the entered keywords. Previously selected options remain visible, even when they do not match the search.
- **Show all options:** All available options are initially displayed. Entering keywords hides options that do not match the search. Previously selected options remain visible, even when they do not match the search.

Users can switch between these modes using the Show all options / Hide all options toggle button.

### How to use it

#### Using a mouse

- **Show or hide all options:** Click the Show all options / Hide all options button to switch between display modes.
- **Search for an option:** Click the search field and start typing to find matching options.
- **Select an option:** Click an option to select it.
- **Remove a selection:** Click a previously selected option to deselect it.
- **Select multiple options:** Continue searching and selecting options as needed.

Previously selected options remain visible while searching, making it easier to review and remove selections.

#### Using a keyboard

- **Show or hide all options:** Focus the Show all options / Hide all options button and press Enter or Space to switch between display modes.
- **Search for an option:** Focus the search field and start typing to find matching options.
- **Navigate options:** Use Tab and Shift+Tab to move between available options.
- **Select an option:** Press Space when an option is focused.
- **Remove a selection:** Focus a previously selected option and press Space to deselect it.
- **Move between controls:** Use Tab and Shift+Tab to navigate between the search field, toggle button and available options.

### When to use it

Use an autocomplete multi filter when:

- Users need to select multiple values from a large list of options.
- Users would benefit from searching rather than browsing the entire list.
- Users need to combine several values within a single filter.
- Users need to review their existing selections while searching for additional options.

For smaller lists of options, a multiselect filter may be more appropriate.

### Configuration

The following properties can be configured in the filter definition:

- **`minSelected`:** The minimum number of options that must be selected.
- **`maxSelected`:** The maximum number of options that can be selected.
- **`minimumLength`:** The minimum number of characters users must enter before keyword matching takes effect.

For the complete configuration reference, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

<hr class='dpr-docs-hr'/>

## Date range

### What it does

The `daterange` filter allows users to filter data using a start date, an end date or both.

Users can enter their own dates or select from a list of predefined date ranges.

The filter supports two ways of selecting dates:

- **Custom date range:** Users can enter a start date, an end date or both to define their own date range.
- **Preset date ranges:** Users can select from predefined periods, such as Yesterday, Tomorrow, Next week or Last month. Selecting a preset automatically sets the corresponding date range.

Authors can configure minimum and maximum dates to restrict the range of dates users can select.

When these constraints are configured:

- Preset date ranges that fall outside the permitted range are automatically removed from the available options.
- Quick links are provided to set the date to the configured minimum or maximum.

### How to use it

#### Using a mouse

- **Enter a custom date range:** Use the date inputs to specify a start date, an end date or both.
- **Select a preset:** Open the Preset date ranges tab and select one of the available radio options. The start and end dates will be populated automatically.
- **Set the minimum date:** If a minimum date is configured, click the "Set value to minimum date" link to populate the corresponding date.
- **Set the maximum date:** If a maximum date is configured, click the "Set value to maximum date" link to populate the corresponding date.
- **Change the date range:** Update the entered dates or select a different preset.

#### Using a keyboard

- **Navigate between fields:** Use Tab and Shift+Tab to move between the date inputs, tabs and other controls.
- **Enter a custom date range:** Focus the relevant date input and type the required date.
- **Select a preset:** Navigate to the Preset date ranges tab and activate it. Use the arrow keys to move between the available radio options and select a preset.
- **Set the minimum or maximum date:** Focus the relevant quick link and press Enter to populate the corresponding date.
- **Move to the next field:** Press Tab to continue through the form.

### When to use it

Use a date range filter when:

- Users need to filter records within a specific period.
- Users need flexibility to choose their own start and end dates.
- Users frequently filter data using common periods, such as the previous month or next week.
- The available dates need to be restricted to a permitted range.

For filtering by a single specific date, a standard date filter may be more appropriate.

### Configuration

The following properties can be configured in the filter definition:

- **Minimum date:** Restricts the earliest date users can select.
- **Maximum date:** Restricts the latest date users can select.

These constraints also determine which preset date ranges are available. Any presets that fall outside the permitted range are automatically excluded.

For the complete configuration reference, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

<hr class='dpr-docs-hr'/>

## Multiselect

### What it does

The `multiselect` filter allows users to select multiple values from a predefined list of options using checkboxes.

Users can select or deselect individual options, allowing multiple values to be applied within a single filter.

When more than five options are available, the list is restricted in height and becomes scrollable.

A View full list / Hide full list toggle allows users to expand the list to show all available options or collapse it back to the scrollable view.

### How to use it

#### Using a mouse

- **Select an option:** Click a checkbox to select an option.
- **Remove a selection:** Click a selected checkbox to deselect it.
- **Browse options:** Scroll through the list when more than five options are available.
- **View all options:** Click the View full list button to expand the list.
- **Collapse the list:** Click the Hide full list button to return to the scrollable view.

#### Using a keyboard

- **Navigate options:** Use Tab and Shift+Tab to move between checkboxes.
- **Select an option:** Press Space when a checkbox is focused.
- **Remove a selection:** Press Space on a selected checkbox to deselect it.
- **View all options:** Focus the View full list button and press Enter or Space to expand the list.
- **Collapse the list:** Focus the Hide full list button and press Enter or Space to return to the scrollable view.

### When to use it

Use a multiselect filter when:

- Users need to select multiple values from a predefined list.
- The available options are easy to browse without searching.
- Users benefit from seeing the available options before making their selections.

For larger lists where users would benefit from searching for specific values, an autocomplete multi filter may be more appropriate.

### Configuration

The following properties can be configured in the filter definition:

- **`minSelected`:** The minimum number of options that must be selected.
- **`maxSelected`:** The maximum number of options that can be selected.

For the complete configuration reference, see the [DPD JSON Schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema).

<hr class='dpr-docs-hr'/>

## Reference filters

Reference filters allow authors to automatically populate filter options from predefined reference sources using the `referenceType` property.

This removes the need to manually define or maintain the available options.

Reference filters can use any filter type. However, `autocomplete` and `autocompletemulti` are recommended, as reference sources may contain a large number of options.

### Establishment

Establishment filtering is commonly used across reports and dashboards to allow users to filter data by prison establishment.

Setting `referenceType` to `establishment` automatically populates the filter with available establishments.

For example:

`"referenceType": "establishment"`

### Alerts

Setting `referenceType` to `alert` automatically populates the filter with available alert options.

This can be used when users need to filter data by alert type.

For example:

`"referenceType": "alert"`

### Wings

Setting `referenceType` to `wing` automatically populates the filter with available wing options.

This can be used when users need to filter data by prison wing.

For example:

`"referenceType": "wing"`

### Configuration

The `referenceType` property is configured in the filter definition.

For the complete configuration reference, see the [DPD JSON Schema docs](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema), and [schema](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-data-product-definitions-schema/blob/main/schema/1.1.0/data-product-definition-schema.json#L125C10-L125C19)

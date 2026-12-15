import { components } from 'src/dpr/types/api'
import { FilterType } from '../../_filters/filter-input/enum'

export type FilterFieldWithVariant = components['schemas']['FieldDefinition'] & {
  variantId?: string | undefined
}

type DashboardDefinition = components['schemas']['DashboardDefinition']

/**
 * Validates that select and radio filters have identical static options.
 * Both the option values, display labels and their order must match.
 */
const validateStaticOptions = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): string[] => {
  const existingOptions = existingField.filter?.staticOptions ?? []
  const options = field.filter?.staticOptions ?? []

  const optionsMatch =
    existingOptions.length === options.length &&
    existingOptions.every((option, index) => {
      const matchingOption = options[index]

      return option.name === matchingOption.name && option.display === matchingOption.display
    })

  return optionsMatch ? [] : [`Filter '${field.name}': static options do not match`]
}

/**
 * Validates that two fields with the same name can be merged.
 * Throws an error if their configurations are incompatible.
 */
const validateMergeFields = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): string[] => {
  const errors: string[] = []

  const existingFilter = existingField.filter
  const filter = field.filter

  if (existingFilter?.type?.toLowerCase() !== filter?.type?.toLowerCase()) {
    errors.push(`Filter '${field.name}': filter types do not match`)
  }

  const existingDefault = existingFilter?.defaultValue
  const defaultValue = filter?.defaultValue

  if (existingDefault != null && defaultValue != null && existingDefault !== defaultValue) {
    errors.push(`Filter '${field.name}': default values do not match`)
  }

  switch (filter?.type?.toLowerCase()) {
    case FilterType.select.toLowerCase():
    case FilterType.radio.toLowerCase():
    case FilterType.autocomplete.toLowerCase():
    case FilterType.autocompleteMulti.toLowerCase():
    case FilterType.multiselect.toLowerCase():
      errors.push(...validateStaticOptions(existingField, field))
      break

    default:
      break
  }

  return errors
}

/**
 * Constrains a date range default value to the configured min and max.
 */
const constrainDefaultDateRange = (
  defaultValue: string | null | undefined,
  min: string | null | undefined,
  max: string | null | undefined,
): string | null => {
  if (!defaultValue) {
    return null
  }

  const [start, end] = defaultValue.split(' - ')

  const constrainedStart = min && start < min ? min : start
  const constrainedEnd = max && end > max ? max : end

  // The default range must remain valid after applying the bounds.
  if (constrainedStart > constrainedEnd) {
    return null
  }

  return `${constrainedStart} - ${constrainedEnd}`
}

/**
 * Merges date range filters using the intersection of their bounds.
 *
 * Rules:
 * - No bound configured: leave it undefined.
 * - One bound configured: use that value.
 * - Multiple minimums: use the latest minimum.
 * - Multiple maximums: use the earliest maximum.
 *
 * Date range compatibility is validated before merging.
 */
const mergeDateRangeField = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): void => {
  if (!existingField.filter || !field.filter) {
    return
  }

  const mins = [existingField.filter.min, field.filter.min].filter((value): value is string => value != null)
  const maxes = [existingField.filter.max, field.filter.max].filter((value): value is string => value != null)

  existingField.filter.min = mins.length > 1 ? mins.sort()[mins.length - 1] : mins[0]
  existingField.filter.max = maxes.length > 1 ? maxes.sort()[0] : maxes[0]
}

/**
 * Merges two compatible fields.
 *
 * Default values are preserved but not constrained here.
 * Date range defaults are constrained after all fields have been merged.
 */
const mergeField = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): void => {
  // A shared field no longer belongs to a single variant.
  existingField.variantId = undefined

  // If any field is mandatory, the merged field is mandatory.
  existingField.mandatory = existingField.mandatory || field.mandatory

  if (existingField.filter && field.filter) {
    // Preserve a default when only one field defines it.
    const defaultValue = field.filter.defaultValue

    if (existingField.filter.defaultValue == null && defaultValue != null) {
      existingField.filter.defaultValue = defaultValue
    }
  }

  switch (existingField.filter?.type?.toLowerCase()) {
    case FilterType.date.toLowerCase():
    case FilterType.dateRange.toLowerCase():
      mergeDateRangeField(existingField, field)
      break

    default:
      break
  }
}

/**
 * Groups fields by name so that all definitions of the same filter
 * can be validated together before merging.
 */
const groupFieldsByName = (fields: FilterFieldWithVariant[]): Map<string, FilterFieldWithVariant[]> => {
  return fields.reduce((groups, field) => {
    const groupKey = `${field.name}:${field.filter?.interactive}`
    const group = groups.get(groupKey) ?? []

    group.push(field)
    groups.set(groupKey, group)

    return groups
  }, new Map<string, FilterFieldWithVariant[]>())
}

/**
 * Validates all fields in a group before merging them.
 */
const validateFieldGroup = (fields: FilterFieldWithVariant[]): string[] => {
  const [firstField, ...remainingFields] = fields

  const errors = remainingFields.flatMap(field => validateMergeFields(firstField, field))

  // Date range filters must have overlapping bounds.
  if (
    remainingFields.length > 0 &&
    fields.every(field => field.filter?.type?.toLowerCase() === FilterType.dateRange.toLowerCase())
  ) {
    errors.push(...validateDateRangeFields(fields))
  }

  return errors
}
/**
 * Merges a group of compatible fields.
 *
 * Date range defaults are constrained only after all bounds
 * have been merged.
 */
const mergeFieldGroup = (fields: FilterFieldWithVariant[]): FilterFieldWithVariant => {
  const [firstField, ...remainingFields] = fields

  remainingFields.forEach(field => {
    mergeField(firstField, field)
  })

  // Apply date range default constraints after the final bounds are known.
  if (remainingFields.length > 0 && firstField.filter?.type?.toLowerCase() === FilterType.dateRange.toLowerCase()) {
    firstField.filter.defaultValue = constrainDefaultDateRange(
      firstField.filter.defaultValue,
      firstField.filter.min,
      firstField.filter.max,
    )
  }

  return firstField
}

/**
 * Combines parent and child dashboard filters into a single list.
 *
 * Each field initially receives the variantId of its dashboard.
 *
 * Fields with the same name are grouped and validated before merging.
 * Compatible fields are merged and their variantId is removed.
 *
 * Incompatible fields with duplicate names cause an error.
 */
export const getParentChildFilters = (dashboard: DashboardDefinition): FilterFieldWithVariant[] => {
  const fields: FilterFieldWithVariant[] = [
    ...(dashboard.filterFields ?? []).map(field => ({
      ...field,
      ...(field.filter && {
        filter: { ...field.filter },
      }),
      variantId: dashboard.id,
    })),
    ...(dashboard.childVariants ?? []).flatMap(child =>
      (child.filterFields ?? []).map(field => ({
        ...field,
        ...(field.filter && {
          filter: { ...field.filter },
        }),
        variantId: child.id,
      })),
    ),
  ]

  const fieldGroups = groupFieldsByName(fields)

  // Collect validation errors across all filter groups.
  const errors = Array.from(fieldGroups.values()).flatMap(group => validateFieldGroup(group))

  // Report all configuration errors together.
  if (errors.length > 0) {
    throw new Error(`Cannot merge dashboard filters:\n${errors.map(error => `- ${error}`).join('\n')}`)
  }

  return Array.from(fieldGroups.values()).map(group => mergeFieldGroup(group))
}

/**
 * Validates that all date range filters have overlapping bounds.
 */
const validateDateRangeFields = (fields: FilterFieldWithVariant[]): string[] => {
  const mins = fields.map(field => field.filter?.min).filter((value): value is string => value != null)

  const maxes = fields.map(field => field.filter?.max).filter((value): value is string => value != null)

  // Use the latest minimum and earliest maximum to find the intersection.
  const min = mins.sort()[mins.length - 1]
  const max = maxes.sort()[0]

  if (min && max && min > max) {
    return [`Filter '${fields[0].name}': date ranges do not overlap (min: ${min}, max: ${max})`]
  }

  return []
}

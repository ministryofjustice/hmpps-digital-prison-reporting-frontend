import { components } from 'src/dpr/types/api'
import { FilterType } from '../../_filters/filter-input/enum'

export type FilterFieldWithVariant = components['schemas']['FieldDefinition'] & {
  variantId?: string | undefined
}

type DashboardDefinition = components['schemas']['DashboardDefinition']

const mergeDefaultField = (existingField: FilterFieldWithVariant): void => {
  // Field exists in multiple dashboards, so it is shared.
  existingField.variantId = undefined
}

/**
 * Merges the daterange field by creating an intersection of the min and max
 * if they are set.
 *
 * @param {FilterFieldWithVariant} existingField
 * @param {FilterFieldWithVariant} field
 */
const mergeDateRangeField = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): void => {
  existingField.variantId = undefined

  if (!existingField.filter || !field.filter) {
    return
  }

  const mins = [existingField.filter.min, field.filter.min].filter((value): value is string => value != null)
  const maxes = [existingField.filter.max, field.filter.max].filter((value): value is string => value != null)

  // Rules:
  // - No mins configured => min remains undefined.
  // - One min configured => use that min.
  // - Multiple mins configured => use the latest min
  //   so the merged range starts at the overlap.
  existingField.filter.min = mins.length > 1 ? mins.sort()[mins.length - 1] : mins[0]

  // Rules:
  // - No maxes configured => max remains undefined.
  // - One max configured => use that max.
  // - Multiple maxes configured => use the earliest max
  //   so the merged range ends at the overlap.
  existingField.filter.max = maxes.length > 1 ? maxes.sort()[0] : maxes[0]

  existingField.filter.defaultValue = constrainDefaultDateRange(
    existingField.filter.defaultValue,
    existingField.filter.min,
    existingField.filter.max,
  )
}

const mergeField = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): void => {
  existingField.mandatory = existingField.mandatory || field.mandatory

  switch (existingField.filter?.type.toLowerCase()) {
    case FilterType.dateRange.toLowerCase():
      mergeDateRangeField(existingField, field)
      break

    default:
      mergeDefaultField(existingField)
  }
}

/**
 * Combines the parent child filters into a single list.
 * Appends the variantId to the field.
 * If multiple dashboards define the same filter, the filter is merged
 * and the variantId removed to indicate it is shared.
 */
export const getParentChildFilters = (dashboard: DashboardDefinition): FilterFieldWithVariant[] => {
  const fields: FilterFieldWithVariant[] = [
    ...(dashboard.filterFields ?? []).map(field => ({
      ...field,
      variantId: dashboard.id,
    })),
    ...(dashboard.childVariants ?? []).flatMap(child =>
      (child.filterFields ?? []).map(field => ({
        ...field,
        variantId: child.id,
      })),
    ),
  ]

  const fieldsResult = fields.reduce<FilterFieldWithVariant[]>((mergedFields, field) => {
    const matchingField = mergedFields.find(mergedField => canMergeField(mergedField, field))

    if (matchingField) {
      mergeField(matchingField, field)
      return mergedFields
    }

    mergedFields.push(field)

    return mergedFields
  }, [])

  return fieldsResult
}

/**
 * Determines whether a filter can be merged or not
 *
 * @param {FilterFieldWithVariant} existingField
 * @param {FilterFieldWithVariant} field
 * @return {*}  {boolean}
 */
const canMergeField = (existingField: FilterFieldWithVariant, field: FilterFieldWithVariant): boolean => {
  // 1. Fields must have the same name, type and interactive value
  if (
    existingField.name !== field.name ||
    existingField.filter?.type !== field.filter?.type ||
    existingField.filter?.interactive !== field.filter?.interactive
  ) {
    return false
  }

  // 2. Filter default values must be the same
  const existingHasDefault = existingField.filter?.defaultValue != null
  const fieldHasDefault = field.filter?.defaultValue != null

  // Both have defaults and they differ -> cannot merge
  if (existingHasDefault && fieldHasDefault && existingField.filter?.defaultValue !== field.filter?.defaultValue) {
    return false
  }

  return true
}

const constrainDefaultDateRange = (
  defaultValue: string | null | undefined,
  min: string | undefined,
  max: string | undefined,
): string | null => {
  if (!defaultValue) {
    return null
  }

  const [start, end] = defaultValue.split(' - ')

  const constrainedStart = min && start < min ? min : start

  const constrainedEnd = max && end > max ? max : end

  return `${constrainedStart} - ${constrainedEnd}`
}

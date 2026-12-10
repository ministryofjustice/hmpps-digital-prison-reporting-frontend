import { components } from 'src/dpr/types/api'

export type FilterFieldWithVariant = components['schemas']['FieldDefinition'] & {
  variantId?: string | undefined
}

type DashboardDefinition = components['schemas']['DashboardDefinition']

/**
 * Combines the parent child filters in the one list
 * Appends the variantId to the field.
 *
 * @param {DashboardDefinition} dashboard
 * @param {Map<string, DashboardDefinition>} dashboardLookup
 * @return {*}  {FilterFieldWithVariant[]}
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

  return fields.reduce<FilterFieldWithVariant[]>((mergedFields, field) => {
    const matchingField = mergedFields.find(
      mergedField => mergedField.name === field.name && mergedField.filter?.interactive === field.filter?.interactive,
    )

    if (matchingField) {
      matchingField.variantId = undefined
      return mergedFields
    }

    mergedFields.push(field)

    return mergedFields
  }, [])
}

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
  const parentFilters = (dashboard.filterFields ?? []).map(filter => ({
    ...filter,
    variantId: dashboard.id,
  }))

  const childFilters = (dashboard.childVariants ?? []).flatMap(child =>
    (child.filterFields ?? []).map(filter => ({
      ...filter,
      variantId: child.id,
    })),
  )

  return [...parentFilters, ...childFilters]
}

import { components } from 'src/dpr/types/api'

type FilterFieldWithVariant = components['schemas']['FieldDefinition'] & {
  variantId: string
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
export const getParentChildFilters = (
  dashboard: DashboardDefinition,
  dashboardLookup: Map<string, DashboardDefinition>,
): FilterFieldWithVariant[] => {
  const filters: FilterFieldWithVariant[] = []

  const collectFilters = (definition: DashboardDefinition, variantId: string): void => {
    filters.push(
      ...(definition.filterFields ?? []).map(filter => ({
        ...filter,
        variantId,
      })),
    )

    definition.childVariants?.forEach(childDefinition => {
      const child = dashboardLookup.get(childDefinition.id)

      if (child) {
        collectFilters(child, child.id)
      }
    })
  }

  collectFilters(dashboard, dashboard.id)

  return filters
}

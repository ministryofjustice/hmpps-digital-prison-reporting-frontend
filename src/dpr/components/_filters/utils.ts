import { Request, Response } from 'express'
import type { components } from '../../types/api'
import { FilterType } from './filter-input/enum'
import type { FilterOption } from './filter-input/types'
import type {
  DateFilterValue,
  DateRangeFilterValue,
  FilterValue,
  FilterValueType,
  FilterValueWithOptions,
  GranularDateRangeFilterValue,
  MultiselectFilterValue,
} from './types'

import { setUserContextDefaults } from '../../utils/Personalisation/personalisationUtils'
import SortHelper from '../_async/async-filters-form/sortByTemplate'
import { RenderFiltersReturnValue } from '../_async/async-filters-form/types'
import AutocompleteUtils from '../_inputs/autocomplete-text-input/utils'
import DateInputUtils from '../_inputs/date-input/utils'
import DateRangeInputUtils from '../_inputs/date-range/utils'
import GranularDateRangeInputUtils from '../_inputs/granular-date-range/utils'
import MultiSelectUtils from '../_inputs/multi-select/utils'

/**
 * Given a FilterValue[], will update the values to match the req.query values if present
 *
 * @param {FilterValue[]} filters
 * @param {Request} req
 * @param {string} [prefix='filters.']
 * @return {*}  {FilterValue[]}
 */

export const setFilterValuesFromRequest = (
  filters: FilterValue[],
  req: Request,
  prefix = 'filters.',
): FilterValue[] => {
  const { preventDefault } = req.query

  if (Object.keys(req.query).every(key => !key.includes(prefix)) && !preventDefault) {
    return filters
  }

  return filters.map((filter: FilterValue) => {
    const queryKey = `${prefix}${filter.name}`
    const hasQueryParam = queryKey in req.query

    let requestfilterValue: FilterValueType | undefined
    let requestfilterValues: string[] | undefined
    let requestOptionValue: string | undefined

    const type = filter.type.toLowerCase()

    switch (type) {
      case FilterType.dateRange.toLowerCase():
        requestfilterValue = DateRangeInputUtils.setValueFromRequest(filter as DateRangeFilterValue, req, prefix)
        break

      case FilterType.granularDateRange.toLowerCase():
        requestfilterValue = GranularDateRangeInputUtils.setValueFromRequest(
          filter as GranularDateRangeFilterValue,
          req,
          prefix,
        )
        break

      case FilterType.date.toLowerCase():
        requestfilterValue = DateInputUtils.setValueFromRequest(filter as DateFilterValue, req, prefix)
        break

      case FilterType.autocompleteMulti.toLowerCase():
      case FilterType.multiselect.toLowerCase(): {
        ;({ requestfilterValue, requestfilterValues } = MultiSelectUtils.setValueFromRequest(
          filter as MultiselectFilterValue,
          req,
          prefix,
        ))
        break
      }

      case FilterType.autocomplete.toLowerCase(): {
        if (!hasQueryParam && !preventDefault) {
          return filter
        }

        ;({ requestfilterValue, requestOptionValue } = AutocompleteUtils.setValueFromRequest(
          filter as FilterValueWithOptions,
          req,
          prefix,
        ))
        break
      }

      default:
        requestfilterValue = req.query[queryKey] as string | undefined
        break
    }

    let value: FilterValueType = null

    if (requestfilterValue !== undefined) {
      value = requestfilterValue
    } else if (preventDefault && type === FilterType.autocomplete.toLowerCase()) {
      value = ''
    }

    return {
      ...filter,
      value,
      ...(requestfilterValues && { values: requestfilterValues }),
      ...(requestOptionValue && { staticOptionNameValue: requestOptionValue }),
    }
  })
}

export const getFiltersFromDefinition = (
  fields: components['schemas']['FieldDefinition'][],
  interactive?: boolean,
): FilterValue[] => {
  const filters = fields
    .filter(f => f.filter)
    .filter(f => {
      if (interactive !== undefined) {
        if (f.filter?.interactive === undefined) {
          return !interactive
        }
        return interactive === f.filter.interactive
      }
      return true
    })
    .map(f => {
      const { display: text, name } = f
      const filter = <components['schemas']['FilterDefinition']>f.filter

      const { type, staticOptions, dynamicOptions, defaultValue, mandatory, pattern, index, hint } = filter
      const minimumLength =
        type === FilterType.autocompleteMulti.toLocaleLowerCase()
          ? (dynamicOptions?.minimumLength ?? 3)
          : dynamicOptions?.minimumLength

      const options: FilterOption[] = staticOptions
        ? staticOptions.map(opt => {
            return { value: opt.name, text: opt.display }
          })
        : []

      const hints = setHints(hint, mandatory, pattern, minimumLength)

      let filterData: FilterValue = {
        text,
        name,
        type: type as FilterType,
        value: defaultValue || null,
        mandatory: mandatory || false,
        minimumLength: minimumLength || 3,
        pattern: pattern || undefined,
        index: index || undefined,
        ...(hints && { hint: hints }),
      }

      const noFilterOption = {
        value: 'no-filter',
        text: 'None',
        disabled: false,
      }

      switch (type) {
        case FilterType.autocomplete.toLowerCase():
          filterData = {
            ...filterData,
            options,
          }
          break

        case FilterType.radio:
          if (!mandatory) options.unshift(noFilterOption)
          filterData = {
            ...filterData,
            options,
          }
          break

        case FilterType.select: {
          if (!mandatory) options.unshift(noFilterOption)
          options.unshift({
            value: '',
            text: 'Select your option',
            disabled: true,
            selected: true,
          })

          filterData = {
            ...filterData,
            options,
          }
          break
        }

        case FilterType.autocompleteMulti.toLocaleLowerCase():
        case FilterType.multiselect.toLowerCase(): {
          filterData = {
            ...filterData,
            options,
            values: defaultValue ? defaultValue.split(',') : [],
          }

          break
        }
        case FilterType.dateRange.toLowerCase():
          filterData = DateRangeInputUtils.getFilterFromDefinition(filter, filterData)
          break

        case FilterType.date.toLowerCase():
          filterData = DateInputUtils.getFilterFromDefinition(filter, filterData)
          break

        case FilterType.granularDateRange.toLocaleLowerCase(): {
          filterData = GranularDateRangeInputUtils.getFilterFromDefinition(filter, filterData)
          break
        }

        default:
          break
      }

      return filterData
    })

  const orderedFilters = orderFilters(filters)
  return orderedFilters
}

const setHints = (
  hint: string | null | undefined,
  mandatory: boolean,
  pattern: string | null | undefined,
  minSelected: number | null | undefined,
) => {
  const hints = []

  if (!mandatory) {
    hints.push('<p>(Optional)</p>')
  }

  if (hint) {
    hints.push(`<p>${hint}</p>`)
  }

  if (minSelected) {
    hints.push(`<p>Type ${minSelected} or more characters to search options</p>`)
  }

  if (pattern) {
    hints.push(`<p>Pattern: ${pattern}</p>`)
  }

  if (!hints.length) {
    return
  }

  return hints.join('')
}

/**
 * Initialises the sortData from the definition
 */
export const getSortByFromDefinition = (fields: components['schemas']['FieldDefinition'][]): FilterValue[] => {
  const sortBy = SortHelper.sortByTemplate()
  const options = fields
    .filter(f => f.sortable)
    .map(f => {
      if (f.defaultsort) sortBy[0].value = f.name
      const field: FilterOption = { value: f.name, text: f.display }
      sortBy[1].value = f.sortDirection ? `${f.sortDirection === 'asc'}` : 'true'
      return field
    })

  if (options.length) {
    const sortWithOptions: FilterValueWithOptions = <FilterValueWithOptions>sortBy[0]
    sortWithOptions.options = options
    sortBy[0] = sortWithOptions
    return sortBy
  }
  return []
}

/**
 * Sets the sort values from request query params if present,
 * overriding any definition defaults.
 */
export const setSortByFromRequest = (sortBy: FilterValue[], req: Request): FilterValue[] => {
  return sortBy.map(sort => {
    const queryValue = req.query[sort.name]

    return {
      ...sort,
      value: typeof queryValue === 'string' ? queryValue : sort.value,
    }
  })
}

const orderFilters = (filterValues: FilterValue[]) => {
  const noIndexFilters = filterValues.filter(f => f.index === undefined)
  const indexFilters = filterValues.filter(f => f.index !== undefined)
  indexFilters.forEach(f => {
    if (f.index !== undefined && f.index !== null) noIndexFilters.splice(f.index, 0, f)
  })
  return noIndexFilters
}

/**
 * Gets the filters for an interactive report
 *
 * @param {{
 *   fields: components['schemas']['FieldDefinition'][]
 *   req: Request
 * }} {
 *   fields,
 *   req,
 * }
 * @return {*}
 */
export const getInteractiveFilters = async ({
  fields,
  req,
}: {
  fields: components['schemas']['FieldDefinition'][]
  req: Request
}) => {
  // 1. Set the filters from the product definition
  let filters = await getFiltersFromDefinition(fields, true)

  // 2. Set values from request
  filters = setFilterValuesFromRequest(filters, req)

  return filters
}

/**
 * Gets the filters for pre-request
 *
 * @param {Request} req
 * @param {Response} res
 * @param {components['schemas']['FieldDefinition'][]} fields
 * @return {*}  {(Promise<RenderFiltersReturnValue | undefined>)}
 */
export const getRequestFilters = async (
  req: Request,
  res: Response,
  fields: components['schemas']['FieldDefinition'][],
): Promise<RenderFiltersReturnValue | undefined> => {
  if (!fields || !fields.length) {
    return undefined
  }

  // 1. Get filters from definition with default values
  let filters = getFiltersFromDefinition(fields, false)

  // 2. Get sort values and defaults from definition
  let sortBy = getSortByFromDefinition(fields)

  // 3. Override sort values with query parameters
  sortBy = setSortByFromRequest(sortBy, req)

  // 4. Update filter values with user context values. eg. establishment code
  filters = setUserContextDefaults(res, filters)

  // 5. Override filter values with query parameters
  filters = setFilterValuesFromRequest(filters, req)

  return {
    filters,
    sortBy,
  }
}

export default {
  getFiltersFromDefinition,
  setFilterValuesFromRequest,
  getInteractiveFilters,
}

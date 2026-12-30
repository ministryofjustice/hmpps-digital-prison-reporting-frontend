import { components } from '../../../../../../src/dpr/types/api'
import { invalidDefinition } from '../vis-definitions/invalid'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'list-visualisations',
  name: 'List - Invalid vis definition',
  description: 'Invalid vis definition',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Invalid vis definition',
      description: 'Invalid definition',
      visualisations: [invalidDefinition],
    },
  ],
  filterFields: [],
}

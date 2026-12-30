import { components } from 'src'
import { DashboardVisualisationType } from 'src/dpr/components/_dashboards/dashboard-visualisation/types'

export const definition: components['schemas']['DashboardDefinition'] = {
  id: 'list-visualisations_dataset_with-links',
  name: 'List - with links',
  description:
    'This dashboard represents example list visualisations using the default dataset. The dashboard aims to show a list with a link in it',
  metadata: {
    author: 'Alfred Pennyworth',
    owner: 'Bruce Wayne',
  },
  sections: [
    {
      id: 'section-1',
      display: 'Links in list',
      description: 'Exmaple showing links in lists',
      visualisations: [
        {
          id: 'links-in-list',
          type: DashboardVisualisationType.LIST,
          display: 'List with links in it',
          description: 'Example list with a link it in',
          columns: {
            keys: [
              {
                id: 'ts',
                type: 'timestamp',
              },
              {
                id: 'establishment_id',
              },
            ],
            measures: [
              {
                id: 'html_link',
                display: 'HTML link',
                type: 'HTML',
              },
            ],
            expectNulls: false,
          },
        },
      ],
    },
  ],
  filterFields: [],
}

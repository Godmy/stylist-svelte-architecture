import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of GraphClusterFilter; the title prop overrides the label. */
export const GRAPH_GRAPH_CLUSTER_FILTER_MESSAGE = {
	id: 'graph/component/molecule/graph-cluster-filter',
	role: {
		label: 'aria-label',
		title: 'title',
		toggle: 'label'
	},
	text: {
		en: {
			label: 'Cluster filter',
			title: 'Assembly layer',
			toggle: 'Toggle {cluster} layer'
		},
		ru: {
			label: 'Фильтр кластеров',
			title: 'Слой сборки',
			toggle: 'Переключить слой {cluster}'
		}
	}
} as const satisfies MessageCatalog;

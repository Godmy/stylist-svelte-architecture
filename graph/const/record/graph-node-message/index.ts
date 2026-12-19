import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const GRAPH_GRAPH_NODE_MESSAGE = {
	id: 'graph/component/atom/graph-node',
	role: {
		node: 'aria-label'
	},
	text: {
		en: {
			node: 'Graph node {name}'
		},
		ru: {
			node: 'Узел графа {name}'
		}
	}
} as const satisfies MessageCatalog;

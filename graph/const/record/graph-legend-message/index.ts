import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const GRAPH_GRAPH_LEGEND_MESSAGE = {
	id: 'graph/component/molecule/graph-legend',
	role: {
		title: 'title'
	},
	text: {
		en: {
			title: 'Domains'
		},
		ru: {
			title: 'Домены'
		}
	}
} as const satisfies MessageCatalog;

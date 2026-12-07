import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of GraphNodeCard. */
export const WORKSPACE_GRAPH_NODE_CARD_MESSAGE = {
	id: 'workspace/component/molecule/graph-node-card',
	role: {
		details: 'value',
		detailsLabel: 'aria-label',
		addField: 'action',
		addFieldLabel: 'aria-label',
		node: 'value'
	},
	text: {
		en: {
			details: 'Details',
			detailsLabel: 'View details for {name}',
			addField: 'Add Field',
			addFieldLabel: 'Add field to {name}',
			node: 'node'
		},
		ru: {
			details: 'Подробнее',
			detailsLabel: 'Подробнее: {name}',
			addField: 'Добавить поле',
			addFieldLabel: 'Добавить поле в {name}',
			node: 'узел'
		}
	}
} as const satisfies MessageCatalog;

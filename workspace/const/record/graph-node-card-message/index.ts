import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const WORKSPACE_GRAPH_NODE_CARD_MESSAGE = {
	id: 'workspace/component/molecule/graph-node-card',
	role: {
		details: 'value',
		detailsLabel: 'aria-label',
		addField: 'action',
		addFieldLabel: 'aria-label',
		node: 'value',
		card: 'aria-label',
		field: 'aria-label',
		defaultType: 'value'
	},
	text: {
		en: {
			details: 'Details',
			detailsLabel: 'View details for {name}',
			addField: 'Add Field',
			addFieldLabel: 'Add field to {name}',
			node: 'node',
			card: 'Graph node card for {name}',
			field: 'Field {name} of type {type}',
			defaultType: 'default'
		},
		ru: {
			details: 'Подробнее',
			detailsLabel: 'Подробнее: {name}',
			addField: 'Добавить поле',
			addFieldLabel: 'Добавить поле в {name}',
			node: 'узел',
			card: 'Карточка узла графа {name}',
			field: 'Поле {name} типа {type}',
			defaultType: 'по умолчанию'
		}
	}
} as const satisfies MessageCatalog;

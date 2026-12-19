import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const ERD_SCHEMA_VIEW_MESSAGE = {
	id: 'erd/component/organism/schema-view',
	role: {
		moveGravity: 'aria-label',
		dragDomain: 'aria-label',
		draggableTable: 'aria-label',
		table: 'aria-label',
		tableName: 'aria-label'
	},
	text: {
		en: {
			moveGravity: 'Move gravity zone {number}',
			dragDomain: 'Drag the {name} domain',
			draggableTable: 'draggable table',
			table: 'table',
			tableName: 'Table {name}'
		},
		ru: {
			moveGravity: 'Переместить зону притяжения {number}',
			dragDomain: 'Перетащить домен {name}',
			draggableTable: 'перетаскиваемая таблица',
			table: 'таблица',
			tableName: 'Таблица {name}'
		}
	}
} as const satisfies MessageCatalog;

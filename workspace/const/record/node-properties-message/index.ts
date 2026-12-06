import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of NodeProperties; the title prop overrides the heading. */
export const WORKSPACE_NODE_PROPERTIES_MESSAGE = {
	id: 'workspace/component/molecule/node-properties',
	role: {
		title: 'hint',
		close: 'aria-label',
		empty: 'empty'
	},
	text: {
		en: {
			title: 'Properties',
			close: 'Close properties panel',
			empty: 'No properties available.'
		},
		ru: {
			title: 'Свойства',
			close: 'Закрыть панель свойств',
			empty: 'Свойств нет.'
		}
	}
} as const satisfies MessageCatalog;

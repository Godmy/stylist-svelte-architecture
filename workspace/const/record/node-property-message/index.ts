import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const WORKSPACE_NODE_PROPERTY_MESSAGE = {
	id: 'workspace/component/atom/node-property',
	role: {
		editor: 'label'
	},
	text: {
		en: {
			editor: '{type} editor'
		},
		ru: {
			editor: 'Редактор типа {type}'
		}
	}
} as const satisfies MessageCatalog;

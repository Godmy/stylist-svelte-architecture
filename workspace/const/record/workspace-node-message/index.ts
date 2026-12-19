import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const WORKSPACE_WORKSPACE_NODE_MESSAGE = {
	id: 'workspace/component/organism/workspace-node',
	role: {
		defaultType: 'value'
	},
	text: {
		en: {
			defaultType: 'default'
		},
		ru: {
			defaultType: 'по умолчанию'
		}
	}
} as const satisfies MessageCatalog;

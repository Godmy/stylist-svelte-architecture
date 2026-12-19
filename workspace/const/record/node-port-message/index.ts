import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const WORKSPACE_NODE_PORT_MESSAGE = {
	id: 'workspace/component/atom/node-port',
	role: {
		port: 'aria-label'
	},
	text: {
		en: {
			port: 'Port {name}'
		},
		ru: {
			port: 'Порт {name}'
		}
	}
} as const satisfies MessageCatalog;

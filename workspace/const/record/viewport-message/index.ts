import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Viewport. */
export const WORKSPACE_VIEWPORT_MESSAGE = {
	id: 'workspace/component/atom/viewport',
	role: {
		role: 'aria-label',
		label: 'aria-label'
	},
	text: {
		en: {
			role: 'pan and zoom viewport',
			label: 'Interactive viewport'
		},
		ru: {
			role: 'область с прокруткой и масштабом',
			label: 'Интерактивная область'
		}
	}
} as const satisfies MessageCatalog;

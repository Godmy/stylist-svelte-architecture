import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Minimap. */
export const WORKSPACE_MINIMAP_MESSAGE = {
	id: 'workspace/component/organism/minimap',
	role: {
		label: 'aria-label',
		zoomIn: 'aria-label',
		zoomOut: 'aria-label',
		fit: 'aria-label'
	},
	text: {
		en: {
			label: 'Mini map navigation',
			zoomIn: 'Zoom in',
			zoomOut: 'Zoom out',
			fit: 'Zoom to fit'
		},
		ru: {
			label: 'Навигация по мини-карте',
			zoomIn: 'Увеличить',
			zoomOut: 'Уменьшить',
			fit: 'Вписать'
		}
	}
} as const satisfies MessageCatalog;

import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ScreenshotSelector. */
export const CANVAS_SCREENSHOT_SELECTOR_MESSAGE = {
	id: 'canvas/component/molecule/screenshot-selector',
	role: {
		label: 'aria-label'
	},
	text: {
		en: {
			label: 'Screenshot selection area'
		},
		ru: {
			label: 'Область снимка экрана'
		}
	}
} as const satisfies MessageCatalog;

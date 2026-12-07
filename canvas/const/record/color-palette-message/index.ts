import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of ColorPalette. */
export const CANVAS_COLOR_PALETTE_MESSAGE = {
	id: 'canvas/component/molecule/color-palette',
	role: {
		select: 'aria-label',
		accept: 'action'
	},
	text: {
		en: {
			select: 'Select color {color}',
			accept: 'OK'
		},
		ru: {
			select: 'Выбрать цвет {color}',
			accept: 'Готово'
		}
	}
} as const satisfies MessageCatalog;

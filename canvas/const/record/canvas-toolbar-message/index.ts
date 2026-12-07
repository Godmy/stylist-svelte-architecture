import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CanvasToolbar. */
export const CANVAS_CANVAS_TOOLBAR_MESSAGE = {
	id: 'canvas/component/molecule/canvas-toolbar',
	role: {
		label: 'aria-label',
		pen: 'value',
		eraser: 'value',
		lineWidth: 'label',
		color: 'label',
		clear: 'action',
		save: 'action',
		undo: 'action',
		redo: 'action'
	},
	text: {
		en: {
			label: 'Drawing tools',
			pen: 'Pen',
			eraser: 'Eraser',
			lineWidth: 'Line width:',
			color: 'Color:',
			clear: 'Clear',
			save: 'Save',
			undo: 'Undo',
			redo: 'Redo'
		},
		ru: {
			label: 'Инструменты рисования',
			pen: 'Перо',
			eraser: 'Ластик',
			lineWidth: 'Толщина линии:',
			color: 'Цвет:',
			clear: 'Очистить',
			save: 'Сохранить',
			undo: 'Отменить',
			redo: 'Повторить'
		}
	}
} as const satisfies MessageCatalog;

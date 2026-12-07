import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of CollaborativeEditor. */
export const CANVAS_COLLABORATIVE_EDITOR_MESSAGE = {
	id: 'canvas/component/organism/collaborative-editor',
	role: {
		bold: 'aria-label',
		italic: 'aria-label',
		underline: 'aria-label',
		alignLeft: 'aria-label',
		alignCenter: 'aria-label',
		alignRight: 'aria-label',
		bulletList: 'aria-label',
		numberedList: 'aria-label',
		comment: 'aria-label',
		collaborators: 'value',
		you: 'value'
	},
	text: {
		en: {
			bold: 'Bold',
			italic: 'Italic',
			underline: 'Underline',
			alignLeft: 'Align Left',
			alignCenter: 'Align Center',
			alignRight: 'Align Right',
			bulletList: 'Bullet List',
			numberedList: 'Numbered List',
			comment: 'Insert Comment',
			collaborators: 'Collaborators ({count})',
			you: '(You)'
		},
		ru: {
			bold: 'Полужирный',
			italic: 'Курсив',
			underline: 'Подчёркнутый',
			alignLeft: 'По левому краю',
			alignCenter: 'По центру',
			alignRight: 'По правому краю',
			bulletList: 'Маркированный список',
			numberedList: 'Нумерованный список',
			comment: 'Добавить комментарий',
			collaborators: 'Участники ({count})',
			you: '(вы)'
		}
	}
} as const satisfies MessageCatalog;

import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

export const ERD_SCHEMA_GRAVITY_MESSAGE = {
	id: 'erd/component/molecule/schema-gravity',
	role: {
		title: 'title',
		radius: 'label',
		strength: 'label',
		zones: 'value',
		add: 'action',
		zone: 'value',
		area: 'label',
		boost: 'label',
		remove: 'action',
		reset: 'action',
		hint: 'hint',
		px: 'value'
	},
	text: {
		en: {
			title: 'Gravity',
			radius: 'Attraction radius',
			strength: 'Attraction strength',
			zones: 'Local boosts',
			add: 'Add boost here',
			zone: 'Zone',
			area: 'Zone radius',
			boost: 'Extra attraction',
			remove: 'Delete zone',
			reset: 'Reset gravity',
			hint: 'Drag a zone’s centre onto the lines you want to bundle.',
			px: 'px'
		},
		ru: {
			title: 'Притяжение',
			radius: 'Радиус притяжения',
			strength: 'Сила притяжения',
			zones: 'Локальные усиления',
			add: 'Добавить усиление здесь',
			zone: 'Зона',
			area: 'Радиус зоны',
			boost: 'Дополнительное притяжение',
			remove: 'Удалить зону',
			reset: 'Сбросить гравитацию',
			hint: 'Перетащите центр зоны к линиям, которые нужно сильнее склеить.',
			px: 'пкс'
		}
	}
} as const satisfies MessageCatalog;

import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of GraphTooltip. */
export const GRAPH_GRAPH_TOOLTIP_MESSAGE = {
	id: 'graph/component/atom/graph-tooltip',
	role: {
		deps: 'status',
		more: 'action',
		none: 'value'
	},
	text: {
		en: {
			deps: {
				one: '{count} dependency',
				other: '{count} deps'
			},
			more: '+{count} more',
			none: 'no dependencies'
		},
		ru: {
			deps: {
				one: '{count} зависимость',
				few: '{count} зависимости',
				many: '{count} зависимостей',
				other: '{count} зависимости'
			},
			more: 'ещё {count}',
			none: 'нет зависимостей'
		}
	}
} as const satisfies MessageCatalog;

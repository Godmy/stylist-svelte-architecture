import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of WorkspacePalette. */
export const WORKSPACE_WORKSPACE_PALETTE_MESSAGE = {
	id: 'workspace/component/organism/workspace-palette',
	role: {
		title: 'title',
		close: 'aria-label',
		search: 'placeholder',
		list: 'aria-label',
		grid: 'aria-label',
		notFound: 'status',
		empty: 'empty',
		all: 'value'
	},
	text: {
		en: {
			title: 'Workspace Palette',
			close: 'Close palette',
			search: 'Search nodes...',
			list: 'List view',
			grid: 'Grid view',
			notFound: 'No nodes found for "{query}"',
			empty: 'No nodes available',
			all: 'All'
		},
		ru: {
			title: 'Палитра узлов',
			close: 'Закрыть палитру',
			search: 'Поиск узлов…',
			list: 'Список',
			grid: 'Плитка',
			notFound: 'Узлы по запросу «{query}» не найдены',
			empty: 'Узлов нет',
			all: 'Все'
		}
	}
} as const satisfies MessageCatalog;

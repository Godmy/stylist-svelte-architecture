import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of WorkspacePalette. */
export const WORKSPACE_WORKSPACE_PALETTE_MESSAGE = {
	id: 'workspace/component/organism/workspace-palette',
	role: {
		categorydefault: 'value',
		categorysource: 'value',
		categoryprocessor: 'value',
		categoryoutput: 'value',
		categorygateway: 'value',
		categorycustom: 'value',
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
			categorydefault: 'Default',
			categorysource: 'Source',
			categoryprocessor: 'Processor',
			categoryoutput: 'Output',
			categorygateway: 'Gateway',
			categorycustom: 'Custom',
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
			categorydefault: 'По умолчанию',
			categorysource: 'Источник',
			categoryprocessor: 'Обработчик',
			categoryoutput: 'Вывод',
			categorygateway: 'Шлюз',
			categorycustom: 'Пользовательский',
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

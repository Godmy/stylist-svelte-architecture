import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const ERD_STYLIST_SCHEMA_MESSAGE = {
	id: 'erd/component/page/stylist-schema',
	role: {
		databases: 'aria-label',
		hint: 'hint',
		loading: 'status',
		failed: 'status',
		empty: 'empty',
		invalidResponse: 'status'
	},
	text: {
		en: {
			databases: 'Databases',
			hint: 'Database structure · Refresh to reload. Diagram edits stay in this view.',
			loading: 'Loading…',
			failed: 'Could not load the schema: {error}',
			empty: 'No tables in this database.',
			invalidResponse: 'No database schema in the answer'
		},
		ru: {
			databases: 'Базы данных',
			hint: 'Структура базы данных · Обновите страницу для перезагрузки. Изменения диаграммы остаются в этом представлении.',
			loading: 'Загрузка…',
			failed: 'Не удалось загрузить схему: {error}',
			empty: 'В этой базе данных нет таблиц.',
			invalidResponse: 'В ответе нет схемы базы данных'
		}
	}
} as const satisfies MessageCatalog;

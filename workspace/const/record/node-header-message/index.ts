import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';
export const WORKSPACE_NODE_HEADER_MESSAGE = {
	id: 'workspace/component/atom/node-header',
	role: {
		duplicate: 'hint',
		duplicateLabel: 'aria-label',
		settings: 'hint',
		settingsLabel: 'aria-label',
		close: 'hint',
		closeLabel: 'aria-label',
		delete: 'hint',
		deleteLabel: 'aria-label',
		editNamed: 'aria-label'
	},
	text: {
		en: {
			duplicate: 'Duplicate',
			duplicateLabel: 'Duplicate node',
			settings: 'Settings',
			settingsLabel: 'Node settings',
			close: 'Close',
			closeLabel: 'Close node',
			delete: 'Delete',
			deleteLabel: 'Delete node',
			editNamed: 'Edit {name}'
		},
		ru: {
			duplicate: 'Дублировать',
			duplicateLabel: 'Дублировать узел',
			settings: 'Настройки',
			settingsLabel: 'Настройки узла',
			close: 'Закрыть',
			closeLabel: 'Закрыть узел',
			delete: 'Удалить',
			deleteLabel: 'Удалить узел',
			editNamed: 'Изменить {name}'
		}
	}
} as const satisfies MessageCatalog;

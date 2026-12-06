import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of Workspace. */
export const WORKSPACE_WORKSPACE_MESSAGE = {
	id: 'workspace/component/organism/workspace',
	role: {
		properties: 'hint',
		addNode: 'aria-label',
		addNodeTitle: 'hint',
		toggle: 'aria-label',
		toggleTitle: 'hint',
		help: 'aria-label'
	},
	text: {
		en: {
			properties: 'Node Properties',
			addNode: 'Add node',
			addNodeTitle: 'Add Node',
			toggle: 'Toggle properties panel',
			toggleTitle: 'Toggle Properties',
			help: 'Help'
		},
		ru: {
			properties: 'Свойства узла',
			addNode: 'Добавить узел',
			addNodeTitle: 'Добавить узел',
			toggle: 'Показать или скрыть панель свойств',
			toggleTitle: 'Панель свойств',
			help: 'Справка'
		}
	}
} as const satisfies MessageCatalog;

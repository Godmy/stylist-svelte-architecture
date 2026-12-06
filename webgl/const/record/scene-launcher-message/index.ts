import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SceneLauncher. */
export const WEBGL_SCENE_LAUNCHER_MESSAGE = {
	id: 'webgl/component/organism/scene-launcher',
	role: {
		circle: 'value',
		hyperspace: 'value'
	},
	text: {
		en: {
			circle: 'Open circle',
			hyperspace: 'Open hyperspace'
		},
		ru: {
			circle: 'Открыть круги',
			hyperspace: 'Открыть гиперпространство'
		}
	}
} as const satisfies MessageCatalog;

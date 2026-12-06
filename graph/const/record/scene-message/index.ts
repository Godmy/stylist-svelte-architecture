import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Default texts of Scene; title, rotateHint and zoomHint props override them. */
export const GRAPH_SCENE_MESSAGE = {
	id: 'graph/component/organism/scene',
	role: {
		title: 'hint',
		rotate: 'hint',
		zoom: 'hint'
	},
	text: {
		en: {
			title: 'WebGL Graph',
			rotate: 'LMB + drag to orbit the camera',
			zoom: 'Mouse wheel to zoom'
		},
		ru: {
			title: 'Граф WebGL',
			rotate: 'ЛКМ + перетаскивание — вращение камеры',
			zoom: 'Колесо мыши — масштаб'
		}
	}
} as const satisfies MessageCatalog;

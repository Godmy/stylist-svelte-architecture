import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of SceneCameraControl. */
export const GRAPH_SCENE_CAMERA_CONTROL_MESSAGE = {
	id: 'graph/component/molecule/scene-camera-control',
	role: {
		label: 'aria-label',
		plane: 'value',
		planeLabel: 'aria-label',
		depth: 'aria-label',
		near: 'value',
		far: 'value',
		fit: 'action'
	},
	text: {
		en: {
			label: 'Camera zoom and movement',
			plane: 'Camera plane',
			planeLabel: 'Camera movement plane',
			depth: 'Zoom depth',
			near: 'near',
			far: 'far',
			fit: 'fit radius'
		},
		ru: {
			label: 'Масштаб и перемещение камеры',
			plane: 'Плоскость камеры',
			planeLabel: 'Плоскость перемещения камеры',
			depth: 'Глубина масштаба',
			near: 'ближе',
			far: 'дальше',
			fit: 'радиус вписывания'
		}
	}
} as const satisfies MessageCatalog;

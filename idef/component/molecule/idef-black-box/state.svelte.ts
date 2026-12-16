import type { HTMLAttributes } from 'svelte/elements';
import type { RecipeIdefBlackBox } from '$stylist/idef/interface/recipe/idef-black-box';

export function createIdefBlackBoxState(
	getProps: () => RecipeIdefBlackBox & HTMLAttributes<HTMLDivElement>
) {
	const props = $derived(getProps());
	const width = $derived(props.width ?? 920);
	const height = $derived(props.height ?? 420);
	const boxWidth = $derived(props.boxWidth ?? 320);
	const boxHeight = $derived(props.boxHeight ?? 220);
	const boxX = $derived((width - boxWidth) / 2);
	const boxY = $derived((height - boxHeight) / 2);

	return {
		get width() {
			return width;
		},
		get height() {
			return height;
		},
		get boxWidth() {
			return boxWidth;
		},
		get boxHeight() {
			return boxHeight;
		},
		get boxX() {
			return boxX;
		},
		get boxY() {
			return boxY;
		}
	};
}

export default createIdefBlackBoxState;

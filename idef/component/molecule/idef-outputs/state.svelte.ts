import type { HTMLAttributes } from 'svelte/elements';
import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';

export function createIdefOutputsState(
	getProps: () => RecipeIdefIo & HTMLAttributes<HTMLDivElement>
) {
	const props = $derived(getProps());
	const boxWidth = $derived(props.boxWidth ?? 0);
	const startX = $derived(props.boxX + boxWidth);
	const endX = $derived(props.endX ?? props.boxX + boxWidth + 140);
	const positions = $derived.by(() => {
		if (props.ports.length === 0) return [];
		const top = props.boxY ?? 0;
		const step = props.boxHeight / (props.ports.length + 1);
		return props.ports.map((port, index) => ({ port, y: top + step * (index + 1) }));
	});

	return {
		get startX() {
			return startX;
		},
		get endX() {
			return endX;
		},
		get positions() {
			return positions;
		}
	};
}

export default createIdefOutputsState;

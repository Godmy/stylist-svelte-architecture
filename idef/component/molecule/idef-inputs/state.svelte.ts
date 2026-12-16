import type { HTMLAttributes } from 'svelte/elements';
import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';

export function createIdefInputsState(
	getProps: () => RecipeIdefIo & HTMLAttributes<HTMLDivElement>
) {
	const props = $derived(getProps());
	const startX = $derived(props.startX ?? 32);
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
		get positions() {
			return positions;
		}
	};
}

export default createIdefInputsState;

import type { HTMLAttributes } from 'svelte/elements';
import type { RecipeIdefDiagram } from '$stylist/idef/interface/recipe/idef-diagram';

export function createIdefDiagramState(
	getProps: () => RecipeIdefDiagram & HTMLAttributes<HTMLDivElement>
) {
	const props = $derived(getProps());
	const containerClasses = $derived(
		typeof props.class === 'string' ? `idef-diagram ${props.class}` : 'idef-diagram'
	);
	const svgClasses = $derived('idef-diagram__svg');
	const width = $derived(props.width ?? 960);
	const height = $derived(props.height ?? 460);

	return {
		get containerClasses() {
			return containerClasses;
		},
		get svgClasses() {
			return svgClasses;
		},
		get width() {
			return width;
		},
		get height() {
			return height;
		}
	};
}

export default createIdefDiagramState;

import type { HTMLAttributes } from 'svelte/elements';
import type { RecipeIdefPortLabel } from '$stylist/idef/interface/recipe/idef-port-label';

export function createIdefPortLabelState(
	getProps: () => RecipeIdefPortLabel & HTMLAttributes<HTMLSpanElement>
) {
	const props = $derived(getProps());
	const classes = $derived(
		typeof props.class === 'string' ? `idef-port-label ${props.class}` : 'idef-port-label'
	);

	return {
		get classes() {
			return classes;
		}
	};
}

export default createIdefPortLabelState;

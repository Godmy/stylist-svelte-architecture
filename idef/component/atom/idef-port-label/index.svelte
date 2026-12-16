<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeIdefPortLabel } from '$stylist/idef/interface/recipe/idef-port-label';
	import createIdefPortLabelState from '$stylist/idef/component/atom/idef-port-label/state.svelte';

	let props: RecipeIdefPortLabel & HTMLAttributes<HTMLSpanElement> = $props();
	const state = createIdefPortLabelState(() => props);
</script>

<text
	class={state.classes}
	x={props.x}
	y={props.y}
	text-anchor={props.anchor ?? 'middle'}
	fill={props.color ?? 'var(--color-text-secondary)'}
>
	{props.text}
</text>

<style>
	:global(.idef-port-label) {
		fill: var(--color-text-secondary);
		font-size: 0.75rem;
		font-weight: var(--font-weight-medium, 500);
	}
</style>

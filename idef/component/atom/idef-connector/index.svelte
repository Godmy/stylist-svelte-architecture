<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import type { RecipeIdefConnector } from '$stylist/idef/interface/recipe/idef-connector';
	import createIdefConnectorState from '$stylist/idef/component/atom/idef-connector/state.svelte';
	import IdefPortLabel from '$stylist/idef/component/atom/idef-port-label/index.svelte';

	let props: RecipeIdefConnector & SVGAttributes<SVGGElement> = $props();
	const state = createIdefConnectorState(() => props);
</script>

<g class={state.groupClasses}>
	<line
		class={state.lineClasses}
		x1={props.x1}
		y1={props.y1}
		x2={props.x2}
		y2={props.y2}
		stroke={state.color}
		stroke-width="1.5"
	/>
	{#if state.showArrow}
		<polygon points={state.arrow} fill={state.color} />
	{/if}
	<IdefPortLabel
		text={props.label}
		x={state.labelX}
		y={props.y1 - 6}
		anchor={state.labelAnchor}
		color={props.color}
		class={state.labelClasses}
	/>
</g>

<style>
	:global(.idef-connector__line) {
		stroke: var(--color-text-secondary);
	}

	:global(.idef-connector__label) {
		fill: var(--color-text-secondary);
		font-size: 0.75rem;
	}
</style>

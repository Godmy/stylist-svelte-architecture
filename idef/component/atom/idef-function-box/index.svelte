<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import type { RecipeIdefFunctionBox } from '$stylist/idef/interface/recipe/idef-function-box';
	import createIdefFunctionBoxState from '$stylist/idef/component/atom/idef-function-box/state.svelte';

	let props: RecipeIdefFunctionBox & SVGAttributes<SVGGElement> = $props();
	const state = createIdefFunctionBoxState(() => props);
</script>

<g class={state.groupClasses}>
	<rect
		class={state.rectClasses}
		x={state.x}
		y={state.y}
		width={state.width}
		height={state.height}
		rx="10"
		ry="10"
		stroke-width="1.5"
	/>
	<text class={state.titleClasses} x={state.centerX} y={state.titleY} text-anchor="middle">
		{props.title}
	</text>
	{#if props.subtitle}
		<text class={state.subtitleClasses} x={state.centerX} y={state.subtitleY} text-anchor="middle">
			{props.subtitle}
		</text>
	{/if}
</g>

<style>
	:global(.idef-function-box__rect) {
		fill: var(--color-background-secondary);
		stroke: var(--color-border-primary);
	}

	:global(.idef-function-box__title) {
		fill: var(--color-text-primary);
		font-size: 0.875rem;
		font-weight: var(--font-weight-semibold, 600);
	}

	:global(.idef-function-box__subtitle) {
		fill: var(--color-text-secondary);
		font-size: 0.75rem;
	}
</style>

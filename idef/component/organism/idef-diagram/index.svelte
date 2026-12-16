<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeIdefDiagram } from '$stylist/idef/interface/recipe/idef-diagram';
	import createIdefDiagramState from '$stylist/idef/component/organism/idef-diagram/state.svelte';
	import IdefBlackBox from '$stylist/idef/component/molecule/idef-black-box/index.svelte';

	let props: RecipeIdefDiagram & HTMLAttributes<HTMLDivElement> = $props();
	const state = createIdefDiagramState(() => props);
</script>

<section class={state.containerClasses}>
	{#if props.title}
		<h3 class="idef-diagram__title">{props.title}</h3>
	{/if}
	<svg
		class={state.svgClasses}
		width={state.width}
		height={state.height}
		role="img"
		aria-label={props.title}
	>
		<IdefBlackBox
			title={props.title}
			subtitle={props.subtitle}
			inputs={props.inputs}
			outputs={props.outputs}
			width={state.width}
			height={state.height}
		/>
	</svg>
</section>

<style>
	:global(.idef-diagram) {
		display: inline-flex;
		flex-direction: column;
		gap: 0.75rem;
		border-radius: 0.75rem;
		border: 1px solid var(--color-border-primary);
		background-color: var(--color-background-primary);
		padding: 0.75rem;
	}

	:global(.idef-diagram__title) {
		font-size: 0.875rem;
		font-weight: var(--font-weight-semibold, 600);
		color: var(--color-text-primary);
	}

	:global(.idef-diagram__svg) {
		display: block;
		overflow: visible;
	}
</style>

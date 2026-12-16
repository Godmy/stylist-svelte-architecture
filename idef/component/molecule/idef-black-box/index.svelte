<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeIdefBlackBox } from '$stylist/idef/interface/recipe/idef-black-box';
	import createIdefBlackBoxState from '$stylist/idef/component/molecule/idef-black-box/state.svelte';
	import IdefFunctionBox from '$stylist/idef/component/atom/idef-function-box/index.svelte';
	import IdefInputs from '$stylist/idef/component/molecule/idef-inputs/index.svelte';
	import IdefOutputs from '$stylist/idef/component/molecule/idef-outputs/index.svelte';

	let props: RecipeIdefBlackBox & HTMLAttributes<HTMLDivElement> = $props();
	const state = createIdefBlackBoxState(() => props);

	const leftMargin = $derived(40);
	const rightMargin = $derived(40);
</script>

<g>
	<IdefInputs
		ports={props.inputs}
		boxX={state.boxX}
		boxY={state.boxY}
		boxHeight={state.boxHeight}
		startX={leftMargin}
	/>

	<IdefFunctionBox
		title={props.title}
		subtitle={props.subtitle}
		x={state.boxX}
		y={state.boxY}
		width={state.boxWidth}
		height={state.boxHeight}
	/>

	<IdefOutputs
		ports={props.outputs}
		boxX={state.boxX}
		boxWidth={state.boxWidth}
		boxY={state.boxY}
		boxHeight={state.boxHeight}
		endX={state.width - rightMargin}
	/>
</g>

<style>
</style>

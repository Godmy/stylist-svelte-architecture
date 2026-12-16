<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';
	import createIdefInputsState from '$stylist/idef/component/molecule/idef-inputs/state.svelte';
	import IdefConnector from '$stylist/idef/component/atom/idef-connector/index.svelte';

	let props: RecipeIdefIo & HTMLAttributes<HTMLDivElement> = $props();
	const state = createIdefInputsState(() => props);
</script>

<g>
	{#each state.positions as item (item.port.id)}
		<IdefConnector
			label={item.port.label ?? ''}
			direction="input"
			x1={state.startX}
			y1={item.y}
			x2={props.boxX}
			y2={item.y}
			color={(item.port as { color?: string }).color}
		/>
	{/each}
</g>

<style>
</style>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';
	import createIdefOutputsState from '$stylist/idef/component/molecule/idef-outputs/state.svelte';
	import IdefConnector from '$stylist/idef/component/atom/idef-connector/index.svelte';

	let props: RecipeIdefIo & HTMLAttributes<HTMLDivElement> = $props();
	const state = createIdefOutputsState(() => props);
</script>

<g>
	{#each state.positions as item (item.port.id)}
		<IdefConnector
			label={item.port.label ?? ''}
			direction="output"
			x1={state.startX}
			y1={item.y}
			x2={state.endX}
			y2={item.y}
			color={(item.port as { color?: string }).color}
		/>
	{/each}
</g>

<style>
</style>

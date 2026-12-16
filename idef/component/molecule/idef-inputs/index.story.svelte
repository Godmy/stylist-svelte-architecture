<script lang="ts">
	import IdefInputs from '$stylist/idef/component/molecule/idef-inputs/index.svelte';
	import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';

	// Render of index.story.ts: the connectors are an SVG group drawn against a box outline.
	let args: RecipeIdefIo = $props();
</script>

<svg width="460" height="260">
	<rect
		x={args.boxX}
		y={args.boxY ?? 0}
		width="220"
		height={args.boxHeight}
		fill="none"
		stroke="#cbd5e1"
	/>
	<IdefInputs {...args} />
</svg>

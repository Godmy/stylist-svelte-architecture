<script lang="ts">
	import IdefPortLabel from '$stylist/idef/component/atom/idef-port-label/index.svelte';
	import type { RecipeIdefPortLabel } from '$stylist/idef/interface/recipe/idef-port-label';

	// Render of index.story.ts: the label is an SVG text element that needs an svg parent.
	let args: RecipeIdefPortLabel = $props();
</script>

<svg width="320" height="100">
	<IdefPortLabel {...args} />
</svg>

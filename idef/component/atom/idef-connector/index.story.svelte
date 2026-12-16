<script lang="ts">
	import IdefConnector from '$stylist/idef/component/atom/idef-connector/index.svelte';
	import type { RecipeIdefConnector } from '$stylist/idef/interface/recipe/idef-connector';

	// Render of index.story.ts: the connector is an SVG fragment that needs an svg parent.
	let args: RecipeIdefConnector = $props();
</script>

<svg width="420" height="120">
	<IdefConnector {...args} />
</svg>

<script lang="ts">
	import IdefFunctionBox from '$stylist/idef/component/atom/idef-function-box/index.svelte';
	import type { RecipeIdefFunctionBox } from '$stylist/idef/interface/recipe/idef-function-box';

	// Render of index.story.ts: the function box is an SVG fragment that needs an svg parent.
	let args: RecipeIdefFunctionBox = $props();
</script>

<svg width="420" height="250">
	<IdefFunctionBox {...args} />
</svg>

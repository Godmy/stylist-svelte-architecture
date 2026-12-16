<script lang="ts">
	import IdefBlackBox from '$stylist/idef/component/molecule/idef-black-box/index.svelte';
	import type { RecipeIdefBlackBox } from '$stylist/idef/interface/recipe/idef-black-box';

	// Render of index.story.ts: the black box is an SVG group that needs an svg parent.
	let args: RecipeIdefBlackBox = $props();
</script>

<svg width={args.width ?? 920} height={args.height ?? 420}>
	<IdefBlackBox {...args} />
</svg>

<script lang="ts">
	import SchemaGravity from '$stylist/erd/component/molecule/schema-gravity/index.svelte';
	import type { RecipeSchemaGravity } from '$stylist/erd/interface/recipe/schema-gravity';
	import type { SchemaGravityZone } from '$stylist/erd/type/object/schema-gravity-zone';

	// Render of index.story.ts: the callbacks cannot cross postMessage, so the story keeps the state.
	let args: Partial<RecipeSchemaGravity> = $props();
	let radius = $state(0);
	let strength = $state(0);
	let zones = $state<SchemaGravityZone[]>([]);
	let selectedId = $state<string | null>(null);
	$effect.pre(() => {
		radius = args.radius ?? 112;
		strength = args.strength ?? 1;
		zones = [...(args.zones ?? [])];
		selectedId = args.selectedId ?? null;
	});
</script>

<SchemaGravity
	{radius}
	{strength}
	{zones}
	{selectedId}
	onRadiusChange={(value) => (radius = value)}
	onStrengthChange={(value) => (strength = value)}
	onAdd={() => {
		const id = `zone-${zones.length + 1}`;
		zones = [...zones, { id, x: 200, y: 200, radius: 180, strength: 2 }];
		selectedId = id;
	}}
	onSelect={(id) => (selectedId = id)}
	onUpdate={(id, patch) =>
		(zones = zones.map((zone) => (zone.id === id ? { ...zone, ...patch } : zone)))}
	onRemove={(id) => {
		zones = zones.filter((zone) => zone.id !== id);
		if (selectedId === id) selectedId = null;
	}}
	onToggle={() => {}}
	onReset={() => {
		radius = 112;
		strength = 1;
		zones = [];
		selectedId = null;
	}}
/>

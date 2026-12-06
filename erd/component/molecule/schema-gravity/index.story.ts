import SchemaGravity from '$stylist/erd/component/molecule/schema-gravity/index.svelte';
import type { RecipeSchemaGravity } from '$stylist/erd/interface/recipe/schema-gravity';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** The callbacks cannot cross postMessage, so the render owns them and keeps the state. */
export default {
	component: SchemaGravity,
	title: 'Gravity controls',
	description: 'Global attraction radius and strength with an editable local boost zone.',
	args: {
		radius: 112,
		strength: 1,
		zones: [{ id: 'demo', x: 200, y: 200, radius: 180, strength: 2 }],
		selectedId: 'demo'
	},
	controls: {
		radius: { type: 'range', min: 0, max: 512, step: 8 },
		strength: { type: 'range', min: 0, max: 4, step: 0.25 },
		zones: {
			type: 'json',
			example: [{ id: 'demo', x: 200, y: 200, radius: 180, strength: 2 }]
		},
		selectedId: { type: 'text' }
	},
	presets: { empty: { zones: [], selectedId: null } }
} satisfies ContractStory<RecipeSchemaGravity>;

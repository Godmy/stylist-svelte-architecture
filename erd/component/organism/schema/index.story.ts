import Schema from '$stylist/erd/component/organism/schema/index.svelte';
import type { RecipeSchema } from '$stylist/erd/interface/recipe/schema';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import schemaSource from '$stylist/erd/data/md/schema/schema.md?raw';

/**
 * The first 24 tables of the sample: enough for clusters, relations and dragging while the
 * story mounts quickly. Without `value` the component shows the full 166-table schema.
 */
const sample = schemaSource
	.split(/\r?\n(?=CREATE TABLE)/)
	.slice(0, 24)
	.join('\n');

export default {
	component: Schema,
	title: 'Schema',
	description:
		'Composed ERD organism with text dialect editor, toolbar controls and draggable schema view.',
	args: {
		value: sample,
		zoom: 1,
		showRelations: true,
		highlightRelations: true,
		layout: 'clusters',
		draggable: true
	},
	controls: {
		zoom: { type: 'number', min: 0.5, max: 1.6, step: 0.1 },
		showRelations: { type: 'boolean' },
		highlightRelations: { type: 'boolean' },
		layout: { type: 'select', options: ['grid', 'wide', 'columns', 'radial', 'clusters', 'star'] },
		draggable: { type: 'boolean' }
	},
	layout: 'fullscreen'
} satisfies ContractStory<RecipeSchema>;

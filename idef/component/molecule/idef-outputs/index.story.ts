import IdefOutputs from '$stylist/idef/component/molecule/idef-outputs/index.svelte';
import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Output connectors; index.story.svelte supplies the SVG parent and the box outline. */
export default {
	component: IdefOutputs,
	title: 'IDEF0Outputs',
	description: 'Output connectors for IDEF0 black-box.',
	args: {
		ports: [
			{ id: 'o1', label: 'Approved order' },
			{ id: 'o2', label: 'Rejection reason' }
		],
		boxX: 40,
		boxWidth: 220,
		boxY: 30,
		boxHeight: 200,
		endX: 500
	}
} satisfies ContractStory<RecipeIdefIo>;

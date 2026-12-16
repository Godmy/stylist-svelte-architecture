import IdefInputs from '$stylist/idef/component/molecule/idef-inputs/index.svelte';
import type { RecipeIdefIo } from '$stylist/idef/interface/recipe/idef-io';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Input connectors; index.story.svelte supplies the SVG parent and the box outline. */
export default {
	component: IdefInputs,
	title: 'IDEF0Inputs',
	description: 'Input connectors for IDEF0 black-box.',
	args: {
		ports: [
			{ id: 'i1', label: 'SlotOrder request' },
			{ id: 'i2', label: 'Customer profile' },
			{ id: 'i3', label: 'Business rules' }
		],
		boxX: 180,
		boxY: 30,
		boxHeight: 200,
		startX: 20
	}
} satisfies ContractStory<RecipeIdefIo>;

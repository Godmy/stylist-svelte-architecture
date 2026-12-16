import IdefBlackBox from '$stylist/idef/component/molecule/idef-black-box/index.svelte';
import type { RecipeIdefBlackBox } from '$stylist/idef/interface/recipe/idef-black-box';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Complete IDEF0 black box; index.story.svelte supplies the SVG parent. */
export default {
	component: IdefBlackBox,
	title: 'IDEF0BlackBox',
	description: 'Complete IDEF0 black-box molecule.',
	args: {
		title: 'A0 Fulfill SlotOrder',
		subtitle: 'Black Box',
		inputs: [
			{ id: 'i1', label: 'SlotOrder' },
			{ id: 'i2', label: 'Customer data' },
			{ id: 'i3', label: 'Pricing rules' }
		],
		outputs: [
			{ id: 'o1', label: 'Shipment' },
			{ id: 'o2', label: 'Invoice' }
		],
		width: 920,
		height: 420
	},
	controls: {
		title: { type: 'text' },
		subtitle: { type: 'text' }
	}
} satisfies ContractStory<RecipeIdefBlackBox>;

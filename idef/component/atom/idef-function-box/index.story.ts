import IdefFunctionBox from '$stylist/idef/component/atom/idef-function-box/index.svelte';
import type { RecipeIdefFunctionBox } from '$stylist/idef/interface/recipe/idef-function-box';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** IDEF0 function block; index.story.svelte supplies the SVG parent. */
export default {
	component: IdefFunctionBox,
	title: 'IDEF0FunctionBox',
	description: 'IDEF0 function block atom.',
	args: {
		title: 'A0 Process SlotOrder',
		subtitle: 'Black Box Function',
		x: 50,
		y: 20,
		width: 320,
		height: 200
	},
	controls: {
		title: { type: 'text' },
		subtitle: { type: 'text' }
	}
} satisfies ContractStory<RecipeIdefFunctionBox>;

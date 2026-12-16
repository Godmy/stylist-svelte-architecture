import IdefPortLabel from '$stylist/idef/component/atom/idef-port-label/index.svelte';
import type { RecipeIdefPortLabel } from '$stylist/idef/interface/recipe/idef-port-label';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Port label; index.story.svelte supplies the SVG parent. */
export default {
	component: IdefPortLabel,
	title: 'IDEF0PortLabel',
	description: 'Label for IDEF0 ports.',
	args: { text: 'Customer request', x: 160, y: 40, anchor: 'start' },
	controls: {
		text: { type: 'text' },
		anchor: { type: 'select', options: ['start', 'middle', 'end'] }
	}
} satisfies ContractStory<RecipeIdefPortLabel>;

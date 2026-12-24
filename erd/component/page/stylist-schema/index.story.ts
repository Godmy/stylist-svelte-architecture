import StylistSchema from '$stylist/erd/component/page/stylist-schema/index.svelte';
import type { RecipeStylistSchema } from '$stylist/erd/interface/recipe/stylist-schema';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StylistSchema,
	title: 'Stylist schema',
	description:
		'Site database ERD. `src` loads the live SQLite structure from the site (owner only); the Demo preset shows sample structure without a server.',
	args: {
		src: '/api/database/schema'
	},
	controls: {
		src: { type: 'text' }
	},
	presets: {
		Science: { src: '/api/database/schema?database=science' },
		Demo: {
			src: '',
			databases: [
				{ id: 'translation', title: 'Translation · catalog' },
				{ id: 'hackathon', title: 'Hackathon' },
				{ id: 'science', title: 'Science · clients' }
			],
			databaseId: 'translation',
			value:
				'table locale {\n code TEXT pk\n}\n\ntable translation {\n node TEXT pk\n locale TEXT pk -> locale.code\n value TEXT required\n}\n'
		}
	},
	layout: 'fullscreen'
} satisfies ContractStory<RecipeStylistSchema>;

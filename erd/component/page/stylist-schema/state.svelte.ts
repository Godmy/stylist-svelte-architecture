import type { RecipeStylistSchema } from '$stylist/erd/interface/recipe/stylist-schema';

export default function createStylistSchemaState(getProps: () => RecipeStylistSchema) {
	const props = $derived(getProps());
	const title = $derived(
		props.databases.find((database) => database.id === props.databaseId)?.title ?? props.databaseId
	);
	return {
		get title() {
			return title;
		}
	};
}

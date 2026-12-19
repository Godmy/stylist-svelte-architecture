import type { RecipeStylistSchema } from '$stylist/erd/interface/recipe/stylist-schema';
import type { SlotStylistSchema } from '$stylist/erd/interface/slot/stylist-schema';
import { asyncGetJsonSource } from '$stylist/management/function/async-get/json-source';

export default function createStylistSchemaState(getProps: () => RecipeStylistSchema) {
	const props = $derived(getProps());
	const isSchema = (body: unknown): body is Required<Omit<SlotStylistSchema, 'src'>> =>
		Array.isArray((body as SlotStylistSchema)?.databases) &&
		typeof (body as SlotStylistSchema)?.databaseId === 'string' &&
		typeof (body as SlotStylistSchema)?.value === 'string';
	let loaded = $state<Required<Omit<SlotStylistSchema, 'src'>> | undefined>();
	let chosen = $state<string | undefined>();
	let loading = $state(false);
	let error = $state('');
	let reload = $state(0);

	$effect(() => {
		void props.src;
		chosen = undefined;
		loaded = undefined;
	});
	$effect(() => {
		const src = props.src;
		void reload;
		if (!src) return;
		const url = chosen
			? `${src}${src.includes('?') ? '&' : '?'}database=${encodeURIComponent(chosen)}`
			: src;
		const controller = new AbortController();
		loading = true;
		error = '';
		asyncGetJsonSource(url, {
			signal: controller.signal,
			check: isSchema,
			message: 'No database schema in the answer'
		})
			.then((body) => {
				loaded = body;
			})
			.catch((reason: unknown) => {
				if (!controller.signal.aborted)
					error = reason instanceof Error ? reason.message : String(reason);
			})
			.finally(() => {
				if (!controller.signal.aborted) loading = false;
			});
		return () => controller.abort();
	});

	const remote = $derived(Boolean(props.src));
	const databases = $derived(remote ? (loaded?.databases ?? []) : (props.databases ?? []));
	const databaseId = $derived(remote ? (loaded?.databaseId ?? chosen ?? '') : (props.databaseId ?? ''));
	const value = $derived(remote ? (loaded?.value ?? '') : (props.value ?? ''));
	const title = $derived(
		databases.find((database) => database.id === databaseId)?.title ?? databaseId
	);
	return {
		get remote() {
			return remote;
		},
		get databases() {
			return databases;
		},
		get databaseId() {
			return databaseId;
		},
		get value() {
			return value;
		},
		get title() {
			return title;
		},
		get loading() {
			return loading;
		},
		get error() {
			return error;
		},
		/** With `src`: load another database in place instead of navigating. */
		select(id: string) {
			chosen = id;
			reload += 1;
		}
	};
}

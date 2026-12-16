<script lang="ts">
	import Schema from '$stylist/erd/component/organism/schema/index.svelte';
	import type { RecipeStylistSchema } from '$stylist/erd/interface/recipe/stylist-schema';
	import createStylistSchemaState from '$stylist/erd/component/page/stylist-schema/state.svelte';

	let props: RecipeStylistSchema = $props();
	const state = createStylistSchemaState(() => props);
</script>

<section class="stylist-schema">
	<header>
		<h1>Stylist · ERD</h1>
		<nav aria-label="Databases">
			{#each props.databases as database (database.id)}
				<a
					href={`?database=${encodeURIComponent(database.id)}`}
					aria-current={database.id === props.databaseId ? 'page' : undefined}
				>
					{database.title}
				</a>
			{/each}
		</nav>
		<p>Database structure · Refresh to reload. Diagram edits stay in this view.</p>
	</header>
	<div class="stylist-schema__diagram">
		{#key props.databaseId}
			{#if props.value.trim()}
				<Schema
					value={props.value}
					title={state.title}
					layout="clusters"
					showRelations
					highlightRelations
					draggable
					textPanelVisible={false}
				/>
			{:else}
				<p>No tables in this database.</p>
			{/if}
		{/key}
	</div>
</section>

<style>
	.stylist-schema {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		height: 100%;
		min-height: 32rem;
	}
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}
	h1,
	p {
		margin: 0;
	}
	h1 {
		font-size: 1.25rem;
	}
	p {
		font-size: 0.875rem;
		opacity: 0.7;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	a {
		color: inherit;
		padding: 0.5rem 0.75rem;
		border: 1px solid currentColor;
		border-radius: 0.5rem;
		text-decoration: none;
	}
	a[aria-current='page'] {
		font-weight: 700;
		background: color-mix(in srgb, currentColor 12%, transparent);
	}
	.stylist-schema__diagram {
		flex: 1;
		min-height: 0;
	}
</style>

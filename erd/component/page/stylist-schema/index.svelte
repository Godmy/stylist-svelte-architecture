<script lang="ts">
	import { ERD_STYLIST_SCHEMA_MESSAGE } from '$stylist/erd/const/record/stylist-schema-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	const t = useMessage(ERD_STYLIST_SCHEMA_MESSAGE);

	import Schema from '$stylist/erd/component/organism/schema/index.svelte';
	import type { RecipeStylistSchema } from '$stylist/erd/interface/recipe/stylist-schema';
	import createStylistSchemaState from '$stylist/erd/component/page/stylist-schema/state.svelte';

	let props: RecipeStylistSchema = $props();
	const state = createStylistSchemaState(() => props);
	const uid = $props.id();
</script>

<section class="stylist-schema">
	<header>
		<h1>
			<button
				class="heading"
				type="button"
				aria-describedby={uid + '-hint'}
				onpointerenter={state.showHint}
				onfocus={state.showHint}
				onclick={(event) => {
					state.showHint();
					event.currentTarget.focus();
				}}
				onkeydown={state.onHintKey}
			>
				ERD
				<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
					<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.3" />
					<path
						d="M8 7.5v3.6M8 4.8v.2"
						stroke="currentColor"
						stroke-width="1.6"
						stroke-linecap="round"
					/>
				</svg>
			</button>
			<span id={uid + '-hint'} role="tooltip" class:dismissed={state.hintDismissed}
				>{t('hint')}</span
			>
		</h1>
		<div class="tabs" role={state.remote ? 'tablist' : 'navigation'} aria-label={t('databases')}>
			{#each state.databases as database, index (database.id)}
				{#if state.remote}
					<button
						type="button"
						role="tab"
						id={uid + '-tab-' + index}
						aria-selected={database.id === state.databaseId}
						aria-controls={uid + '-panel'}
						tabindex={database.id === state.databaseId ? 0 : -1}
						onkeydown={state.onTabKey}
						onclick={() => state.select(database.id)}>{database.title}</button
					>
				{:else}
					<a
						href={`?database=${encodeURIComponent(database.id)}`}
						aria-current={database.id === state.databaseId ? 'page' : undefined}>{database.title}</a
					>
				{/if}
			{/each}
		</div>
	</header>
	{#if state.loading}<p role="status">{t('loading')}</p>{/if}
	{#if state.error}<p role="alert">{t('failed', { error: state.error })}</p>{/if}
	<div
		class="stylist-schema__diagram"
		id={uid + '-panel'}
		role={state.remote ? 'tabpanel' : undefined}
		aria-labelledby={state.remote && state.activeIndex >= 0
			? uid + '-tab-' + state.activeIndex
			: undefined}
		aria-busy={state.loading}
	>
		{#key state.databaseId}
			{#if state.value.trim()}
				<Schema
					value={state.value}
					title=""
					layout="clusters"
					showRelations
					highlightRelations
					draggable
					textPanelVisible={false}
				/>
			{:else if !state.loading && !state.error}
				<p>{t('empty')}</p>
			{/if}
		{/key}
	</div>
</section>

<style>
	.stylist-schema {
		--rule: var(--color-border-primary, color-mix(in srgb, currentColor 16%, transparent));
		--accent: var(--color-primary-600, #3977df);
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 32rem;
		min-width: 0;
		container-type: inline-size;
	}
	header {
		display: flex;
		align-items: center;
		gap: 1rem;
		border-bottom: 1px solid var(--rule);
	}
	h1 {
		position: relative;
		margin: 0;
		font-size: 1.15rem;
	}
	button,
	a {
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		cursor: pointer;
		text-decoration: none;
	}
	.heading {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.55rem;
		letter-spacing: 0.03em;
		font-weight: 700;
	}
	svg {
		color: var(--accent);
	}
	[role='tooltip'] {
		position: absolute;
		z-index: 20;
		inset: 100% auto auto 0;
		width: min(21rem, 95cqi);
		box-sizing: border-box;
		padding: 0.75rem 0.9rem;
		border-radius: 0.6rem;
		background: #182539;
		color: #f8fafc;
		box-shadow: 0 0.4rem 1.2rem #08152730;
		font-size: 0.85rem;
		line-height: 1.5;
		font-weight: 400;
		visibility: hidden;
	}
	h1:is(:hover, :focus-within) [role='tooltip']:not(.dismissed) {
		visibility: visible;
	}
	.tabs {
		display: flex;
		gap: 0.2rem;
		min-width: 0;
		overflow-x: auto;
		scrollbar-width: thin;
	}
	.tabs > * {
		flex: none;
		padding: 0.8rem 0.95rem;
		font-size: 0.9rem;
		border-radius: 0.45rem 0.45rem 0 0;
		font-weight: 500;
		white-space: nowrap;
	}
	.tabs > :hover {
		background: color-mix(in srgb, currentColor 5%, transparent);
	}
	[aria-current='page'],
	[aria-selected='true'] {
		background: color-mix(in srgb, var(--accent) 10%, transparent);
		box-shadow: inset 0 -3px var(--accent);
	}
	:is(button, a):focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -3px;
	}
	p {
		margin: 0.6rem 0.85rem;
		font-size: 0.875rem;
	}
	.stylist-schema__diagram {
		flex: 1;
		min-height: 0;
	}
	.stylist-schema__diagram :global(.schema-header) {
		flex-flow: column nowrap;
		align-items: stretch;
		gap: 0;
		padding: 0;
	}
	.stylist-schema__diagram :global(.schema-header__stats) {
		align-items: center;
		padding: 0.55rem 0.75rem;
		border-bottom: 1px solid var(--rule);
		font-variant-numeric: tabular-nums;
	}
	.stylist-schema__diagram :global(.schema-header__hint) {
		flex: 1 1 25rem;
		margin-inline-start: 0.3rem;
		line-height: 1.45;
		font-style: normal;
	}
	.stylist-schema__diagram :global(.schema-tool) {
		padding: 0.55rem 0.75rem;
	}
	@container (max-width: 38rem) {
		header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0;
		}
		.tabs {
			width: 100%;
		}
		.tabs > * {
			padding: 0.65rem 0.75rem;
		}
		.stylist-schema__diagram :global(.schema-header__hint) {
			margin-inline-start: 0;
		}
	}
</style>

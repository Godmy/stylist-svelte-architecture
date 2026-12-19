import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import Harness from '$stylist/localization/test/render/localized-components/harness.svelte';
import SchemaView from '$stylist/erd/component/organism/schema-view/index.svelte';
import Schema from '$stylist/erd/component/organism/schema/index.svelte';
import * as schemaMerge from '$stylist/erd/function/merge/schema-documents';
import StylistSchema from '$stylist/erd/component/page/stylist-schema/index.svelte';
import GraphNode from '$stylist/graph/component/atom/graph-node/index.svelte';
import GraphLegend from '$stylist/graph/component/molecule/graph-legend/index.svelte';
import ZwickyScene from '$stylist/graph/component/organism/zwicky-scene/index.svelte';
import { InstancedGraphManager } from '$stylist/graph/class/manager/instanced-graph';
import NodeHeader from '$stylist/workspace/component/atom/node-header/index.svelte';
import NodePort from '$stylist/workspace/component/atom/node-port/index.svelte';
import NodeProperty from '$stylist/workspace/component/atom/node-property/index.svelte';
import GraphNodeCard from '$stylist/workspace/component/molecule/graph-node-card/index.svelte';
import Workspace from '$stylist/workspace/component/organism/workspace/index.svelte';
import WorkspacePalette from '$stylist/workspace/component/organism/workspace-palette/index.svelte';
import GraphWorkspace from '$stylist/workspace/component/organism/stylist-graph-workspace/index.svelte';
import seed from '$stylist/localization/data/json/translation-seed/index.json';
import { resolveTranslationPack } from '$stylist/localization/function/resolve/translation-pack';

beforeEach(() => {
	vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
	vi.stubGlobal(
		'ResizeObserver',
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		}
	);
	vi.spyOn(InstancedGraphManager.prototype, 'start').mockImplementation(() => {});
	vi.spyOn(InstancedGraphManager.prototype, 'stop').mockImplementation(() => {});
});
afterEach(() => {
	cleanup();
	localStorage.clear();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe('architecture module localization', () => {
	it.each([
		{
			component: GraphNode,
			childProps: { id: 'author-id', label: 'Author' },
			en: 'Graph node Author',
			ru: 'Узел графа Author',
			kind: 'label'
		},
		{
			component: GraphLegend,
			childProps: { domains: [] },
			en: 'Domains',
			ru: 'Домены',
			kind: 'text'
		},
		{
			component: NodeHeader,
			childProps: { title: 'Author', editable: true },
			en: 'Edit Author',
			ru: 'Изменить Author',
			kind: 'label'
		},
		{
			component: NodePort,
			childProps: { id: 'author-id' },
			en: 'Port author-id',
			ru: 'Порт author-id',
			kind: 'label'
		},
		{
			component: NodeProperty,
			childProps: { type: 'object' },
			en: 'object editor',
			ru: 'Редактор типа object',
			kind: 'text'
		},
		{
			component: GraphNodeCard,
			childProps: { node: { id: 'author-id', name: 'Author' } },
			en: 'Graph node card for Author',
			ru: 'Карточка узла графа Author',
			kind: 'label'
		},
		{
			component: StylistSchema,
			childProps: {},
			en: 'No tables in this database.',
			ru: 'В этой базе данных нет таблиц.',
			kind: 'text'
		}
	])(
		'switches $en while preserving supplied names',
		async ({ component, childProps, en, ru, kind }) => {
			const view = render(Harness, { locale: 'en', component, childProps });
			expect(kind === 'label' ? view.getByLabelText(en) : view.getByText(en)).toBeTruthy();
			await view.rerender({ locale: 'ru', component, childProps });
			expect(kind === 'label' ? view.getByLabelText(ru) : view.getByText(ru)).toBeTruthy();
		}
	);
	it('updates ERD table descriptions without changing the schema', async () => {
		const childProps = {
			document: { tables: [{ id: 'accounts', name: 'accounts', fields: [] }], dependencies: [] },
			draggable: true
		};
		const view = render(Harness, { locale: 'en', component: SchemaView, childProps });
		expect(
			view.getByRole('group', { name: 'Table accounts' }).getAttribute('aria-roledescription')
		).toBe('draggable table');
		await view.rerender({ locale: 'ru', component: SchemaView, childProps });
		expect(
			view.getByRole('group', { name: 'Таблица accounts' }).getAttribute('aria-roledescription')
		).toBe('перетаскиваемая таблица');
	});
	it('localizes built-in workspace tools and palette categories while retaining custom categories', async () => {
		const view = render(Harness, { locale: 'en', component: Workspace });
		expect(view.getByRole('button', { name: 'Select tool' })).toBeTruthy();
		await view.rerender({ locale: 'ru', component: Workspace });
		expect(view.getByRole('button', { name: 'Инструмент выбора' })).toBeTruthy();
		expect(view.getAllByText('Источник').length).toBeGreaterThan(0);
		cleanup();
		const custom = render(Harness, {
			locale: 'ru',
			component: WorkspacePalette,
			childProps: { categories: ['all', 'source', 'Author category'] }
		});
		expect(custom.getByRole('button', { name: 'Источник' })).toBeTruthy();
		expect(custom.getByRole('button', { name: 'Author category' })).toBeTruthy();
	});
	it('updates graph workspace tools, detail plurals and copy titles without translating stored content', async () => {
		const childProps = {
			initialNodes: [
				{
					id: 'author-id',
					title: 'Author',
					category: 'signal',
					x: 0,
					y: 0,
					width: 260,
					height: 160,
					color: '#102a43',
					accent: '#60a5fa',
					summary: 'Author summary',
					details: ['First', 'Second']
				}
			]
		};
		const view = render(Harness, { locale: 'en', component: GraphWorkspace, childProps });
		expect(view.getByText('2 details')).toBeTruthy();
		await view.rerender({ locale: 'ru', component: GraphWorkspace, childProps });
		expect(view.getByText('2 детали')).toBeTruthy();
		expect(view.getAllByRole('button', { name: 'Перемещение' }).length).toBeGreaterThan(0);
		await fireEvent.click(view.getByRole('button', { name: 'Дублировать' }));
		expect(view.getAllByText('Author — копия').length).toBeGreaterThan(0);
		expect(view.getAllByText('Author summary').length).toBeGreaterThan(0);
	});
	it('updates Zwicky filters and preserves explicit host text', async () => {
		const childProps = {
			scheme: { clusters: [], filterGroups: [] },
			text: { filterHelp: 'Author help' }
		};
		const view = render(Harness, { locale: 'en', component: ZwickyScene, childProps });
		await fireEvent.click(view.getByRole('button', { name: 'Show filters' }));
		expect(view.getByLabelText('Search filters')).toBeTruthy();
		await view.rerender({ locale: 'ru', component: ZwickyScene, childProps });
		expect(view.getByLabelText('Поиск фильтров')).toBeTruthy();
		expect(view.getByText('Author help')).toBeTruthy();
	});
	it('translates owned API errors after a locale change without refetching', async () => {
		const fetch = vi.fn(async () => new Response(JSON.stringify({ invalid: true })));
		vi.stubGlobal('fetch', fetch);
		const childProps = { src: '/schema' };
		const view = render(Harness, { locale: 'en', component: StylistSchema, childProps });
		await waitFor(() =>
			expect(view.getByRole('alert').textContent).toContain('No database schema in the answer')
		);
		await view.rerender({ locale: 'ru', component: StylistSchema, childProps });
		expect(view.getByRole('alert').textContent).toContain('В ответе нет схемы базы данных');
		expect(fetch).toHaveBeenCalledTimes(1);
	});
	it('translates migration conflicts and keeps the source SQL intact', async () => {
		const merge = vi.spyOn(schemaMerge, 'mergeSchemaDocuments');
		const source = 'table science_almanacs {\n id BIGINT pk\n}\n';
		const childProps = { value: source };
		const view = render(Harness, { locale: 'en', component: Schema, childProps });
		await fireEvent.change(view.getByRole('combobox', { name: 'Mode' }), {
			target: { value: 'migrate' }
		});
		expect(merge.mock.results.at(-1)?.value.errors).toContain(
			'Migrate conflict: table "science_almanacs" already exists in Live.'
		);
		await view.rerender({ locale: 'ru', component: Schema, childProps });
		expect(merge.mock.results.at(-1)?.value.errors).toContain(
			'Конфликт миграции: таблица «science_almanacs» уже есть в текущей схеме.'
		);
		await fireEvent.change(view.getByRole('combobox', { name: 'Режим' }), {
			target: { value: 'live' }
		});
		expect(view.getByRole('textbox')).toHaveProperty('value', source);
	});
	it('applies a translator edit from portable seed tables', () => {
		const tables = structuredClone(seed.tables);
		const row = tables.translation.find(
			(row) => row.node_id === 'graph/component/molecule/graph-legend#title' && row.locale === 'ru'
		)!;
		expect(row).toBeTruthy();
		row.value = 'Разделы из БД';
		const view = render(Harness, {
			locale: 'ru',
			component: GraphLegend,
			childProps: { domains: [] },
			messages: resolveTranslationPack('ru', tables)
		});
		expect(view.getByText('Разделы из БД')).toBeTruthy();
	});
});

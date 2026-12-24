import { render, cleanup, fireEvent, waitFor } from '@testing-library/svelte';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import StylistSchema from '$stylist/erd/component/page/stylist-schema/index.svelte';

const answers: Record<string, { status: number; body: unknown }> = {
	'/api/database/schema': {
		status: 200,
		body: {
			databases: [
				{ id: 'translation', title: 'Translation · catalog' },
				{ id: 'coordination', title: 'Coordination · agent work' }
			],
			databaseId: 'translation',
			value: 'table locale_live {\n  code TEXT pk required\n}\n'
		}
	},
	'/api/database/schema?database=coordination': {
		status: 200,
		body: {
			databases: [
				{ id: 'translation', title: 'Translation · catalog' },
				{ id: 'coordination', title: 'Coordination · agent work' }
			],
			databaseId: 'coordination',
			value: 'table task_live {\n  id TEXT pk required\n}\n'
		}
	},
	'/api/database/schema?database=missing': { status: 404, body: { error: 'Unknown database' } }
};
const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
	const answer = answers[String(input)] ?? { status: 404, body: {} };
	return new Response(JSON.stringify(answer.body), {
		status: answer.status,
		statusText: answer.status === 200 ? 'OK' : 'Not Found',
		headers: { 'content-type': 'application/json' }
	});
});

beforeEach(() => {
	fetchMock.mockClear();
	vi.stubGlobal('fetch', fetchMock);
	vi.stubGlobal(
		'ResizeObserver',
		class {
			observe() {}
			disconnect() {}
		}
	);
});
afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

test('src loads the live schema and replaces the sample props', async () => {
	const view = render(StylistSchema, {
		src: '/api/database/schema',
		databases: [{ id: 'demo', title: 'Demo' }],
		databaseId: 'demo',
		value: 'table sample_only {\n  id TEXT pk\n}\n'
	});
	await waitFor(() => expect(view.container.textContent).toContain('locale_live'));
	expect(view.container.textContent).not.toContain('sample_only');
	expect(fetchMock).toHaveBeenCalledWith(
		'/api/database/schema',
		expect.objectContaining({ headers: { accept: 'application/json' } })
	);
	expect(
		view.getByRole('tab', { name: 'Translation · catalog' }).getAttribute('aria-selected')
	).toBe('true');
});

test('choosing another database requests src?database=<id> in place', async () => {
	const view = render(StylistSchema, { src: '/api/database/schema' });
	await waitFor(() => expect(view.container.textContent).toContain('locale_live'));
	await fireEvent.click(view.getByRole('tab', { name: 'Coordination · agent work' }));
	await waitFor(() => expect(view.container.textContent).toContain('task_live'));
	expect(fetchMock).toHaveBeenLastCalledWith(
		'/api/database/schema?database=coordination',
		expect.anything()
	);
	expect(
		view.getByRole('tab', { name: 'Coordination · agent work' }).getAttribute('aria-selected')
	).toBe('true');
	expect(view.container.querySelector('a')).toBeNull();
});

test('a failed answer shows an error instead of the diagram', async () => {
	const view = render(StylistSchema, { src: '/api/database/schema?database=missing' });
	const alert = await view.findByRole('alert');
	expect(alert.textContent).toContain('404');
	expect(view.container.textContent).not.toContain('No tables in this database.');
});

test('without src the props are shown as before, with navigation links', () => {
	const view = render(StylistSchema, {
		databases: [{ id: 'translation', title: 'Translation · catalog' }],
		databaseId: 'translation',
		value: 'table sample_only {\n  id TEXT pk\n}\n'
	});
	expect(view.container.textContent).toContain('sample_only');
	expect(fetchMock).not.toHaveBeenCalled();
	expect(view.getByRole('link', { name: 'Translation · catalog' }).getAttribute('href')).toBe(
		'?database=translation'
	);
});

test('ERD shows the help on its heading, then tabs, statistics and tools', async () => {
	const view = render(StylistSchema, { src: '/api/database/schema' });
	const first = await view.findByRole('tab', { name: 'Translation · catalog' });
	expect(view.getAllByRole('heading')).toHaveLength(1);
	expect(view.getByRole('heading').textContent).toContain('ERD');
	expect(view.getAllByText('Translation · catalog')).toHaveLength(1);
	const heading = view.getByRole('button', { name: 'ERD' });
	const hint = view.getByRole('tooltip', { hidden: true });
	expect(heading.getAttribute('aria-describedby')).toBe(hint.id);
	await fireEvent.keyDown(heading, { key: 'Escape' });
	expect(hint.classList.contains('dismissed')).toBe(true);
	const panel = view.getByRole('tabpanel');
	expect(panel.getAttribute('aria-labelledby')).toBe(first.id);
	const stats = panel.querySelector('.schema-header__stats')!;
	const toolbar = panel.querySelector('.schema-tool')!;
	expect(stats.compareDocumentPosition(toolbar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
	await fireEvent.keyDown(first, { key: 'ArrowRight' });
	expect(document.activeElement).toBe(view.getAllByRole('tab')[1]);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

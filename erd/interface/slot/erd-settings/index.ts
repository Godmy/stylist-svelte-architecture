import type { Snippet } from 'svelte';
import type { SchemaLayout } from '$stylist/erd/type/alias/schema-layout';
export interface SlotErdSettings {
	title?: string;
	value?: string;
	zoom?: number;
	showRelations?: boolean;
	highlightRelations?: boolean;
	layout?: SchemaLayout;
	/** Target width / height for automatic domain grouping in the clusters layout. */
	clusterAspectRatio?: number;
	draggable?: boolean;
	textPanelVisible?: boolean;
	persistLayout?: boolean;
	/**
	 * Takes the header (counts, import, export, mode, relations, zoom) to render elsewhere,
	 * such as a cabinet bar; the schema then leaves it out. Called with undefined on destroy.
	 */
	onToolbar?: (toolbar: Snippet | undefined) => void;
}

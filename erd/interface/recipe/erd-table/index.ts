import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SchemaTable } from '$stylist/erd/type/object/schema-table';
export interface RecipeErdTable extends ComputeIntersectAll<
	[
		{
			table: SchemaTable;
			active?: boolean;
			dimmed?: boolean;
			relatedFieldIds?: readonly string[];
		}
	]
> {}

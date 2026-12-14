import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SchemaField } from '$stylist/erd/type/object/schema-field';
export interface RecipeErdTableField extends ComputeIntersectAll<
	[
		{
			field: SchemaField;
			active?: boolean;
			related?: boolean;
		}
	]
> {}

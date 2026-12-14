import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SchemaDependency } from '$stylist/erd/type/object/schema-dependency';
export interface RecipeErdDependency extends ComputeIntersectAll<
	[
		{
			dependency: SchemaDependency;
			x1: number;
			y1: number;
			x2: number;
			y2: number;
			pathData?: string;
			active?: boolean;
			dimmed?: boolean;
			onHover?: (hovered: boolean) => void;
		}
	]
> {}

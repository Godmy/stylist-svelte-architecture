import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Concentric circles shader scene. */
export interface RecipeConcentricCirclesScene extends ComputeIntersectAll<
	[
		{
			/** Number of rings drawn from the center to the corners (default 100). */
			ringCount?: number;
		}
	]
> {}

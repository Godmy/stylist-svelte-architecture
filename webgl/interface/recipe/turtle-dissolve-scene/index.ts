import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Turtle dissolve shader scene. */
export interface RecipeTurtleDissolveScene extends ComputeIntersectAll<
	[
		{
			/** Morph progress from 0 to 1; the dissolve intensity peaks mid-progress (default 0). */
			progress?: number;
		}
	]
> {}

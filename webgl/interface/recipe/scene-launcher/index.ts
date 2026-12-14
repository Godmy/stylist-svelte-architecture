import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Fullscreen launcher of the WebGL shader scenes. */
export interface RecipeSceneLauncher extends ComputeIntersectAll<
	[
		{
			/** Ring count of the concentric circles scene (default 100). */
			ringCount?: number;
		}
	]
> {}

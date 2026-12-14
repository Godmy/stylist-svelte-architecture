import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeGridPattern extends ComputeIntersectAll<
	[
		{
			gridSize?: number;
			zoom?: number;
			visible?: boolean;
			color?: string;
			class?: string;
			[key: string]: unknown;
		}
	]
> {}

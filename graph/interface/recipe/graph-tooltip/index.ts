import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { ZwickyNode } from '$stylist/graph/interface/slot/zwicky-node';

export interface RecipeGraphTooltip extends ComputeIntersectAll<
	[
		{
			node: ZwickyNode | null;
			x: number;
			y: number;
			containerWidth?: number;
			containerHeight?: number;
		}
	]
> {}

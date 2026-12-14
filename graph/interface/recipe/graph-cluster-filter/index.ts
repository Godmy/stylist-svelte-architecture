import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { ZwickyGroup } from '$stylist/graph/interface/slot/zwicky-group';

export interface RecipeGraphClusterFilter extends ComputeIntersectAll<
	[
		{
			activeClusters?: ReadonlySet<string>;
			/** Own clusters instead of the library's assembly layers. */
			clusters?: readonly ZwickyGroup[];
			title?: string;
			onClusterClick?: (cluster: string) => void;
		}
	]
> {}

import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { ZwickyGroup } from '$stylist/graph/interface/slot/zwicky-group';

export interface RecipeGraphLegend extends ComputeIntersectAll<
	[
		{
			activeDomains?: Set<string>;
			/** Own domains instead of the library's; with them the legend lists only these. */
			domains?: readonly ZwickyGroup[];
			title?: string;
			onDomainClick?: (domain: string) => void;
		}
	]
> {}

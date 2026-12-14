import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Point2D } from '$stylist/canvas/interface/slot/point-2d';

export interface RecipeOntologyNodeComponent extends ComputeIntersectAll<
	[
		{
			node: {
				id: string;
				name: string;
				label?: string;
				type: string;
				position: Point2D;
				width: number;
				height: number;
				attributes?: string[];
			};
			showLabel?: boolean;
			class?: string;
		}
	]
> {}

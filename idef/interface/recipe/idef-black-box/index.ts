import type { SlotTheme } from '$stylist/theme/interface/slot/theme';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotIdef } from '$stylist/idef/interface/slot/idef';
export interface RecipeIdefBlackBox extends ComputeIntersectAll<[SlotTheme, SlotIdef]> {
	inputs: {
		id: string;
		label?: string;
		color?: string;
	}[];
	outputs: {
		id: string;
		label?: string;
		color?: string;
	}[];
	boxWidth?: number;
	boxHeight?: number;
}

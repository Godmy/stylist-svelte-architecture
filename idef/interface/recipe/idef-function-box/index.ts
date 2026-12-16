import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotTheme } from '$stylist/theme/interface/slot/theme';
import type { SlotIdef } from '$stylist/idef/interface/slot/idef';
export interface RecipeIdefFunctionBox extends ComputeIntersectAll<[SlotTheme, SlotIdef]> {
	x?: number;
	y?: number;
}

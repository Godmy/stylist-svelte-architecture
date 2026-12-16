import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotStylistSchema } from '$stylist/erd/interface/slot/stylist-schema';

export interface RecipeStylistSchema extends ComputeIntersectAll<[SlotStylistSchema]> {}

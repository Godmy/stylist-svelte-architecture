import { COLORS_SCALES_AMBER } from '$stylist/design-token/const/scale/color-amber';
import { COLORS_SCALES_BLUE } from '$stylist/design-token/const/scale/color-blue';
import { COLORS_SCALES_GREEN } from '$stylist/design-token/const/scale/color-green';
import { COLORS_SCALES_NEUTRAL } from '$stylist/design-token/const/scale/color-neutral';
import { COLORS_SCALES_RED } from '$stylist/design-token/const/scale/color-red';

export class ObjectManagerColorPalette {
	static readonly defaultValue = COLORS_SCALES_NEUTRAL[900];

	static readonly palette = [
		COLORS_SCALES_NEUTRAL[900],
		COLORS_SCALES_NEUTRAL[600],
		COLORS_SCALES_RED[600],
		COLORS_SCALES_AMBER[500],
		COLORS_SCALES_AMBER[200],
		COLORS_SCALES_GREEN[500],
		COLORS_SCALES_BLUE[500],
		COLORS_SCALES_BLUE[600],
		COLORS_SCALES_NEUTRAL[300],
		COLORS_SCALES_NEUTRAL[50]
	] as const;

	static resolveValue(value?: string): string {
		return value || ObjectManagerColorPalette.defaultValue;
	}

	static resolvePalette(): readonly string[] {
		return ObjectManagerColorPalette.palette;
	}
}

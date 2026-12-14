import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** WebGL2 canvas hooks: called once with the context, on every animation frame and on resize. */
export interface RecipeGlCanvas extends ComputeIntersectAll<
	[
		{
			init?: (gl: WebGL2RenderingContext) => void;
			frame?: (gl: WebGL2RenderingContext, timeMs: number) => void;
			resize?: (gl: WebGL2RenderingContext, width: number, height: number) => void;
			/** Called instead of init when the browser has no WebGL2 context. */
			unsupported?: () => void;
		}
	]
> {}

import type { SchemaDependencyRoute } from '$stylist/erd/type/object/schema-dependency-route';
import type { SchemaTablePosition } from '$stylist/erd/type/object/schema-table-position';
import type { SchemaGravityZone } from '$stylist/erd/type/object/schema-gravity-zone';
import { bundleSchemaDependencyRouteSteps } from '$stylist/erd/function/transform/bundle-schema-dependency-route-steps';

/** Relax nearby parallel sections into common trunks in one go: runs the bundling steps to the end. */
export function bundleSchemaDependencyRoutes(
	routes: ReadonlyMap<string, SchemaDependencyRoute>,
	obstacles: readonly SchemaTablePosition[],
	attractionRadius = 112,
	strength = 1,
	zones: readonly SchemaGravityZone[] = []
): Map<string, SchemaDependencyRoute> {
	const steps = bundleSchemaDependencyRouteSteps(
		routes,
		obstacles,
		attractionRadius,
		strength,
		zones
	);
	for (;;) {
		const step = steps.next();
		if (step.done) return step.value;
	}
}

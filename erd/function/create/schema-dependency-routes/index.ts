import type { SchemaDocument } from '$stylist/erd/type/object/schema-document';
import type { SchemaTablePosition } from '$stylist/erd/type/object/schema-table-position';
import type { SchemaDependencyRoute } from '$stylist/erd/type/object/schema-dependency-route';
import type { SchemaGravitySettings } from '$stylist/erd/type/object/schema-gravity-settings';
import { createSchemaDependencyRouteSteps } from '$stylist/erd/function/create/schema-dependency-route-steps';

/** Rectilinear A* routing in one go: runs the route steps to the end. */
export function createSchemaDependencyRoutes(
	document: SchemaDocument,
	positions: readonly SchemaTablePosition[],
	headerHeight: number,
	fieldHeight: number,
	clearance = 18,
	reserved: readonly SchemaTablePosition[] = [],
	gravity?: SchemaGravitySettings
): Map<string, SchemaDependencyRoute> {
	const steps = createSchemaDependencyRouteSteps(
		document,
		positions,
		headerHeight,
		fieldHeight,
		clearance,
		reserved,
		gravity
	);
	for (;;) {
		const step = steps.next();
		if (step.done) return step.value;
	}
}

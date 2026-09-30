/**
 * Flight plan: per homepage section, one or more waypoints in normalised viewport space
 * (x,y ∈ [-1,1], +y up) plus a depth z (world units, + toward camera).
 * Waypoints of consecutive sections are joined by a centripetal Catmull-Rom spline (see ScrollFlightController),
 * so the character travels on smooth curves — never in straight lines.
 *
 * Tweak freely; ids match the section ids in the page.
 */
export type FlightPlan = { id: string; points: [number, number, number][] }[];

export const desktopPlan: FlightPlan = [
  { id: "hero", points: [[0.03, -0.46, 0.6]] },
  { id: "approach", points: [[0.06, 0.28, 0.9], [-0.04, -0.08, 0.5]] }, // diagonal toward centre
  { id: "solutions", points: [[-0.78, 0.5, 0.8], [0.12, 0.66, 1.1], [0.8, 0.42, 0.6]] }, // sweeps around the cards
  { id: "process", points: [[-0.72, 0.04, 0.4], [0.0, 0.1, 0.9], [0.72, 0.02, 0.4]] }, // follows the process line
  { id: "work", points: [[0.78, 0.36, 0.7], [-0.62, 0.12, 1.0]] }, // diagonal across the cards
  { id: "stack", points: [[0.64, 0.32, 0.8], [-0.46, -0.08, 0.5], [0.3, 0.14, 0.9]] }, // through the technology nodes
  { id: "principles", points: [[0.74, 0.1, 0.5]] }, // slows down
  { id: "contact-cta", points: [[0.14, -0.06, 1.0]] }, // arrives beside the CTA
];

/** Narrow screens: keep to the right/left gutters and stay smaller. */
export const mobilePlan: FlightPlan = [
  { id: "hero", points: [[0.5, -0.62, 0.4]] },
  { id: "approach", points: [[0.55, 0.42, 0.4], [-0.5, -0.3, 0.3]] },
  { id: "solutions", points: [[0.55, 0.5, 0.4], [-0.5, 0.2, 0.3]] },
  { id: "process", points: [[0.55, 0.0, 0.3], [-0.5, 0.1, 0.3]] },
  { id: "work", points: [[0.55, 0.3, 0.4]] },
  { id: "stack", points: [[-0.5, 0.2, 0.3], [0.5, 0.0, 0.3]] },
  { id: "principles", points: [[0.55, 0.15, 0.3]] },
  { id: "contact-cta", points: [[0.45, -0.3, 0.4]] },
];

/** Reduced motion: a single fixed hover spot. */
export const reducedAnchor: [number, number, number] = [0.72, -0.55, 0.4];

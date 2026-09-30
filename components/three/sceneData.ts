/**
 * Deterministic layout for the hero technology system.
 * Seeded so the composition is identical on server, client and between reloads.
 */
export type CubeSpec = {
  id: number;
  position: [number, number, number];
  size: number;
  kind: "glass" | "solid";
  inner: boolean;
  /** How strongly this body reacts to cursor parallax (core = 0). */
  depth: number;
  phase: number;
  speed: number;
  rotation: [number, number, number];
};
export type NodeSpec = { id: number; position: [number, number, number]; size: number; depth: number; phase: number; speed: number };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

export function buildSystem(cubeCount: number, nodeCount: number, seed = 20260930) {
  const rnd = mulberry32(seed);
  const cubes: CubeSpec[] = [];
  let guard = 0;
  while (cubes.length < cubeCount && guard++ < 4000) {
    const u = rnd() * 2 - 1;
    const th = rnd() * Math.PI * 2;
    const r = 2.35 + rnd() * 1.35;
    const s = Math.sqrt(1 - u * u);
    const pos: [number, number, number] = [r * s * Math.cos(th) * 1.05, r * u * 0.9, r * s * Math.sin(th) * 0.8];
    const size = 0.3 + rnd() * rnd() * 0.8;
    const ok = cubes.every((c) => dist(c.position, pos) > (c.size + size) * 0.95 + 0.25) && dist(pos, [0, 0, 0]) > 1.9 + size &&
      !(pos[2] > -0.2 && Math.abs(pos[0]) < 1.9 + size && Math.abs(pos[1]) < 1.9 + size); // keep the core's face clear
    if (!ok) continue;
    const n = cubes.length;
    cubes.push({
      id: n,
      position: pos,
      size: n % 5 === 2 ? size * 0.55 : size,
      kind: n % 5 === 2 ? "solid" : "glass",
      inner: size > 0.62 && n % 3 === 0,
      depth: 0.55 + rnd() * 1.1,
      phase: rnd() * Math.PI * 2,
      speed: 0.35 + rnd() * 0.35,
      rotation: [rnd() * 0.9, rnd() * 0.9, rnd() * 0.5],
    });
  }

  const nodes: NodeSpec[] = [];
  guard = 0;
  while (nodes.length < nodeCount && guard++ < 4000) {
    const u = rnd() * 2 - 1;
    const th = rnd() * Math.PI * 2;
    const r = 1.8 + rnd() * 1.9;
    const s = Math.sqrt(1 - u * u);
    const pos: [number, number, number] = [r * s * Math.cos(th) * 1.05, r * u * 0.9, r * s * Math.sin(th) * 0.85];
    if (cubes.some((c) => dist(c.position, pos) < c.size * 0.9 + 0.12) || dist(pos, [0, 0, 0]) < 1.7) continue;
    nodes.push({ id: nodes.length, position: pos, size: 0.04 + rnd() * 0.05, depth: 0.7 + rnd() * 1.3, phase: rnd() * Math.PI * 2, speed: 0.5 + rnd() * 0.6 });
  }

  // Connection graph over [core, ...cubes, ...nodes] (registry indices).
  const anchors = [[0, 0, 0], ...cubes.map((c) => c.position), ...nodes.map((n) => n.position)];
  const pairs = new Set<string>();
  const addPair = (a: number, b: number) => pairs.add(a < b ? `${a}-${b}` : `${b}-${a}`);
  anchors.forEach((p, i) => {
    if (i === 0) return;
    const nearest = anchors
      .map((q, j) => ({ j, d: dist(p, q) }))
      .filter((x) => x.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, i > cubes.length ? 2 : 1);
    nearest.forEach((x) => x.d < 2.4 && addPair(i, x.j));
  });
  // A few spokes back to the core so the network reads as one system.
  cubes.slice(0, 5).forEach((c) => addPair(0, c.id + 1));
  const linePairs = [...pairs].map((k) => k.split("-").map(Number) as [number, number]);

  return { cubes, nodes, linePairs };
}

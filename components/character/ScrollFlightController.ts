import * as THREE from "three";
import { damp } from "./CharacterPhysics";
import type { FlightPlan } from "./FlightPath";

/**
 * SCROLL = POSITION + FLIGHT DIRECTION.
 * Maps the scroll position to a point on the Catmull-Rom flight curve. Waypoints are keyed to the real
 * document offsets of their sections, so the path adapts to the actual page layout.
 */
export class ScrollFlightController {
  private keys: number[] = [];
  private curve: THREE.CatmullRomCurve3 | null = null;
  private single = new THREE.Vector3();
  private lastY = 0;
  /** Smoothed scroll velocity (px/s, + = scrolling down). */
  scrollVelocity = 0;
  private ro: ResizeObserver | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(private plan: FlightPlan) {}

  attach() {
    this.measure();
    const remeasure = () => {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.measure(), 120);
    };
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);
    this.ro = new ResizeObserver(remeasure);
    this.ro.observe(document.body);
    this.lastY = window.scrollY;
    return () => {
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
      this.ro?.disconnect();
      clearTimeout(this.timer);
    };
  }

  measure() {
    const sy = window.scrollY;
    const pts: THREE.Vector3[] = [];
    const keys: number[] = [];
    for (const sec of this.plan) {
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const top = r.top + sy;
      const k = sec.points.length;
      sec.points.forEach((p, j) => {
        pts.push(new THREE.Vector3(p[0], p[1], p[2]));
        keys.push(top + ((j + 0.5) / k) * r.height);
      });
    }
    for (let i = 1; i < keys.length; i++) if (keys[i] <= keys[i - 1]) keys[i] = keys[i - 1] + 1;
    this.keys = keys;
    this.curve = pts.length > 1 ? new THREE.CatmullRomCurve3(pts, false, "centripetal") : null;
    if (pts[0]) this.single.copy(pts[0]);
  }

  /** Writes the target in normalised-viewport space (x, y, worldZ) into `out`. */
  sample(dt: number, out: THREE.Vector3) {
    const sy = window.scrollY;
    const vy = (sy - this.lastY) / Math.max(dt, 1e-3);
    this.lastY = sy;
    this.scrollVelocity += (vy - this.scrollVelocity) * damp(10, dt);

    const n = this.keys.length;
    if (!this.curve || n < 2) return out.copy(this.single);
    const y = sy + window.innerHeight * 0.5;
    let i = 0;
    while (i < n - 2 && y > this.keys[i + 1]) i++;
    const local = Math.min(1, Math.max(0, (y - this.keys[i]) / (this.keys[i + 1] - this.keys[i])));
    const s = Math.min(n - 1, Math.max(0, i + local));
    return this.curve.getPoint(s / (n - 1), out);
  }
}

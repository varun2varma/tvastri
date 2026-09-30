import * as THREE from "three";

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
/** Frame-rate independent exponential smoothing factor. */
export const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

/** Damped harmonic oscillator (semi-implicit Euler). Under-damped springs overshoot → natural swing. */
export class Spring {
  x = 0;
  v = 0;
  step(target: number, stiffness: number, damping: number, dt: number) {
    const a = stiffness * (target - this.x) - damping * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
    return this.x;
  }
}

/** Everything the secondary-motion systems need to know about the flight, all in WORLD space. */
export interface MotionInputs {
  /** Smoothed world velocity (units/s). */
  velocity: THREE.Vector3;
  /** Smoothed world acceleration (units/s²). */
  acceleration: THREE.Vector3;
  speed: number;
  /** World orientation of the frame the chain is attached to (head for hair, torso for cloth). */
  frameQuat: THREE.Quaternion;
  time: number;
  dt: number;
}

export interface ChainConfig {
  /** Spring stiffness per segment (root stiff → tip loose). */
  stiffness: number[];
  /** Damping per segment. Lower than critical so tips swing and settle. */
  damping: number[];
  /** Share of the target bend given to each segment (angles are relative to the parent segment). */
  share: number[];
  /** How strongly each segment responds to wind/inertia (root < mid < tip). */
  sensitivity: number[];
  /** Max relative bend per segment (radians) — prevents extreme deformation. */
  maxAngle: number[];
}

/**
 * A pendulum-like chain: root → mid → tip. Each segment has its own spring on two axes.
 * Because each segment's angle is RELATIVE to its parent, lag accumulates toward the tip,
 * which is what makes the tip trail and swing after the root.
 */
export class PendulumChain {
  readonly ax: Spring[];
  readonly az: Spring[];
  constructor(readonly config: ChainConfig) {
    this.ax = config.stiffness.map(() => new Spring());
    this.az = config.stiffness.map(() => new Spring());
  }
  get length() {
    return this.ax.length;
  }
  /**
   * @param thetaX target hang-direction tilt about local X (forward/back), radians
   * @param thetaZ target hang-direction tilt about local Z (sideways), radians
   */
  update(thetaX: number, thetaZ: number, dt: number) {
    const c = this.config;
    // Sub-step for stability at low frame rates.
    const n = Math.max(1, Math.ceil(dt / (1 / 120)));
    const h = dt / n;
    for (let s = 0; s < n; s++) {
      for (let i = 0; i < this.ax.length; i++) {
        const tx = clamp(thetaX * c.share[i] * c.sensitivity[i], -c.maxAngle[i], c.maxAngle[i]);
        const tz = clamp(thetaZ * c.share[i] * c.sensitivity[i], -c.maxAngle[i], c.maxAngle[i]);
        this.ax[i].step(tx, c.stiffness[i], c.damping[i], h);
        this.az[i].step(tz, c.stiffness[i], c.damping[i], h);
      }
    }
  }
}

/** A rig node chain (root → tip) that physics writes to: rest orientation × spring angles. */
export interface ChainHandle {
  objs: THREE.Object3D[];
  rest: THREE.Quaternion[];
  /** −1…1 lateral position on the head/body; used to fan individual groups apart at speed. */
  spread: number;
  phase: number;
  /** Yaw of this chain's frame relative to the body (rad); forces are rotated into it. */
  yaw?: number;
  /** Unit outward direction (x,z) in the frame; used so downward flight lifts locks away from the head. */
  out?: [number, number];
}

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
export function applyChain(handle: ChainHandle, chain: PendulumChain) {
  const n = Math.min(handle.objs.length, chain.length);
  for (let i = 0; i < n; i++) {
    _e.set(chain.ax[i].x, 0, chain.az[i].x);
    _q.setFromEuler(_e);
    handle.objs[i].quaternion.copy(handle.rest[i]).multiply(_q);
  }
}

export function makeHandle(objs: THREE.Object3D[], spread = 0, phase = 0, yaw = 0, out?: [number, number]): ChainHandle {
  return { objs, rest: objs.map((o) => o.quaternion.clone()), spread, phase, yaw, out };
}

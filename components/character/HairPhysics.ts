import * as THREE from "three";
import { PendulumChain, applyChain, clamp, type ChainHandle, type ChainConfig, type MotionInputs } from "./CharacterPhysics";

/**
 * Hair hierarchy:  Head → HairRoot → HairMid → HairTip
 *
 *  - Root is stiff and mostly follows the head.
 *  - Mid and tip are progressively looser and more wind-sensitive, and (because angles accumulate down the
 *    chain and each spring lags) they trail the head, swing on turns, keep moving on deceleration, then settle.
 *
 * The motion is NEVER a canned loop. It is driven by:
 *    wind      = −velocity  (in head-local space)      → hair trails opposite the flight direction
 *    inertia   = −acceleration                          → hair lags on start, overshoots on stop
 *    gravity   = world-down (in head-local space)      → hair hangs correctly as the body leans
 */
export const HAIR_CHAIN: ChainConfig = {
  stiffness: [70, 44, 26],
  damping: [10.5, 6.6, 4.2],
  share: [0.34, 0.36, 0.34],
  sensitivity: [0.8, 1.0, 1.25],
  maxAngle: [0.55, 0.62, 0.72],
};

export interface HairTuning {
  /** Hair response with no motion (0–1). */
  baseInfluence: number;
  /** Extra influence per unit of speed. */
  speedSensitivity: number;
  /** Cap to avoid extreme deformation. */
  maxInfluence: number;
  windStrength: number;
  inertiaStrength: number;
  gravity: number;
  turbulence: number;
  /** Multiplier for reduced-motion / low-quality (keeps directional movement, softens amplitude). */
  amplitude: number;
}

export const DEFAULT_HAIR_TUNING: HairTuning = {
  baseInfluence: 0.5,
  speedSensitivity: 0.16,
  maxInfluence: 1.5,
  windStrength: 0.3,
  inertiaStrength: 0.024,
  gravity: 1,
  turbulence: 0.1,
  amplitude: 1,
};

const vL = new THREE.Vector3();
const aL = new THREE.Vector3();
const g = new THREE.Vector3();
const F = new THREE.Vector3();
const inv = new THREE.Quaternion();

export class HairPhysics {
  readonly chains: PendulumChain[];
  /** Debug/telemetry: most recent local wind/inertia direction and influence. */
  lastInfluence = 0;

  constructor(private handles: ChainHandle[], public tuning: HairTuning = DEFAULT_HAIR_TUNING, config: ChainConfig = HAIR_CHAIN) {
    this.chains = handles.map(() => new PendulumChain(config));
  }

  update(inp: MotionInputs) {
    const t = this.tuning;
    inv.copy(inp.frameQuat).invert();
    vL.copy(inp.velocity).applyQuaternion(inv);
    aL.copy(inp.acceleration).applyQuaternion(inv);
    g.set(0, -1, 0).applyQuaternion(inv);

    // hairInfluence = base + speed * sensitivity, clamped
    const influence = clamp(t.baseInfluence + inp.speed * t.speedSensitivity, 0, t.maxInfluence) * t.amplitude;
    this.lastInfluence = influence;
    const calm = 1 - clamp(inp.speed / 1.2, 0, 1);

    for (let i = 0; i < this.handles.length; i++) {
      const h = this.handles[i];
      const chain = this.chains[i];

      F.copy(g).multiplyScalar(t.gravity);
      // wind: opposite the direction of motion
      F.addScaledVector(vL, -t.windStrength * influence);
      // inertia: −acceleration
      F.addScaledVector(aL, -t.inertiaStrength * t.amplitude);
      // descending flight: air pushes UP through the hair → locks lift outward from the head
      if (h.out && vL.y < 0) {
        const lift = clamp(-vL.y * 0.1 * influence, 0, 0.55) * t.amplitude;
        F.x += h.out[0] * lift;
        F.z += h.out[1] * lift;
      }
      // fan out: individual locks separate slightly with speed
      F.x += h.spread * inp.speed * 0.045 * t.amplitude;
      // speed-scaled turbulence (air), per-lock phase
      const ph = h.phase;
      const tb = t.turbulence * inp.speed * t.amplitude;
      F.x += Math.sin(inp.time * 3.1 + ph) * tb * 0.55;
      F.z += Math.sin(inp.time * 2.3 + ph * 1.7) * tb * 0.4;
      // idle: tiny air currents / breathing — force, not a canned rotation
      const idle = 0.06 * calm * t.amplitude;
      F.x += Math.sin(inp.time * 0.9 + ph) * idle;
      F.z += Math.sin(inp.time * 0.7 + ph * 1.3) * idle * 0.8;

      if (F.lengthSq() < 1e-6) F.set(0, -1, 0);
      F.normalize();
      const thetaZ = Math.asin(clamp(F.x, -1, 1));
      const thetaX = Math.asin(clamp(-F.z, -1, 1));
      chain.update(thetaX, thetaZ, inp.dt);
      applyChain(h, chain);
    }
  }
}

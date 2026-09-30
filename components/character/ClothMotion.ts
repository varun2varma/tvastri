import * as THREE from "three";
import { PendulumChain, applyChain, clamp, Spring, type ChainHandle, type ChainConfig, type MotionInputs } from "./CharacterPhysics";

/** Jacket hem panels: light two-segment chain, stiffer than hair. */
export const HEM_CHAIN: ChainConfig = {
  stiffness: [95, 60],
  damping: [12, 8],
  share: [0.5, 0.5],
  sensitivity: [0.7, 1.0],
  maxAngle: [0.45, 0.55],
};

/** Backpack: heavy single pendulum — lags on acceleration, settles on deceleration. */
export const PACK_CHAIN: ChainConfig = {
  stiffness: [48],
  damping: [7.5],
  share: [1],
  sensitivity: [0.9],
  maxAngle: [0.42],
};

const vL = new THREE.Vector3();
const aL = new THREE.Vector3();
const g = new THREE.Vector3();
const F = new THREE.Vector3();
const inv = new THREE.Quaternion();

/**
 * Lightweight secondary motion for the jacket, backpack and arms.
 * No full cloth sim: same inertia + wind model as hair, tuned stiffer.
 */
export class ClothMotion {
  private hem: PendulumChain[];
  private pack: PendulumChain | null;
  private armL = new Spring();
  private armR = new Spring();
  amplitude = 1;

  constructor(
    private hemHandles: ChainHandle[],
    private packHandle: ChainHandle | null,
    private arms: { left: THREE.Object3D | null; right: THREE.Object3D | null; restL?: number; restR?: number },
  ) {
    this.hem = hemHandles.map(() => new PendulumChain(HEM_CHAIN));
    this.pack = packHandle ? new PendulumChain(PACK_CHAIN) : null;
  }

  update(inp: MotionInputs) {
    const a = this.amplitude;
    inv.copy(inp.frameQuat).invert();
    vL.copy(inp.velocity).applyQuaternion(inv);
    aL.copy(inp.acceleration).applyQuaternion(inv);
    g.set(0, -1, 0).applyQuaternion(inv);

    // Jacket trails opposite motion; lower edge lifts a little with speed.
    this.hemHandles.forEach((h, i) => {
      F.copy(g).addScaledVector(vL, -0.16 * a).addScaledVector(aL, -0.012 * a);
      F.y += clamp(inp.speed * 0.04, 0, 0.3) * a;
      F.x += h.spread * inp.speed * 0.03 * a;
      F.normalize();
      // rotate the body-frame force into this panel's own (yawed) frame
      const yw = h.yaw ?? 0;
      const fx = F.x * Math.cos(yw) - F.z * Math.sin(yw);
      const fz = F.x * Math.sin(yw) + F.z * Math.cos(yw);
      this.hem[i].update(Math.asin(clamp(-fz, -1, 1)), Math.asin(clamp(fx, -1, 1)), inp.dt);
      applyChain(h, this.hem[i]);
    });

    if (this.pack && this.packHandle) {
      F.copy(g).addScaledVector(vL, -0.12 * a).addScaledVector(aL, -0.02 * a).normalize();
      this.pack.update(Math.asin(clamp(-F.z, -1, 1)), Math.asin(clamp(F.x, -1, 1)), inp.dt);
      applyChain(this.packHandle, this.pack);
    }

    // Arms swing a touch with lateral acceleration (laptop stays rigid on its hand).
    const swing = clamp(-aL.x * 0.012 * a, -0.18, 0.18);
    if (this.arms.right) this.arms.right.rotation.z = (this.arms.restR ?? 0) + this.armR.step(swing, 60, 9, inp.dt);
    if (this.arms.left) this.arms.left.rotation.z = (this.arms.restL ?? 0) + this.armL.step(swing * 0.5, 70, 10, inp.dt);
  }
}

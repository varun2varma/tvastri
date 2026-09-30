import * as THREE from "three";
import { clamp, damp } from "./CharacterPhysics";

export interface FlightTuning {
  stiffness: number;
  damping: number;
  cursorOffsetX: number;
  cursorOffsetY: number;
  scrollKick: number;
  bodyRate: number;
  headRate: number;
  idleBob: number;
}

export const DEFAULT_FLIGHT_TUNING: FlightTuning = {
  stiffness: 9,
  damping: 5.4,
  cursorOffsetX: 1.7,
  cursorOffsetY: 0.55,
  scrollKick: 0.0011,
  bodyRate: 8,
  headRate: 6.5,
  idleBob: 0.07,
};

/**
 * Flight dynamics:  targetPosition → force → acceleration → velocity → position.
 * The character never snaps to the scroll target; it accelerates toward it and decelerates into it,
 * which produces the velocity and acceleration that drive the hair and cloth.
 *
 * Orientation hierarchy (each layer lags the one above):
 *   flight path → body (slerp) → head (slerp toward body, slower) → hair root → mid → tip (springs)
 */
export class CharacterFlightController {
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  private readonly prevVel = new THREE.Vector3();
  /** Smoothed velocity/acceleration — what the secondary physics consumes (no jitter). */
  readonly velocity = new THREE.Vector3();
  readonly acceleration = new THREE.Vector3();
  speed = 0;
  readonly direction = new THREE.Vector3();

  readonly bodyQ = new THREE.Quaternion();
  readonly headQ = new THREE.Quaternion();
  private readonly targetQ = new THREE.Quaternion();
  private readonly euler = new THREE.Euler(0, 0, 0, "YXZ");
  private ready = false;

  constructor(public tuning: FlightTuning = DEFAULT_FLIGHT_TUNING) {}

  /** Snap to a position with no motion (reduced motion / first frame). */
  place(p: THREE.Vector3, yaw = 0.35) {
    this.pos.copy(p);
    this.vel.set(0, 0, 0);
    this.velocity.set(0, 0, 0);
    this.acceleration.set(0, 0, 0);
    this.speed = 0;
    this.targetQ.setFromEuler(this.euler.set(0, yaw, 0));
    this.bodyQ.copy(this.targetQ);
    this.headQ.copy(this.targetQ);
    this.ready = true;
  }

  update(dt: number, target: THREE.Vector3, cursor: { x: number; y: number }, scrollVelocity: number, time: number) {
    const T = this.tuning;
    if (!this.ready) this.place(target);

    // Target = scroll path + cursor attitude offset + scroll "kick" (fast scrolling pushes the character ahead).
    const tx = target.x + cursor.x * T.cursorOffsetX;
    const ty = target.y + cursor.y * T.cursorOffsetY - clamp(scrollVelocity * T.scrollKick, -1, 1) + Math.sin(time * 1.1) * T.idleBob;
    const tz = target.z;

    this.prevVel.copy(this.vel);
    const n = Math.max(1, Math.ceil(dt / (1 / 120)));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const ax = T.stiffness * (tx - this.pos.x) - T.damping * this.vel.x;
      const ay = T.stiffness * (ty - this.pos.y) - T.damping * this.vel.y;
      const az = T.stiffness * (tz - this.pos.z) - T.damping * this.vel.z;
      this.vel.x += ax * h;
      this.vel.y += ay * h;
      this.vel.z += az * h;
      this.pos.x += this.vel.x * h;
      this.pos.y += this.vel.y * h;
      this.pos.z += this.vel.z * h;
    }

    // Smoothed velocity & acceleration.
    const accRaw = new THREE.Vector3().subVectors(this.vel, this.prevVel).divideScalar(Math.max(dt, 1e-4));
    this.acceleration.lerp(accRaw, damp(9, dt));
    this.velocity.lerp(this.vel, damp(14, dt));
    this.speed = this.velocity.length();
    if (this.speed > 1e-3) this.direction.copy(this.velocity).divideScalar(this.speed);

    // Attitude: face direction of travel, lean into it. Cursor adds a small lean.
    const v = this.velocity;
    const yaw = 0.35 + clamp(v.x * 0.28, -0.95, 0.95);
    const roll = -clamp(v.x * 0.05, -0.32, 0.32) - cursor.x * 0.16;
    const pitch = -clamp(v.y * 0.05, -0.28, 0.28) - cursor.y * 0.08; // up → lean back, down → lean forward
    this.targetQ.setFromEuler(this.euler.set(pitch, yaw, roll));
    this.bodyQ.slerp(this.targetQ, damp(T.bodyRate, dt));
    this.headQ.slerp(this.bodyQ, damp(T.headRate, dt)); // head turns a beat later
  }
}

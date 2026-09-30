import { damp } from "./CharacterPhysics";

/**
 * CURSOR = ATTITUDE + SMALL DIRECTION CHANGES.
 * Smoothed pointer in [-1, 1] (x right, y up). Never used raw.
 */
export class CursorFlightController {
  x = 0;
  y = 0;
  private tx = 0;
  private ty = 0;
  enabled = true;
  /** Raw pointer x in [-1,1] (for facing) and whether the pointer is currently over the page. */
  rawX = 0;
  active = false;

  attach() {
    const move = (e: PointerEvent) => {
      if (!this.enabled) return;
      this.tx = (e.clientX / window.innerWidth) * 2 - 1;
      this.rawX = this.tx;
      this.active = true;
      this.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const leave = () => {
      this.active = false;
      this.tx = 0;
      this.ty = 0;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }

  update(dt: number) {
    const k = damp(3.5, dt);
    this.x += ((this.enabled ? this.tx : 0) - this.x) * k;
    this.y += ((this.enabled ? this.ty : 0) - this.y) * k;
  }
}

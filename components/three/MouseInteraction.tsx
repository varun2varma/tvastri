"use client";

import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";

export type PointerState = {
  /** Raw normalised pointer in [-1, 1] (x right, y up). Never applied directly. */
  target: { x: number; y: number };
  /** Spring-smoothed pointer used by the scene. */
  smooth: { x: number; y: number };
};

const PointerContext = createContext<RefObject<PointerState> | null>(null);

/**
 * Tracks the cursor across the window and exposes a raw `target` + interpolated `smooth` value.
 * Consumers lerp toward these (targetRotation → currentRotation) instead of reading raw coords.
 */
export function PointerProvider({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const state = useRef<PointerState>({ target: { x: 0, y: 0 }, smooth: { x: 0, y: 0 } });

  useEffect(() => {
    if (!enabled) {
      state.current.target.x = 0;
      state.current.target.y = 0;
      return;
    }
    const move = (e: PointerEvent) => {
      state.current.target.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.current.target.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const leave = () => {
      state.current.target.x = 0;
      state.current.target.y = 0;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  return <PointerContext.Provider value={state}>{children}</PointerContext.Provider>;
}

export function usePointerRef() {
  const ctx = useContext(PointerContext);
  if (!ctx) throw new Error("usePointerRef must be used inside <PointerProvider>");
  return ctx;
}

/** Frame-rate independent smoothing factor. */
export const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

export function useStablePointer() {
  const ref = usePointerRef();
  return useMemo(() => ref, [ref]);
}

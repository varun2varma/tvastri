"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** Tracks whether an element is within (or near) the viewport — used to pause WebGL/canvas loops. */
export function useIsVisible<T extends Element>(rootMargin = "100px") {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, visible] as const;
}

/** Tracks tab visibility so animation loops stop in background tabs. */
export function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const on = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  return visible;
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

let webglCache: boolean | undefined;
const noopSubscribe = () => () => {};

/** `null` during SSR/hydration, then true/false once WebGL support is known (probed once). */
export function useWebGL(): boolean | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => (webglCache ??= hasWebGL()),
    () => null,
  );
}

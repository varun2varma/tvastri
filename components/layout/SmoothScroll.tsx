"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

/** Global smooth scrolling (Lenis). Disabled for reduced-motion users and coarse pointers keep native momentum. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, anchors: { offset: -72 } });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const lock = (e: Event) => {
      if ((e as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("tvastri:scroll-lock", lock);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("tvastri:scroll-lock", lock);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // Start each route at the top.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function setScrollLock(locked: boolean) {
  window.dispatchEvent(new CustomEvent("tvastri:scroll-lock", { detail: locked }));
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

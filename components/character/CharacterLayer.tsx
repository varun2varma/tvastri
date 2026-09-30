"use client";

import dynamic from "next/dynamic";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";
import { useWebGL, usePageVisible } from "@/hooks/useIsVisible";
import { useGLBAvailable } from "./CharacterModel";

const TVASTRICharacter = dynamic(() => import("./TVASTRICharacter"), { ssr: false });

/**
 * Fixed, click-through overlay that lets the TVASTRI character fly over the whole homepage.
 * Lazy-loaded, paused in background tabs, hidden when WebGL is unavailable.
 */
export function CharacterLayer() {
  const mobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGL();
  const visible = usePageVisible();
  const glb = useGLBAvailable();
  if (!webgl || glb === null) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
      <TVASTRICharacter mode={reduced ? "reduced" : "full"} mobile={mobile} active={visible} glb={glb} />
    </div>
  );
}

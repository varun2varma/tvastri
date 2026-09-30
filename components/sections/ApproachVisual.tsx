"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { approach } from "@/data/site";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";
import { useWebGL, useIsVisible, usePageVisible } from "@/hooks/useIsVisible";

const ApproachScene = dynamic(() => import("@/components/three/ApproachScene"), { ssr: false });

export function ApproachVisual() {
  const mobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const pageVisible = usePageVisible();
  const [wrapRef, inView] = useIsVisible<HTMLDivElement>("150px");
  const trackRef = useRef<HTMLDivElement>(null);
  const webgl = useWebGL();
  const [stageState, setStage] = useState(0);
  const stage = reduced ? 2 : stageState;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 85%", "end 35%"] });
  const staticP = useMotionValue(1);
  const progress = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v)));
  const driver = reduced ? staticP : progress;

  useMotionValueEvent(driver, "change", (v) => setStage(v < 0.34 ? 0 : v < 0.72 ? 1 : 2));

  return (
    <div ref={trackRef} className="relative">
      <div
        ref={wrapRef}
        role="img"
        aria-label="Illustration: scattered cubes representing complex challenges reorganise into an aligned, structured lattice representing a clear solution."
        className="relative h-[340px] w-full sm:h-[420px] lg:h-[460px]"
      >
        {webgl && <ApproachScene progress={driver} active={inView && pageVisible} animate={!reduced} mobile={mobile} />}
        <span className="pointer-events-none absolute left-[6%] top-2 rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-navy shadow-sm backdrop-blur">
          {approach.leftLabel}
        </span>
        <span className="pointer-events-none absolute right-[4%] top-2 rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-navy shadow-sm backdrop-blur">
          {approach.rightLabel}
        </span>
      </div>

      <ol className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.12em] sm:gap-x-5 sm:text-[10px] sm:tracking-[0.2em]" aria-label="Transformation stages">
        {approach.stages.map((s, i) => (
          <li key={s} className="flex items-center gap-2 sm:gap-5" aria-current={stage === i ? "step" : undefined}>
            <span className={`transition-colors duration-500 ${stage === i ? "text-brand" : "text-navy/35"}`}>{s}</span>
            {i < approach.stages.length - 1 && (
              <motion.span aria-hidden className="h-px w-3 bg-navy/20 sm:w-10" animate={{ backgroundColor: stage > i ? "#0068fd" : "rgba(3,28,50,0.2)" }} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

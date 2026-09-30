"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { hero } from "@/data/site";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMedia";
import { useWebGL, useIsVisible, usePageVisible } from "@/hooks/useIsVisible";
import { LabelIcon } from "@/components/visuals/LabelIcon";

const Hero3DScene = dynamic(() => import("@/components/three/Hero3DScene"), { ssr: false });

const POSITIONS: Record<string, string> = {
  "top-left": "left-[6%] top-[9%] sm:left-[8%]",
  "top-right": "right-[1%] top-[14%] sm:right-[2%]",
  "mid-right": "right-[-1%] top-[47%] hidden sm:block",
  "bottom-left": "left-[12%] bottom-[16%]",
  "bottom-right": "right-[7%] bottom-[7%]",
};
const DEPTH: Record<string, number> = { ai: 22, cloud: 30, data: 38, software: 26, automation: 34 };

function FloatingLabel({ item, mx, my, index }: { item: (typeof hero.labels)[number]; mx: MotionValue<number>; my: MotionValue<number>; index: number }) {
  const d = DEPTH[item.key] ?? 24;
  const x = useTransform(mx, (v) => v * d);
  const y = useTransform(my, (v) => v * d * 0.7);
  return (
    <motion.div style={{ x, y }} className={`absolute z-10 ${POSITIONS[item.position]}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 + index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="animate-float" style={{ animationDelay: `${index * -1.3}s`, animationDuration: `${6 + index * 0.7}s` }}>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/70 px-3 py-2 shadow-[0_10px_30px_-14px_rgb(3_28_50/0.3)] backdrop-blur-md">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand/10 text-brand">
              <LabelIcon name={item.key} />
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-navy">{item.title}</span>
              <span className="hidden text-[9px] text-navy/60 sm:block">{item.caption}</span>
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Static composition shown when WebGL is unavailable. Uses the unmodified symbol artwork. */
function StaticFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="grid h-[42%] w-[42%] place-items-center rounded-[18%] bg-navy shadow-card">
        <div className="grid h-[62%] w-[72%] place-items-center rounded-xl bg-white">
          <Image src="/brand/tvastri-symbol.png" alt="" width={1352} height={928} className="h-auto w-[70%]" />
        </div>
      </div>
    </div>
  );
}

export function HeroVisual() {
  const mobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const pageVisible = usePageVisible();
  const [boxRef, inView] = useIsVisible<HTMLDivElement>("120px");
  const webgl = useWebGL();

  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduced || mobile) return;
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, mobile, mx, my]);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label="Interactive 3D illustration of a connected technology system spanning AI, cloud, data, software and automation, centred on the TVASTRI symbol."
      className="relative mx-auto aspect-square w-full max-w-[640px] lg:aspect-auto lg:h-[min(76vh,700px)] lg:max-w-none"
    >
      {webgl === false ? (
        <StaticFallback />
      ) : (
        webgl && (
          <motion.div className="absolute inset-0 [mask-image:radial-gradient(closest-side,#000_88%,transparent)]" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            <Hero3DScene active={inView && pageVisible} animate={!reduced} mobile={mobile} />
          </motion.div>
        )
      )}
      <div aria-hidden>
        {hero.labels.map((l, i) => (
          <FloatingLabel key={l.key} item={l} mx={mx} my={my} index={i} />
        ))}
      </div>
    </div>
  );
}

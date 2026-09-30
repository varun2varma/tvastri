"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { process } from "@/data/site";
import { ProcessIcon } from "@/components/visuals/ProcessIcon";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/useMedia";

/** Scroll-linked engineering timeline: progress line advances, the active step turns TVASTRI Blue. */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const p = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const [active, setActive] = useState(0);
  const steps = process.steps;

  useMotionValueEvent(p, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  const current = reduced ? steps.length - 1 : active;

  const tone = (i: number) => (i === current ? "text-brand" : i < current ? "text-white/80" : "text-white/35");

  return (
    <section ref={ref} id="process" aria-labelledby="process-heading" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div className="container-x">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{process.eyebrow}</p>
            <h2 id="process-heading" className="mt-3 text-[clamp(1.75rem,3.6vw,2.4rem)] font-semibold tracking-tight">
              {process.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 lg:ml-auto">{process.copy}</p>
        </Reveal>

        {/* Desktop: horizontal */}
        <div className="relative mt-14 hidden md:block">
          <div className="absolute inset-x-0 top-[5px] h-px bg-white/15" aria-hidden />
          <motion.div
            aria-hidden
            className="absolute left-0 top-[5px] h-px w-full origin-left bg-brand"
            style={{ scaleX: reduced ? 1 : p }}
          />
          <ol className="grid grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <li key={s.number} aria-current={i === current ? "step" : undefined} className="relative">
                <span
                  aria-hidden
                  className={`relative z-10 block h-[11px] w-[11px] rounded-full border-2 transition-all duration-500 ${
                    i === current ? "scale-125 border-brand bg-brand shadow-[0_0_0_6px_rgb(0_104_253/0.2)]" : i < current ? "border-brand bg-brand" : "border-white/30 bg-navy"
                  }`}
                />
                <div className={`mt-7 transition-colors duration-500 ${tone(i)}`}>
                  <ProcessIcon name={s.icon} className="h-7 w-7" />
                </div>
                <p className={`mt-4 text-[11px] font-semibold tracking-[0.12em] transition-colors duration-500 ${i === current ? "text-brand" : "text-white/40"}`}>{s.number}</p>
                <h3 className={`mt-1 text-sm font-bold uppercase tracking-wide transition-colors duration-500 ${i === current ? "text-white" : "text-white/70"}`}>{s.title}</h3>
                <p className={`mt-2 max-w-[13rem] text-xs leading-relaxed transition-colors duration-500 ${i === current ? "text-white/75" : "text-white/45"}`}>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile: vertical */}
        <div className="relative mt-10 md:hidden">
          <div className="absolute bottom-2 left-[5px] top-2 w-px bg-white/15" aria-hidden />
          <motion.div aria-hidden className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-brand" style={{ scaleY: reduced ? 1 : p }} />
          <ol className="space-y-8">
            {steps.map((s, i) => (
              <li key={s.number} aria-current={i === current ? "step" : undefined} className="relative pl-10">
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 block h-[11px] w-[11px] rounded-full border-2 transition-all duration-500 ${
                    i === current ? "scale-125 border-brand bg-brand shadow-[0_0_0_6px_rgb(0_104_253/0.2)]" : i < current ? "border-brand bg-brand" : "border-white/30 bg-navy"
                  }`}
                />
                <div className="flex items-start gap-4">
                  <div className={`mt-0.5 transition-colors duration-500 ${tone(i)}`}>
                    <ProcessIcon name={s.icon} className="h-7 w-7" />
                  </div>
                  <div>
                    <p className={`text-[11px] font-semibold tracking-[0.12em] ${i === current ? "text-brand" : "text-white/40"}`}>{s.number}</p>
                    <h3 className={`text-sm font-bold uppercase tracking-wide ${i === current ? "text-white" : "text-white/70"}`}>{s.title}</h3>
                    <p className={`mt-1 text-xs leading-relaxed ${i === current ? "text-white/75" : "text-white/45"}`}>{s.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMedia";

/**
 * Abstract architectural landscape with a bright blue geometric portal.
 * Pure SVG (Navy + Blue + white light), gentle scroll parallax between layers.
 */
export function PortalScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-14, 14]);
  const mid = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-26, 26]);
  const portal = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [10, -10]);

  return (
    <div ref={ref} aria-hidden className={className}>
      <svg viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice" className="h-full w-full" focusable="false">
        <defs>
          <linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#031c32" />
            <stop offset="0.7" stopColor="#0a2f4f" />
            <stop offset="1" stopColor="#12406a" />
          </linearGradient>
          <linearGradient id="ps-portal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9cc3ff" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#4d94ff" />
          </linearGradient>
          <linearGradient id="ps-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0068fd" stopOpacity="0.65" />
            <stop offset="1" stopColor="#0068fd" stopOpacity="0" />
          </linearGradient>
          <filter id="ps-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="ps-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <rect width="900" height="460" fill="url(#ps-sky)" />

        <motion.g style={{ y: far }}>
          <path d="M0 300 90 232l70 46 90-84 80 72 70-40 84 78 96-96 88 82 82-60 90 70 80-44V340H0Z" fill="#0b3152" />
          <path d="M0 330 70 286l80 34 100-70 90 64 90-50 90 62 100-80 90 70 110-40 80 30V380H0Z" fill="#082742" />
        </motion.g>
        <motion.g style={{ y: mid }}>
          <path d="M0 372 110 320l70 32 100-62 84 58 76-34 96 50 88-70 92 60 84-30 100 40V420H0Z" fill="#051f36" />
        </motion.g>

        {/* portal */}
        <motion.g style={{ y: portal }}>
          <g className="animate-portal">
            <rect x="430" y="70" width="170" height="270" fill="#0068fd" opacity="0.95" filter="url(#ps-blur)" />
            <path d="M330 340h370l60 120H270Z" fill="url(#ps-floor)" />
          </g>
          <rect x="424" y="64" width="182" height="286" fill="#031c32" />
          <rect x="437" y="77" width="156" height="273" fill="url(#ps-portal)" />
          <rect x="424" y="64" width="13" height="286" fill="#0068fd" />
          <rect x="593" y="64" width="13" height="286" fill="#0068fd" />
          <rect x="424" y="64" width="182" height="13" fill="#0068fd" />
          <rect x="424" y="64" width="182" height="286" fill="none" stroke="#9cc3ff" strokeWidth="1" opacity="0.7" />
          <rect x="437" y="77" width="156" height="273" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" filter="url(#ps-blur-sm)" />
          {/* light rays on the ground */}
          <g stroke="#5b9dff" strokeWidth="1" opacity="0.5">
            <path d="M470 350 380 460M500 350V460M530 350l24 110M560 350l70 110" />
          </g>
          {/* standing figure (silhouette) */}
          <g fill="#031c32">
            <circle cx="515" cy="262" r="7.5" />
            <path d="M509 272h12l6 14 2 34-6 3-3 30h-6l-1-26-1 26h-6l-3-30-6-3 2-34Z" transform="translate(0 0)" />
          </g>
        </motion.g>

        {/* foreground ground plane */}
        <path d="M0 410 140 388l120 12 130-14 130 16 140-16 120 14 120-12 100 8v74H0Z" fill="#031c32" />
      </svg>
    </div>
  );
}

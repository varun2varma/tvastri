"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "./icons";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useMedia";

type Variant = "primary" | "outline" | "dark";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-[#0058d6] shadow-[0_8px_20px_-8px_rgb(0_104_253/0.55)]",
  outline: "border border-brand/60 text-brand hover:bg-brand/5",
  dark: "bg-navy text-white hover:bg-[#0a2f4f]",
};
const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-[13px]",
  lg: "h-12 px-6 text-sm",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
  onClick?: () => void;
};

/** Pill button with an optional magnetic pull toward the cursor (desktop, fine pointer only). */
export function Button({ href, children, variant = "primary", size = "lg", arrow, magnetic = true, className, onClick }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const active = magnetic && fine && !reduced;

  const onMove = (e: React.PointerEvent) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block"
    >
      <Link
        href={href}
        onClick={onClick}
        className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-300 ${sizes[size]} ${styles[variant]} ${className ?? ""}`}
      >
        {children}
        {arrow && <ArrowRight width={16} height={16} className="transition-transform duration-300 ease-precise group-hover:translate-x-1" />}
      </Link>
    </motion.span>
  );
}

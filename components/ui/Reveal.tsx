"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { fadeUp, stagger } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & { distance?: number; delay?: number };

/** Fade + rise on enter. Respects reduced motion via MotionConfig in <Providers>. */
export function Reveal({ distance = 30, delay = 0, children, ...rest }: RevealProps) {
  const v = fadeUp(distance);
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: v.hidden, visible: { ...(v.visible as object), transition: { ...(v.visible as { transition: object }).transition, delay } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers <RevealItem> children. */
export function Stagger({ gap = 0.08, delay = 0, children, ...rest }: HTMLMotionProps<"div"> & { gap?: number; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={stagger(gap, delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ distance = 30, children, ...rest }: HTMLMotionProps<"div"> & { distance?: number }) {
  return (
    <motion.div variants={fadeUp(distance)} {...rest}>
      {children}
    </motion.div>
  );
}

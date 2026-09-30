"use client";

import { useEffect, useRef } from "react";
import { useIsVisible, usePageVisible } from "@/hooks/useIsVisible";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMedia";

/**
 * Slow blue particle wave. Canvas 2D, drawn only while on screen and the tab is visible.
 * Reduced motion → a single static frame.
 */
export function WaveField({ className = "" }: { className?: string }) {
  const [wrapRef, inView] = useIsVisible<HTMLDivElement>("80px");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageVisible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const run = inView && pageVisible;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(wrap);

    const cols = mobile ? 46 : 110;
    const rows = mobile ? 7 : 12;

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1); // 0 back → 1 front
        const baseY = h * (0.34 + depth * 0.56);
        const amp = 8 + depth * 24;
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1)) * w;
          const phase = c * 0.09 + r * 0.55 + t * 0.00042;
          const y = baseY + Math.sin(phase) * amp + Math.sin(phase * 0.5 + r) * amp * 0.5;
          const size = 0.8 + depth * 1.7;
          ctx!.globalAlpha = 0.22 + depth * 0.7;
          ctx!.fillStyle = "#0068fd";
          ctx!.beginPath();
          ctx!.arc(x, y, size, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      ctx!.globalAlpha = 1;
    }

    let raf = 0;
    if (reduced || !run) {
      draw(2000);
    } else {
      const loop = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [run, reduced, mobile, wrapRef]);

  return (
    <div ref={wrapRef} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

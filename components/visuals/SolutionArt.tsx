import { useId } from "react";
import type { SolutionIcon } from "@/data/site";

/**
 * Minimal isometric icons in Navy / Blue / White + tints. Decorative (aria-hidden).
 * Each icon is intentionally flat-lit and restrained: no glow, no extra hues.
 */
export function SolutionArt({ name, className = "" }: { name: SolutionIcon; className?: string }) {
  const id = useId().replace(/:/g, "");
  const blue = `${id}b`;
  const light = `${id}l`;
  const navy = `${id}n`;
  return (
    <svg viewBox="0 0 96 80" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={blue} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b9dff" />
          <stop offset="1" stopColor="#0068fd" />
        </linearGradient>
        <linearGradient id={light} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf2ff" />
          <stop offset="1" stopColor="#b9d3ff" />
        </linearGradient>
        <linearGradient id={navy} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d3558" />
          <stop offset="1" stopColor="#031c32" />
        </linearGradient>
      </defs>

      {name === "cloud" && (
        <g>
          <ellipse cx="48" cy="70" rx="26" ry="4" fill="#031c32" opacity="0.08" />
          <path d="M28 58a13 13 0 0 1-1-25.9A19 19 0 0 1 63 28a15 15 0 0 1 4 30H28Z" fill={`url(#${light})`} />
          <path d="M40 58a15 15 0 0 1 2-29 19 19 0 0 1 21-1 15 15 0 0 1 4 30H40Z" fill={`url(#${blue})`} opacity="0.95" />
          <path d="M44 46h18M44 52h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
        </g>
      )}

      {name === "code" && (
        <g>
          <ellipse cx="48" cy="71" rx="26" ry="3.5" fill="#031c32" opacity="0.08" />
          <path d="M24 26 62 14l14 8v36L38 70 24 62Z" fill={`url(#${navy})`} />
          <path d="M24 26 38 34v36L24 62Z" fill="#031c32" />
          <path d="M38 34 76 22v36L38 70Z" fill="#0a2f4f" />
          <path d="m50 44-6 6 6 6M64 44l6 6-6 6M60 41l-4 18" stroke="#5b9dff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(-2 -6) skewY(-10)" />
          <path d="M24 26 62 14l14 8-38 12Z" fill="#1c4a75" />
        </g>
      )}

      {name === "ai" && (
        <g>
          <ellipse cx="48" cy="71" rx="28" ry="3.5" fill="#031c32" opacity="0.08" />
          <path d="M48 26 78 40 48 54 18 40Z" fill="#cfe0ff" />
          <path d="M18 40 48 54v10L18 50Z" fill="#8fb8ff" />
          <path d="M48 54 78 40v10L48 64Z" fill="#5b9dff" />
          <path d="M48 16 74 28 48 40 22 28Z" fill={`url(#${navy})`} />
          <path d="M22 28 48 40v8L22 36Z" fill="#031c32" />
          <path d="M48 40 74 28v8L48 48Z" fill="#0a2f4f" />
          <text x="48" y="32.5" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="11" fill="#5b9dff" transform="skewY(0)">
            AI
          </text>
          <path d="M14 34h6M76 34h6M14 46h6M76 46h6" stroke="#0068fd" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {name === "data" && (
        <g>
          <ellipse cx="48" cy="71" rx="30" ry="3.5" fill="#031c32" opacity="0.08" />
          <path d="M18 70V52l10-4 10 4v18l-10 4Z" fill="#b9d3ff" />
          <path d="M28 74V48l10 4v18Z" fill="#8fb8ff" />
          <path d="M40 70V36l10-4 10 4v34l-10 4Z" fill="#5b9dff" />
          <path d="M50 74V32l10 4v34Z" fill="#0068fd" />
          <path d="M62 70V20l10-4 10 4v50l-10 4Z" fill="#0d3558" />
          <path d="M72 74V16l10 4v50Z" fill="#031c32" />
          <path d="M62 20l10-4 10 4-10 4Z" fill="#1c4a75" />
          <path d="M40 36l10-4 10 4-10 4Z" fill="#9cc3ff" />
        </g>
      )}

      {name === "consulting" && (
        <g>
          <ellipse cx="48" cy="72" rx="26" ry="3.5" fill="#031c32" opacity="0.08" />
          <path d="M22 50 48 40l26 10-26 10Z" fill="#cfe0ff" opacity="0.9" />
          <path d="M22 38 48 28l26 10-26 10Z" fill="#8fb8ff" opacity="0.85" />
          <path d="M22 26 48 16l26 10-26 10Z" fill={`url(#${navy})`} />
          <path d="M22 26v12M74 26v12M48 36v12" stroke="#0068fd" strokeWidth="1.4" opacity="0.6" />
          <path d="M22 26 48 16l26 10-26 10Z" fill="none" stroke="#5b9dff" strokeWidth="1.4" />
          <path d="M22 38 48 28l26 10-26 10Z" fill="none" stroke="#0068fd" strokeWidth="1.2" />
        </g>
      )}
      {name === "experience" && (
        <g>
          <ellipse cx="48" cy="72" rx="26" ry="3.5" fill="#031c32" opacity="0.08" />
          <circle cx="48" cy="40" r="24" fill={`url(#${light})`} />
          <ellipse cx="48" cy="40" rx="24" ry="8" fill="none" stroke="#0068fd" strokeWidth="1.4" />
          <ellipse cx="48" cy="40" rx="9" ry="24" fill="none" stroke="#5b9dff" strokeWidth="1.2" />
          <path d="M24 40a24 24 0 0 0 48 0" fill={`url(#${navy})`} opacity="0.9" />
          <ellipse cx="48" cy="40" rx="24" ry="8" fill="none" stroke="#9cc3ff" strokeWidth="1.2" />
          <circle cx="48" cy="40" r="24" fill="none" stroke="#0068fd" strokeWidth="1.4" />
          <circle cx="64" cy="26" r="3" fill={`url(#${blue})`} />
        </g>
      )}
    </svg>
  );
}

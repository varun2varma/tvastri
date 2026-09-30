import { useId } from "react";
import type { CaseStudy } from "@/data/site";

/**
 * Brand-coloured placeholder imagery for case studies (Navy + Blue linework).
 * Replace by setting `image` on a case study in data/site.ts.
 */
export function CaseVisual({ variant, className = "" }: { variant: CaseStudy["visual"]; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d3558" />
          <stop offset="1" stopColor="#031c32" />
        </linearGradient>
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0068fd" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0068fd" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}bg)`} />

      {variant === "dashboard" && (
        <g>
          <g opacity="0.16" stroke="#9cc3ff">
            {Array.from({ length: 10 }).map((_, i) => (
              <path key={i} d={`M0 ${i * 32}H400`} />
            ))}
          </g>
          <rect x="34" y="34" width="150" height="88" rx="8" fill="#031c32" stroke="#1c4a75" />
          <path d="M46 104 72 84l22 12 26-34 26 18 24-20" stroke="#5b9dff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 104 72 84l22 12 26-34 26 18 24-20V114H46Z" fill={`url(#${id}fade)`} opacity="0.5" />
          <rect x="198" y="34" width="168" height="88" rx="8" fill="#031c32" stroke="#1c4a75" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={212 + i * 21} y={106 - (18 + ((i * 37) % 48))} width="12" height={18 + ((i * 37) % 48)} rx="2" fill={i % 3 === 0 ? "#0068fd" : "#1c4a75"} />
          ))}
          <rect x="34" y="136" width="100" height="70" rx="8" fill="#031c32" stroke="#1c4a75" />
          <circle cx="84" cy="171" r="22" stroke="#1c4a75" strokeWidth="8" fill="none" />
          <path d="M84 149a22 22 0 0 1 21 28" stroke="#0068fd" strokeWidth="8" fill="none" strokeLinecap="round" />
          <rect x="148" y="136" width="218" height="70" rx="8" fill="#031c32" stroke="#1c4a75" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="162" y={148 + i * 14} width={60 + ((i * 41) % 60)} height="5" rx="2.5" fill="#1c4a75" />
              <rect x="300" y={148 + i * 14} width="50" height="5" rx="2.5" fill={i === 1 ? "#0068fd" : "#0d3558"} />
            </g>
          ))}
          <rect x="34" y="220" width="332" height="46" rx="8" fill="#031c32" stroke="#1c4a75" />
          <path d="M46 250c30-24 50 6 84-8s54-18 90 2 56-4 82-12" stroke="#0068fd" strokeWidth="2" fill="none" />
        </g>
      )}

      {variant === "logistics" && (
        <g>
          {/* warehouse aisle in one-point perspective */}
          <path d="M200 110 0 300M200 110 400 300M200 110V300" stroke="#1c4a75" strokeWidth="1.2" />
          <g stroke="#1c4a75" fill="none">
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <path d={`M${60 - i * 15} ${300 - i * 42}L${180 - i * 3} ${118 + i * 6}`} />
                <path d={`M${340 + i * 15} ${300 - i * 42}L${220 + i * 3} ${118 + i * 6}`} />
              </g>
            ))}
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={70 + i * 9} y={130 + i * 26} width={20 + i * 4} height={14 + i * 3} fill="#0068fd" opacity={0.25 + i * 0.12} />
              <rect x={310 - i * 24} y={132 + i * 26} width={20 + i * 4} height={14 + i * 3} fill="#5b9dff" opacity={0.2 + i * 0.1} />
            </g>
          ))}
          <rect x="222" y="164" width="130" height="92" rx="10" transform="rotate(-8 287 210)" fill="#031c32" stroke="#5b9dff" strokeWidth="1.5" />
          <g transform="rotate(-8 287 210)">
            <rect x="234" y="178" width="70" height="6" rx="3" fill="#5b9dff" />
            <rect x="234" y="192" width="106" height="5" rx="2.5" fill="#1c4a75" />
            <rect x="234" y="204" width="90" height="5" rx="2.5" fill="#1c4a75" />
            <rect x="234" y="222" width="46" height="18" rx="4" fill="#0068fd" />
          </g>
        </g>
      )}

      {variant === "towers" && (
        <g>
          {[
            [30, 120, 46], [86, 60, 56], [150, 100, 44], [204, 20, 62], [276, 84, 50], [336, 130, 46],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={300 - y} fill="#06253f" stroke="#1c4a75" />
              {Array.from({ length: Math.floor((300 - y) / 16) }).map((_, r) => (
                <path key={r} d={`M${x} ${y + 8 + r * 16}H${x + w}`} stroke="#0d3558" />
              ))}
              {Array.from({ length: 3 }).map((_, c) => (
                <path key={c} d={`M${x + ((c + 1) * w) / 4} ${y}V300`} stroke="#0d3558" />
              ))}
            </g>
          ))}
          <path d="M20 250c50-30 90 10 140-30s90-30 130-90 60-40 90-52" stroke="#0068fd" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {[[160, 220], [290, 130], [380, 78]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="#0068fd" stroke="#fff" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}

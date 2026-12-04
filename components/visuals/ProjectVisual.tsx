import { useId } from "react";
import type { ProjectVisual as Variant } from "@/data/site";

/**
 * Brand illustrations for products and work (Navy + Blue linework, no stock imagery).
 * garage: phone running GarageST job cards · studio: timeline + viewfinder ·
 * film: cinematic frame with film strip · realty: 360° sphere over a skyline.
 */
export function ProjectVisual({ variant, className = "" }: { variant: Variant; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d3558" />
          <stop offset="1" stopColor="#031c32" />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx="0.65" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#0068fd" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0068fd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b9dff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5b9dff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}bg)`} />
      <rect width="400" height="300" fill={`url(#${id}glow)`} />
      <g opacity="0.12" stroke="#9cc3ff">
        {Array.from({ length: 13 }).map((_, i) => (
          <path key={`v${i}`} d={`M${i * 32} 0V300`} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 32}H400`} />
        ))}
      </g>

      {variant === "garage" && (
        <g>
          {/* route line for live pickup tracking */}
          <path d="M20 250C80 230 90 170 150 160s90 40 140 10 70-90 100-100" stroke="#0068fd" strokeWidth="2" strokeDasharray="5 6" fill="none" opacity="0.8" />
          <circle cx="20" cy="250" r="5" fill="#5b9dff" />
          <circle cx="390" cy="70" r="5" fill="#0068fd" />
          {/* phone */}
          <rect x="150" y="34" width="112" height="226" rx="18" fill="#031c32" stroke="#5b9dff" strokeWidth="1.6" />
          <rect x="184" y="42" width="44" height="6" rx="3" fill="#0d3558" />
          <rect x="162" y="60" width="60" height="7" rx="3.5" fill="#eaf2ff" />
          <rect x="162" y="72" width="40" height="5" rx="2.5" fill="#1c4a75" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="162" y={88 + i * 50} width="88" height="42" rx="7" fill="#06253f" stroke={i === 0 ? "#0068fd" : "#1c4a75"} />
              <rect x="170" y={96 + i * 50} width={i === 0 ? 46 : 38} height="5" rx="2.5" fill="#9cc3ff" />
              <rect x="170" y={106 + i * 50} width="60" height="4" rx="2" fill="#1c4a75" />
              <rect x="170" y={116 + i * 50} width={[60, 34, 18][i]} height="5" rx="2.5" fill="#0068fd" />
              <rect x="170" y={116 + i * 50} width="72" height="5" rx="2.5" fill="none" stroke="#1c4a75" />
            </g>
          ))}
          <rect x="162" y="238" width="88" height="12" rx="6" fill="#0068fd" />
          {/* inspection card */}
          <g transform="rotate(-6 92 150)">
            <rect x="36" y="104" width="104" height="96" rx="10" fill="#031c32" stroke="#1c4a75" />
            <rect x="48" y="116" width="52" height="6" rx="3" fill="#9cc3ff" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x="48" y={132 + i * 15} width="9" height="9" rx="2" fill={i < 3 ? "#0068fd" : "none"} stroke="#5b9dff" />
                <rect x="63" y={135 + i * 15} width={[54, 40, 60, 46][i]} height="4" rx="2" fill="#1c4a75" />
              </g>
            ))}
          </g>
          {/* estimate card */}
          <g transform="rotate(5 322 190)">
            <rect x="276" y="148" width="98" height="78" rx="10" fill="#031c32" stroke="#1c4a75" />
            <rect x="288" y="160" width="44" height="6" rx="3" fill="#9cc3ff" />
            <path d="M288 206l14-14 12 8 16-20 14 10" stroke="#5b9dff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="288" y="212" width="36" height="6" rx="3" fill="#0068fd" />
          </g>
        </g>
      )}

      {variant === "studio" && (
        <g>
          {/* viewfinder */}
          <g stroke="#9cc3ff" strokeWidth="2" fill="none">
            <path d="M70 60h-22v22M330 60h22v22M70 200h-22v-22M330 200h22v-22" />
          </g>
          <circle cx="200" cy="130" r="38" fill="none" stroke="#0068fd" strokeWidth="1.6" />
          <circle cx="200" cy="130" r="4" fill="#5b9dff" />
          <path d="M200 84v16M200 160v16M154 130h16M230 130h16" stroke="#5b9dff" strokeWidth="1.4" />
          <rect x="62" y="70" width="34" height="10" rx="5" fill="#0068fd" />
          <circle cx="72" cy="75" r="2.5" fill="#fff" />
          {/* timeline tracks */}
          <rect x="30" y="220" width="340" height="62" rx="8" fill="#031c32" stroke="#1c4a75" />
          {[
            [40, 60, "#0068fd"], [104, 90, "#1c4a75"], [198, 46, "#5b9dff"], [248, 110, "#1c4a75"],
          ].map(([x, w, c], i) => (
            <rect key={`a${i}`} x={x as number} y="230" width={w as number} height="14" rx="3" fill={c as string} />
          ))}
          {[
            [40, 120, "#1c4a75"], [164, 70, "#0d3558"], [238, 120, "#0068fd"],
          ].map(([x, w, c], i) => (
            <rect key={`b${i}`} x={x as number} y="250" width={w as number} height="10" rx="3" fill={c as string} opacity="0.9" />
          ))}
          <path d="M40 274c20-8 30 6 50-2s30-10 50 0 30-6 50-4 40 8 60 0 40-6 60 2 30 4 50-2" stroke="#5b9dff" strokeWidth="1.4" fill="none" />
          <path d="M226 222v58" stroke="#fff" strokeWidth="1.5" />
          <path d="M221 220h10l-5 6Z" fill="#fff" />
        </g>
      )}

      {variant === "film" && (
        <g>
          {/* moonlit horizon */}
          <circle cx="292" cy="92" r="26" fill="#eaf2ff" opacity="0.9" />
          <circle cx="292" cy="92" r="46" fill="#5b9dff" opacity="0.12" />
          <path d="M0 210c50-18 90-30 140-18s80 4 120-14 90-6 140 10V300H0Z" fill="#06253f" />
          <path d="M0 236c60-14 120-4 180-14s120 6 220-4V300H0Z" fill="#031c32" />
          {/* lone structure */}
          <path d="M120 236v-52l22-18 22 18v52Z" fill="#031c32" stroke="#1c4a75" />
          <rect x="136" y="200" width="12" height="16" fill="#0068fd" />
          <path d="M142 216 90 300h104Z" fill={`url(#${id}fade)`} opacity="0.45" />
          {/* letterbox + film strip */}
          <rect width="400" height="26" fill="#000" opacity="0.55" />
          <rect y="274" width="400" height="26" fill="#000" opacity="0.55" />
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={i}>
              <rect x={6 + i * 20} y="9" width="9" height="7" rx="1.5" fill="#1c4a75" />
              <rect x={6 + i * 20} y="284" width="9" height="7" rx="1.5" fill="#1c4a75" />
            </g>
          ))}
        </g>
      )}

      {variant === "realty" && (
        <g>
          {/* skyline */}
          {[
            [34, 170, 40], [80, 130, 46], [132, 186, 34], [262, 150, 44], [312, 112, 50], [368, 176, 30],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={300 - y} fill="#06253f" stroke="#1c4a75" />
              {Array.from({ length: Math.floor((300 - y) / 18) }).map((_, r) => (
                <rect key={r} x={x + 8} y={y + 10 + r * 18} width={w - 16} height="3" rx="1.5" fill={(r + i) % 4 === 0 ? "#0068fd" : "#1c4a75"} />
              ))}
            </g>
          ))}
          {/* 360 sphere */}
          <circle cx="200" cy="140" r="70" fill="#031c32" stroke="#5b9dff" strokeWidth="1.6" />
          <ellipse cx="200" cy="140" rx="70" ry="22" fill="none" stroke="#0068fd" strokeWidth="1.4" />
          <ellipse cx="200" cy="140" rx="26" ry="70" fill="none" stroke="#1c4a75" strokeWidth="1.2" />
          <ellipse cx="200" cy="140" rx="54" ry="70" fill="none" stroke="#1c4a75" strokeWidth="1" />
          <path d="M130 140h140" stroke="#1c4a75" />
          <path d="M158 112a60 22 0 0 1 84 0" stroke="#9cc3ff" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M238 106l6 6-8 2Z" fill="#9cc3ff" />
          <text x="200" y="148" textAnchor="middle" fontSize="22" fontWeight="700" fill="#eaf2ff" fontFamily="Inter, Arial, sans-serif">360°</text>
          <circle cx="236" cy="178" r="5" fill="#0068fd" />
          <circle cx="236" cy="178" r="11" fill="none" stroke="#0068fd" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}

import type { ProcessIcon as Name } from "@/data/site";

export function ProcessIcon({ name, className = "" }: { name: Name; className?: string }) {
  const p = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": true, focusable: false } as const;
  switch (name) {
    case "discover":
      return (
        <svg {...p}>
          <circle cx="14" cy="14" r="8" />
          <path d="m20 20 7 7" />
        </svg>
      );
    case "design":
      return (
        <svg {...p}>
          <rect x="5" y="4" width="22" height="24" rx="3" />
          <path d="M10 11h12M10 16h12M10 21h7" />
        </svg>
      );
    case "engineer":
      return (
        <svg {...p}>
          <rect x="3" y="5" width="26" height="22" rx="3" />
          <path d="m13 12-4 4 4 4M19 12l4 4-4 4" />
        </svg>
      );
    case "deploy":
      return (
        <svg {...p}>
          <path d="M16 3c5 3 8 8 7 15l-3 3h-8l-3-3C8 11 11 6 16 3Z" />
          <circle cx="16" cy="13" r="2.2" />
          <path d="M9 22 5 27l6-2M23 22l4 5-6-2M13 26l3 3 3-3" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M5 27V17M13 27V11M21 27V15M29 27V5" />
          <path d="M3 27h28" />
        </svg>
      );
  }
}

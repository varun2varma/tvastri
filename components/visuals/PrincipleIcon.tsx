export function PrincipleIcon({ name, className = "" }: { name: string; className?: string }) {
  const p = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": true, focusable: false } as const;
  switch (name) {
    case "precision":
      return (
        <svg {...p}>
          <circle cx="16" cy="16" r="9" />
          <circle cx="16" cy="16" r="2.5" />
          <path d="M16 3v6M16 23v6M3 16h6M23 16h6" />
        </svg>
      );
    case "modern":
      return (
        <svg {...p}>
          <path d="M16 3 27 9v14l-11 6L5 23V9l11-6Z" />
          <path d="M5 9l11 6 11-6M16 15v14" />
        </svg>
      );
    case "confident":
      return (
        <svg {...p}>
          <path d="M16 3 6 7v8c0 7 4.3 11.5 10 14 5.7-2.5 10-7 10-14V7L16 3Z" />
          <path d="m11.5 16 3.5 3.5 6-7" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <circle cx="16" cy="16" r="3" />
          <circle cx="6" cy="8" r="2" />
          <circle cx="26" cy="8" r="2" />
          <circle cx="6" cy="24" r="2" />
          <circle cx="26" cy="24" r="2" />
          <path d="m7.6 9.4 6.3 4.7M24.4 9.4l-6.3 4.7M7.6 22.6l6.3-4.7M24.4 22.6l-6.3-4.7" />
        </svg>
      );
  }
}

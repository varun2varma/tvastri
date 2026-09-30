import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/site";

/**
 * Official TVASTRI artwork, used exactly as supplied in the Brand Guide.
 * The image is only ever scaled proportionally (height:auto) — never stretched,
 * recoloured, shadowed or otherwise altered.
 */
const ART = {
  wordmark: { src: "/brand/tvastri-wordmark.png", w: 1122, h: 138 },
  full: { src: "/brand/tvastri-logo.png", w: 1122, h: 203 },
  symbol: { src: "/brand/tvastri-symbol.png", w: 1352, h: 928 },
} as const;

type Props = {
  variant?: keyof typeof ART;
  /** Rendered width in px. Brand minimum for the horizontal lockup is 180px. */
  width?: number;
  href?: string;
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "wordmark", width = 148, href, className, priority }: Props) {
  const art = ART[variant];
  const img = (
    <Image
      src={art.src}
      width={art.w}
      height={art.h}
      alt={`${brand.name}${variant === "full" ? " Innovations Private Limited" : ""}`}
      {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      sizes={`${width}px`}
      style={{ width, height: "auto" }}
      draggable={false}
    />
  );
  if (!href) return <span className={className}>{img}</span>;
  return (
    <Link href={href} aria-label={`${brand.name} — home`} className={`inline-flex items-center ${className ?? ""}`}>
      {img}
    </Link>
  );
}

import { brandIcons } from "@/lib/brandIcons";
import type { LogoItem } from "@/data/site";

/** Subtle monochrome mark + name. Marks without an available glyph fall back to the name alone. */
export function LogoMark({ item, className = "" }: { item: LogoItem; className?: string }) {
  const icon = item.icon ? brandIcons[item.icon] : undefined;
  return (
    <span className={`inline-flex items-center gap-2 text-navy/55 transition-colors duration-300 hover:text-navy ${className}`}>
      {icon && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
      <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight">{item.name}</span>
    </span>
  );
}

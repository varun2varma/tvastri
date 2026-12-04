import { siApple, siGoogleplay } from "simple-icons";

type Stores = { appStore?: string; googlePlay?: string };

/** Black App Store / Google Play buttons for a product's verified listings. */
export function StoreBadges({ stores, name, className = "" }: { stores?: Stores; name: string; className?: string }) {
  if (!stores) return null;
  const items = [
    stores.appStore && { href: stores.appStore, top: "Download on the", label: "App Store", path: siApple.path },
    stores.googlePlay && { href: stores.googlePlay, top: "Get it on", label: "Google Play", path: siGoogleplay.path },
  ].filter(Boolean) as { href: string; top: string; label: string; path: string }[];
  if (!items.length) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((it) => (
        <a
          key={it.href}
          href={it.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${it.top} ${it.label}: ${name}`}
          className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-white/20 bg-black px-4 text-white transition-transform duration-300 hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
            <path d={it.path} />
          </svg>
          <span className="grid text-left leading-tight">
            <span className="text-[10px] font-medium opacity-80">{it.top}</span>
            <span className="text-[15px] font-semibold tracking-tight">{it.label}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

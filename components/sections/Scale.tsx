import { metrics } from "@/data/site";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { WaveField } from "@/components/visuals/WaveField";

/** PLACEHOLDER figures — edit in data/site.ts (metrics.items). Not verified company claims. */
export function Scale() {
  return (
    <section aria-labelledby="scale-heading" className="relative isolate overflow-hidden bg-navy text-white">
      <WaveField className="-z-10 opacity-90" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-transparent" />
      <div className="container-x grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] lg:gap-12">
        <Reveal>
          <h2 id="scale-heading" className="display text-[clamp(1.9rem,3.6vw,2.6rem)] leading-[1.05]">
            {metrics.headline.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[15rem] text-xs leading-relaxed text-white/65">{metrics.copy}</p>
        </Reveal>
        <Stagger gap={0.1} className="grid grid-cols-2 gap-y-10 lg:grid-cols-4" role="list">
          {metrics.items.map((m, i) => (
            <RevealItem key={m.label} role="listitem" className={`${i % 2 === 1 ? "pl-6" : ""} border-white/15 lg:border-l lg:pl-8 ${i === 0 ? "" : ""}`}>
              <p className="text-[clamp(2.4rem,5vw,3.4rem)] font-semibold leading-none tracking-tight">
                <CountUp value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-2 text-xs text-white/65">{m.label}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

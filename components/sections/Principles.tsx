import { principles } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { PrincipleIcon } from "@/components/visuals/PrincipleIcon";

export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-heading" className="border-t border-navy/[0.07] bg-white py-16 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:gap-8">
        <Reveal>
          <p className="eyebrow">{principles.eyebrow}</p>
          <h2 id="principles-heading" className="mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
            Built on Four
            <span className="block">Core Principles.</span>
          </h2>
        </Reveal>
        <Stagger gap={0.08} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0" role="list">
          {principles.items.map((it, i) => (
            <RevealItem key={it.key} role="listitem" className="h-full">
              <div
                tabIndex={0}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 p-6 outline-offset-2 transition-all duration-500 ease-precise hover:-translate-y-1 hover:bg-[#f7faff] hover:shadow-card-hover focus-visible:-translate-y-1 focus-visible:bg-[#f7faff] lg:rounded-none lg:border-0 lg:border-l lg:shadow-none ${i === 0 ? "lg:border-l" : ""} lg:hover:shadow-none`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-precise group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                <PrincipleIcon name={it.key} className="h-8 w-8 text-brand transition-transform duration-500 ease-precise group-hover:-translate-y-0.5 group-hover:scale-110" />
                <h3 className="mt-5 text-sm font-bold uppercase tracking-[0.06em] text-navy">{it.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-navy/60">
                  {it.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

import Link from "next/link";
import { industryList, projects, projectHref } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";

/** Industries we build for, each linked to the real project behind it. */
export function IndustriesSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="industries" aria-labelledby={heading ? "industries-heading" : undefined} className="bg-[#f7faff] py-16 sm:py-20">
      <div className="container-x">
        {heading && (
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Industries</p>
              <h2 id="industries-heading" className="mt-3 max-w-xl text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
                Where our work lives.
              </h2>
            </div>
            <Link href="/industries" className="group inline-flex items-center gap-2 text-[13px] font-semibold text-brand">
              All industries
              <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
        <Stagger gap={0.08} className={`${heading ? "mt-10" : ""} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`} role="list">
          {industryList.map((ind) => {
            const related = projects.filter((p) => p.industries.includes(ind.slug));
            return (
              <RevealItem key={ind.slug} role="listitem" id={ind.slug} className="scroll-mt-28 flex flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">{ind.focus}</p>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-navy">{ind.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-navy/65">{ind.description}</p>
                <ul className="mt-4 space-y-1 text-[11px] text-navy/70">
                  {ind.areas.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
                {related.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-2 border-t border-navy/10 pt-4">
                    {related.map((p) => (
                      <Link key={p.slug} href={projectHref(p)} className="rounded-full bg-brand/[0.07] px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-brand hover:text-white">
                        {p.name.replace("TVASTRI ", "")}
                      </Link>
                    ))}
                  </div>
                )}
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

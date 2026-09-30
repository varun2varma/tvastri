import Link from "next/link";
import { caseStudies, workSection } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { CaseCard } from "./CaseCard";

/** PLACEHOLDER case studies — replace in data/site.ts (caseStudies). */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{workSection.eyebrow}</p>
            <h2 id="work-heading" className="mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
              Real Problems.
              <span className="block">Real Solutions.</span>
            </h2>
          </div>
          <Link href={workSection.cta.href} className="group inline-flex items-center gap-2 text-[13px] font-semibold text-brand">
            {workSection.cta.label}
            <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Stagger
          gap={0.1}
          className="hide-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          role="list"
          aria-label="Case studies"
        >
          {caseStudies.map((c) => (
            <RevealItem key={c.slug} className="w-[82vw] max-w-[440px] shrink-0 snap-start sm:w-[58vw] lg:w-auto lg:max-w-none" role="listitem">
              <CaseCard item={c} />
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

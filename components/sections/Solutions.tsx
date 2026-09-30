import Link from "next/link";
import { solutions, solutionsSection } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { SolutionCard } from "./SolutionCard";

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{solutionsSection.eyebrow}</p>
            <h2 id="solutions-heading" className="mt-3 max-w-xl text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
              {solutionsSection.headline.replace("Solutions for", "Solutions for")}
            </h2>
          </div>
          <Link href={solutionsSection.cta.href} className="group inline-flex items-center gap-2 text-[13px] font-semibold text-brand">
            {solutionsSection.cta.label}
            <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      {/* Mobile/tablet: swipe carousel. Desktop: 5-up grid. */}
      <div className="container-x mt-10">
        <Stagger
          gap={0.07}
          className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
          role="list"
          aria-label="Solutions"
        >
          {solutions.map((s) => (
            <RevealItem key={s.slug} className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[44vw] lg:w-auto lg:max-w-none" role="listitem">
              <SolutionCard solution={s} />
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

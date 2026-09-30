import Link from "next/link";
import type { Solution } from "@/data/site";
import { SolutionArt } from "@/components/visuals/SolutionArt";
import { ArrowRight } from "@/components/ui/icons";

/**
 * Whole card is one link. Hover / keyboard focus: lift, icon motion, blue path, extra detail.
 * On touch devices the extra detail is always visible (nothing essential lives behind hover).
 */
export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 shadow-card transition-all duration-500 ease-precise hover:-translate-y-1.5 hover:border-brand/40 hover:bg-[#f7faff] hover:shadow-card-hover focus-visible:-translate-y-1.5 focus-visible:border-brand/40 focus-visible:shadow-card-hover"
    >
      <div className="grid h-28 place-items-center">
        <SolutionArt
          name={solution.icon}
          className="h-[104px] w-[125px] transition-transform duration-500 ease-precise group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-2 group-focus-visible:scale-110"
        />
      </div>
      <h3 className="mt-5 text-[15px] font-semibold tracking-tight text-navy">{solution.title}</h3>
      {/* Description and detail share one grid cell, so hover swaps text without changing card height. */}
      <div className="mt-1.5 grid">
        <p className="col-start-1 row-start-1 text-xs leading-relaxed text-navy/60 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 [@media(hover:none)]:!opacity-100">
          {solution.description}
        </p>
        <div className="col-start-1 row-start-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:row-start-2 [@media(hover:none)]:mt-3 [@media(hover:none)]:border-t [@media(hover:none)]:border-navy/10 [@media(hover:none)]:pt-3 [@media(hover:none)]:opacity-100">
          <p className="text-xs leading-relaxed text-navy/75">{solution.detail}</p>
          <ul className="mt-2 space-y-1 text-[11px] font-medium text-brand">
            {solution.capabilities.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>
      </div>

      <span className="mt-auto flex items-center pt-5">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/30 text-brand transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
          <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
        <span aria-hidden className="ml-3 h-px flex-1 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-precise group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
      <span className="sr-only">Learn more about {solution.title}</span>
    </Link>
  );
}

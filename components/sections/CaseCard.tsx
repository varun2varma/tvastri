import Link from "next/link";
import Image from "next/image";
import type { CaseStudy } from "@/data/site";
import { CaseVisual } from "@/components/visuals/CaseVisual";
import { ArrowRight } from "@/components/ui/icons";

export function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className="group relative block aspect-[4/3.35] overflow-hidden rounded-2xl bg-navy shadow-card transition-shadow duration-500 hover:shadow-card-hover sm:aspect-[4/3.1]"
    >
      <div className="absolute inset-0 origin-center transition-transform duration-[900ms] ease-precise group-hover:scale-[1.07] group-focus-visible:scale-[1.07]">
        {item.image ? (
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, 80vw" className="object-cover" />
        ) : (
          <CaseVisual variant={item.visual} className="h-full w-full" />
        )}
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-500 ease-precise group-hover:-translate-y-1.5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">{item.category}</p>
        <h3 className="mt-2 max-w-[18rem] text-lg font-semibold leading-snug tracking-tight text-white">{item.title}</h3>
        <span aria-hidden className="mt-3 block h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-700 ease-precise group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white">
          View Case Study
          <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}

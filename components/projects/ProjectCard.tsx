import Link from "next/link";
import { projectHref, type Project } from "@/data/site";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { ArrowRight } from "@/components/ui/icons";
import { StatusPill } from "./StatusPill";

/** Whole card is one link. `featured` renders the wide, two-column variant. */
export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const p = project;
  return (
    <Link
      href={projectHref(p)}
      className={`group relative flex h-full overflow-hidden rounded-3xl bg-navy text-white shadow-card transition-shadow duration-500 hover:shadow-card-hover ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] lg:aspect-auto lg:w-[56%]" : "aspect-[16/10]"}`}>
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-precise group-hover:scale-[1.05]">
          <ProjectVisual variant={p.visual} className="h-full w-full" />
        </div>
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          <StatusPill status={p.status} />
        </div>
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-7 sm:p-10" : "p-6 sm:p-7"}`}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
          {p.relation} · {p.category}
        </p>
        <h3 className={`mt-3 font-semibold tracking-tight ${featured ? "text-[clamp(1.6rem,3vw,2.3rem)] leading-tight" : "text-xl"}`}>{p.name}</h3>
        <p className={`mt-2 text-[#9cc3ff] ${featured ? "text-base" : "text-sm"}`}>{p.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-white/70">{p.summary}</p>
        {featured && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.features.slice(0, 6).map((f) => (
              <li key={f.title} className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/80">
                {f.title}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold">
          {p.kind === "product" ? "Explore product" : "View project"}
          <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
        <span aria-hidden className="mt-3 block h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-700 ease-precise group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </div>
    </Link>
  );
}

import Link from "next/link";
import { projectHref, type Project } from "@/data/site";
import { ProjectMedia, mediaTheme } from "@/components/visuals/ProjectMedia";
import { ArrowRight } from "@/components/ui/icons";
import { StatusPill } from "./StatusPill";

type Layout = "featured" | "wide" | "standard" | "poster";

const mediaBox: Record<Layout, string> = {
  featured: "aspect-[16/10] lg:aspect-auto lg:min-h-[440px] lg:w-[58%]",
  wide: "aspect-square sm:aspect-[16/10] md:aspect-auto md:min-h-[340px] md:w-[50%]",
  standard: "aspect-square sm:aspect-[16/10]",
  poster: "aspect-square sm:aspect-[4/3] md:aspect-[5/4]",
};

/** Whole card is one link. Each project keeps its own surface so the grid never looks templated. */
export function ProjectCard({ project, layout = "standard", priority = false }: { project: Project; layout?: Layout; priority?: boolean }) {
  const p = project;
  const t = mediaTheme[p.visual];
  const row = layout === "featured" ? "flex-col lg:flex-row" : layout === "wide" ? "flex-col md:flex-row" : "flex-col";
  return (
    <Link
      href={projectHref(p)}
      className={`group relative flex h-full overflow-hidden rounded-3xl ${t.surface} ${t.text} shadow-card transition-shadow duration-500 hover:shadow-card-hover ${row}`}
    >
      <div className={`relative overflow-hidden ${mediaBox[layout]}`}>
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-precise group-hover:scale-[1.03]">
          <ProjectMedia variant={p.visual} priority={priority} />
        </div>
        <div className="absolute left-5 top-5">
          <StatusPill status={p.status} />
        </div>
      </div>
      <div className={`flex flex-1 flex-col ${layout === "featured" ? "p-7 sm:p-10" : "p-6 sm:p-8"}`}>
        <p className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${t.muted}`}>
          {p.relation} · {p.category}
        </p>
        <h3 className={`mt-3 font-semibold tracking-tight ${layout === "featured" ? "text-[clamp(1.7rem,3vw,2.4rem)] leading-tight" : "text-xl sm:text-2xl"}`}>{p.name}</h3>
        <p className={`mt-2 ${t.accent} ${layout === "featured" ? "text-base" : "text-sm"}`}>{p.tagline}</p>
        <p className={`mt-4 text-sm leading-relaxed ${t.muted}`}>{p.summary}</p>
        {(layout === "featured" || layout === "wide") && p.facts && (
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
            {p.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className={`mt-1 text-[10px] leading-snug ${t.muted}`}>{f.label}</dt>
                <dd className="text-sm font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold">
          {p.kind === "product" ? `Explore ${p.name.replace("TVASTRI ", "")}` : "View project"}
          <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}

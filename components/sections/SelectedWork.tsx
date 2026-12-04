import Link from "next/link";
import { projects, workSection } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { ProjectCard } from "@/components/projects/ProjectCard";

/** Homepage: products & ventures in an editorial grid; TVASTRI-owned products lead. */
export function SelectedWork() {
  // Owned products first, then the rest in data order.
  const ordered = [...projects].sort((a, b) => Number(b.relation === "TVASTRI Product") - Number(a.relation === "TVASTRI Product"));
  return (
    <section id="work" aria-labelledby="work-heading" className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{workSection.eyebrow}</p>
            <h2 id="work-heading" className="mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
              {workSection.headline.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-navy/65">
              {workSection.intro}
            </p>
          </div>
          <Link href={workSection.cta.href} className="group inline-flex items-center gap-2 text-[13px] font-semibold text-brand">
            {workSection.cta.label}
            <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Editorial grid: varied proportions, one surface per project. */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {ordered.map((p, i) => {
            const layout = i === 0 ? "featured" : i === ordered.length - 1 && ordered.length % 2 === 0 ? "wide" : i % 2 === 0 ? "poster" : "standard";
            const span = i === 0 || layout === "wide" ? "lg:col-span-12" : i % 2 === 1 ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <Reveal key={p.slug} className={span} delay={i === 0 ? 0 : 0.05 * i}>
                <ProjectCard project={p} layout={layout} priority={i === 0} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

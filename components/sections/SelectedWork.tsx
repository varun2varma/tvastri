import Link from "next/link";
import { projects, workSection } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { ProjectCard } from "@/components/projects/ProjectCard";

/** Homepage: products & ventures. The first live product is featured. */
export function SelectedWork() {
  const [featured, ...rest] = [...projects].sort((a, b) => Number(b.status === "Live") - Number(a.status === "Live"));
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

        <Reveal className="mt-10">
          <ProjectCard project={featured} featured />
        </Reveal>

        <Stagger gap={0.1} className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3" role="list" aria-label="More products and projects">
          {rest.map((p) => (
            <RevealItem key={p.slug} role="listitem">
              <ProjectCard project={p} />
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

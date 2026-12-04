import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions, getProject } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { SolutionArt } from "@/components/visuals/SolutionArt";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.description } : { title: "Solution" };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const proof = s.proof.map(getProject).filter((p) => p !== undefined);
  return (
    <PageShell eyebrow="Solutions" title={s.title} intro={s.description}>
      <section className="bg-white pb-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="max-w-xl text-base leading-relaxed text-navy/75">{s.detail}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {s.capabilities.map((c) => (
                <li key={c} className="rounded-xl border border-navy/10 p-4 text-sm font-semibold text-navy shadow-card">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid place-items-center rounded-3xl border border-navy/10 bg-[#f7faff] p-10">
            <SolutionArt name={s.icon} className="h-48 w-56" />
          </div>
        </div>
      </section>

      <section className="bg-[#f7faff] py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">What we deliver</p>
            <ol className="mt-6 space-y-4">
              {s.deliverables.map((d, i) => (
                <li key={d} className="flex gap-4 border-b border-navy/10 pb-4 text-sm text-navy/75">
                  <span className="w-6 shrink-0 font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {d}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow">Technologies</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.technologies.map((t) => (
                <li key={t} className="rounded-lg border border-navy/10 bg-white px-3 py-1.5 text-xs font-medium text-navy">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {proof.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-x">
            <p className="eyebrow">Proof in our own work</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">Where we&apos;ve applied it</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {proof.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}

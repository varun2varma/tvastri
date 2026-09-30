import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { SolutionArt } from "@/components/visuals/SolutionArt";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return { title: s?.title ?? "Solution" };
}

/** PLACEHOLDER page — replace with full solution content when available. */
export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <PageShell eyebrow="Solutions" title={s.title} intro={s.description}>
      <section className="bg-white pb-20">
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
            <p className="mt-8 text-xs text-navy/45">Detailed page content coming soon.</p>
          </div>
          <div className="grid place-items-center rounded-3xl border border-navy/10 bg-[#f7faff] p-10">
            <SolutionArt name={s.icon} className="h-48 w-56" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

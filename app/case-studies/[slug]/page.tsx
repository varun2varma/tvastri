import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { CaseVisual } from "@/components/visuals/CaseVisual";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: caseStudies.find((c) => c.slug === slug)?.title ?? "Case Study" };
}

/** PLACEHOLDER page — replace with the real case study. */
export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <PageShell eyebrow={c.category} title={c.title} intro={c.description}>
      <section className="bg-white pb-20">
        <div className="container-x">
          <div className="aspect-[16/7] overflow-hidden rounded-3xl">
            <CaseVisual variant={c.visual} className="h-full w-full" />
          </div>
          <p className="mt-6 text-xs text-navy/45">Full case study coming soon.</p>
        </div>
      </section>
    </PageShell>
  );
}

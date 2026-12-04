import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { projects, getProject } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.summary } : { title: "Work" };
}

export default async function WorkItemPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  // Products have their canonical page under /products.
  if (p.kind === "product") permanentRedirect(`/products/${p.slug}`);
  return (
    <PageShell eyebrow="Work" title={p.name} intro={p.summary}>
      <ProjectDetail project={p} />
    </PageShell>
  );
}

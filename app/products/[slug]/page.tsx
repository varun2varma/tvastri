import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

export function generateStaticParams() {
  return projects.filter((p) => p.kind === "product").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.summary } : { title: "Product" };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || p.kind !== "product") notFound();
  return (
    <PageShell eyebrow="Products" title={p.name} intro={p.summary}>
      <ProjectDetail project={p} />
    </PageShell>
  );
}

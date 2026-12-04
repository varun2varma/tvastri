import type { Metadata } from "next";
import { projects } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Products & Ventures",
  description: "GarageST, the TVASTRI AI Film Production Studio and the other products and projects TVASTRI is building.",
};

export default function ProductsPage() {
  const products = projects.filter((p) => p.kind === "product");
  const work = projects.filter((p) => p.kind === "work");
  return (
    <PageShell
      eyebrow="Products"
      title="What we build, own and operate."
      intro="TVASTRI is a technology company that conceives, designs, engineers and operates its own products. Each one is labelled with its real status."
    >
      <section className="bg-white pb-16">
        <div className="container-x space-y-5">
          {products.map((p, i) => (
            <ProjectCard key={p.slug} project={p} layout={i === 0 ? "featured" : "wide"} priority={i === 0} />
          ))}
        </div>
      </section>
      <section className="bg-[#f7faff] py-16">
        <div className="container-x">
          <p className="eyebrow">Projects & productions</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">Work that puts our capabilities to use.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {work.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { projects, workSection } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Work",
  description: "Products, productions and digital experiences engineered by TVASTRI, each labelled with its real status.",
};

export default function WorkPage() {
  return (
    <PageShell
      eyebrow="Work"
      title="Real problems. Real work."
      intro={workSection.workIntro}
    >
      <section className="bg-white pb-20">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

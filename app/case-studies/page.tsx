import type { Metadata } from "next";
import { caseStudies } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { CaseCard } from "@/components/sections/CaseCard";

export const metadata: Metadata = { title: "Case Studies" };

export default function CaseStudiesPage() {
  return (
    <PageShell eyebrow="Case Studies" title="Real problems. Real solutions." intro="Selected engagements. Placeholder content — replace with approved case studies.">
      <section className="bg-white pb-20">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <CaseCard key={c.slug} item={c} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

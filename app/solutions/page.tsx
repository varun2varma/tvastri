import type { Metadata } from "next";
import { solutions } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { SolutionCard } from "@/components/sections/SolutionCard";

export const metadata: Metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <PageShell eyebrow="Solutions" title="End-to-end technology solutions" intro="Six capabilities, each one demonstrated in products we have built ourselves.">
      <section className="bg-white pb-20">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <SolutionCard key={s.slug} solution={s} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

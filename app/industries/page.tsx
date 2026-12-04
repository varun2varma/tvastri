import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { IndustriesSection } from "@/components/sections/IndustriesSection";

export const metadata: Metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <PageShell
      eyebrow="Industries"
      title="Industries we build for"
      intro="We only list industries where we have real work to show. Each one links to the product or project behind it."
    >
      <IndustriesSection heading={false} />
    </PageShell>
  );
}

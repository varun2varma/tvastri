import type { Metadata } from "next";
import { company, principles } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { FounderSection } from "@/components/sections/FounderSection";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: company.summary,
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="About" title="Good technology should make complex things easier." intro={company.summary}>
      <section className="bg-white pb-16">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Reveal>
            <p className="eyebrow">Our story</p>
            {company.story.map((s) => (
              <p key={s.slice(0, 30)} className="mt-4 text-[15px] leading-relaxed text-navy/75">
                {s}
              </p>
            ))}
          </Reveal>
          <Reveal className="space-y-4">
            <div className="rounded-3xl bg-navy p-8 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cc3ff]">Mission</p>
              <p className="mt-3 text-lg font-medium leading-snug">{company.mission}</p>
            </div>
            <div className="rounded-3xl border border-navy/10 p-8 shadow-card">
              <p className="eyebrow">Vision</p>
              <p className="mt-3 text-lg font-medium leading-snug text-navy">{company.vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f7faff] py-16">
        <div className="container-x">
          <p className="eyebrow">How we think about TVASTRI</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {company.pillars.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-navy/10 bg-white p-7 shadow-card">
                <span className="text-[11px] font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-lg font-semibold tracking-tight text-navy">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{p.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FounderSection full />

      <section className="border-t border-navy/10 bg-white py-16">
        <div className="container-x">
          <p className="eyebrow">{principles.eyebrow}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.items.map((p) => (
              <li key={p.key} className="rounded-2xl border border-navy/10 p-6">
                <h2 className="text-base font-semibold text-navy">{p.title}</h2>
                {p.lines.map((l) => (
                  <p key={l} className="mt-1 text-xs text-navy/60">
                    {l}
                  </p>
                ))}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-navy/50">TVASTRI Innovations Private Limited · {company.contact.location}</p>
        </div>
      </section>
    </PageShell>
  );
}

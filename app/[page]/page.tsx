import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";

/** PLACEHOLDER content for top-level nav/footer routes. Edit the copy here or split into dedicated routes. */
const pages: Record<string, { title: string; eyebrow: string; intro: string }> = {
  industries: { eyebrow: "Industries", title: "Technology for the sectors we serve", intro: "Placeholder list — edit in data/site.ts." },
  products: { eyebrow: "Products", title: "Products built with precision", intro: "Product information is coming soon." },
  about: { eyebrow: "About", title: "Engineering clarity", intro: "TVASTRI designs and engineers digital solutions that turn complex challenges into practical systems." },
  careers: { eyebrow: "Careers", title: "Build what's next with us", intro: "Open roles will be listed here." },
  insights: { eyebrow: "Insights", title: "Ideas from the engineering floor", intro: "Articles and insights are coming soon." },
  privacy: { eyebrow: "Legal", title: "Privacy Policy", intro: "Placeholder — add the approved privacy policy text." },
  terms: { eyebrow: "Legal", title: "Terms", intro: "Placeholder — add the approved terms text." },
};

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  return { title: pages[page]?.eyebrow ?? "Page" };
}

export default async function GenericPage({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  const p = pages[page];
  if (!p) notFound();
  return (
    <PageShell eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
      {page === "industries" && (
        <section className="bg-white pb-20">
          <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <li key={i.label} id={i.href.split("#")[1]} className="scroll-mt-28 rounded-2xl border border-navy/10 p-6 shadow-card">
                <h2 className="text-base font-semibold text-navy">{i.label}</h2>
                <p className="mt-2 text-sm text-navy/60">Placeholder — describe how TVASTRI works in this industry.</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}

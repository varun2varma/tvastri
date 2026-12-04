import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { company } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";

/** Simple text pages. Products, About and Industries have dedicated routes. */
const pages: Record<string, { title: string; eyebrow: string; intro: string; body?: string[] }> = {
  careers: {
    eyebrow: "Careers",
    title: "Build what's next with us",
    intro: "We don't have open roles listed right now, but we always want to hear from engineers, designers and creative technologists who care about craft.",
    body: [`Send a short note about yourself and the work you're proud of to ${company.contact.infoEmail}.`],
  },
  insights: {
    eyebrow: "Insights",
    title: "Ideas from the engineering floor",
    intro: "Engineering notes, product updates and lessons from building GarageST and our studio pipeline. The first articles are being written.",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: "Our full privacy policy is being finalised.",
    body: [
      "This website does not use advertising trackers. The contact and newsletter forms open your own email app; we receive only what you choose to send us.",
      `For any privacy question, write to ${company.contact.infoEmail}.`,
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms",
    intro: "Our full website terms are being finalised.",
    body: [`Questions about these terms can be sent to ${company.contact.infoEmail}.`],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export const dynamicParams = false;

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
      {p.body && (
        <section className="bg-white pb-20">
          <div className="container-x max-w-2xl space-y-4">
            {p.body.map((b) => (
              <p key={b} className="text-[15px] leading-relaxed text-navy/70">
                {b}
              </p>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}

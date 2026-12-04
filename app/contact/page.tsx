import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactForm } from "@/components/layout/ContactForm";
import { company, brand } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const c = company.contact;
  return (
    <PageShell
      eyebrow="Contact"
      title="Let's build something meaningful"
      intro="Have an idea, a business challenge or a product you want to bring to life? Every meaningful solution begins with a conversation."
    >
      <section className="bg-white pb-20">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <aside className="h-fit rounded-3xl bg-navy p-8 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cc3ff]">Reach us directly</p>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-white/55">Project enquiries</dt>
                <dd className="mt-1 font-medium">
                  <a href={`mailto:${c.email}`} className="break-all hover:text-[#9cc3ff]">
                    {c.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/55">General information</dt>
                <dd className="mt-1 font-medium">
                  <a href={`mailto:${c.infoEmail}`} className="break-all hover:text-[#9cc3ff]">
                    {c.infoEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Phone</dt>
                <dd className="mt-1 font-medium">
                  <a href={c.phoneHref} className="hover:text-[#9cc3ff]">
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Location</dt>
                <dd className="mt-1 font-medium">{c.location}</dd>
              </div>
              <div>
                <dt className="text-white/55">Contact</dt>
                <dd className="mt-1 font-medium">
                  {c.name}, {c.designation}
                </dd>
              </div>
            </dl>
            <p className="mt-8 border-t border-white/10 pt-5 text-[11px] text-white/50">{brand.legalNameDisplay}</p>
          </aside>
          <ContactForm email={c.email} />
        </div>
      </section>
    </PageShell>
  );
}

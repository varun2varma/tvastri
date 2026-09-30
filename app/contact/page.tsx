import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactForm } from "@/components/layout/ContactForm";
import { footer } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Let's engineer the right solution together" intro="Tell us about the challenge. We'll reply with a clear next step.">
      <section className="bg-white pb-20">
        <div className="container-x max-w-2xl">
          <ContactForm email={footer.contactEmail} />
        </div>
      </section>
    </PageShell>
  );
}

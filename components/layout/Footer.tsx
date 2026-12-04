import Link from "next/link";
import { brand, company, footer } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { socialIcons } from "@/components/ui/icons";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-navy/10 bg-white" aria-label="Site footer">
      <div className="container-x grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.4fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo variant="wordmark" width={148} href="/" />
          <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.12em] text-navy/60">{brand.legalName}</p>
          <address className="mt-6 space-y-1 text-xs not-italic text-navy/60">
            <a href={`mailto:${company.contact.email}`} className="block hover:text-brand">
              {company.contact.email}
            </a>
            <a href={`mailto:${company.contact.infoEmail}`} className="block hover:text-brand">
              {company.contact.infoEmail}
            </a>
            <a href={company.contact.phoneHref} className="block hover:text-brand">
              {company.contact.phone}
            </a>
            <p>{company.contact.location}</p>
          </address>
          {footer.social.length > 0 && (
          <ul className="mt-6 flex items-center gap-4">
            {footer.social.map((s) => {
              const Icon = socialIcons[s.icon as keyof typeof socialIcons];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-brand/5 hover:text-brand"
                  >
                    <Icon width={18} height={18} />
                  </a>
                </li>
              );
            })}
          </ul>
          )}
        </div>

        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-xs font-semibold text-navy">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-xs text-navy/60 transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="text-xs font-semibold text-navy">{footer.newsletter.title}</h3>
          <p className="mt-2 text-xs text-navy/60">{footer.newsletter.copy}</p>
          <NewsletterForm email={footer.newsletterEmail} />
        </div>
      </div>
      <div className="border-t border-navy/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[11px] text-navy/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.legalNameDisplay}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {footer.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-brand">
                {l.label}
              </Link>
            ))}
            <span>{brand.footerTagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

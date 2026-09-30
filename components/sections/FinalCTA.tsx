import { finalCta } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Stagger, RevealItem } from "@/components/ui/Reveal";
import { PortalScene } from "@/components/visuals/PortalScene";

export function FinalCTA() {
  return (
    <section id="contact-cta" aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-navy text-white">
      <PortalScene className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[78%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy from-30% via-navy/80 via-50% to-transparent to-72% lg:from-25% lg:via-navy/70 lg:via-40%" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 to-transparent sm:hidden" />

      <div className="container-x relative flex min-h-[460px] items-center py-16 sm:min-h-[500px] sm:py-20">
        <Stagger className="max-w-xl">
          <RevealItem>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">{finalCta.eyebrow}</p>
          </RevealItem>
          <RevealItem>
            <h2 id="cta-heading" className="display mt-4 text-[clamp(1.75rem,5vw,3.4rem)]">
              {finalCta.headline.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 text-sm text-white/75 sm:text-base">{finalCta.copy}</p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8">
              <Button href={finalCta.cta.href} arrow>
                {finalCta.cta.label}
              </Button>
            </div>
          </RevealItem>
        </Stagger>

        <ul aria-hidden className="absolute right-6 top-1/2 hidden -translate-y-1/2 border-l border-brand pl-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 lg:block xl:right-10">
          {finalCta.rail.map((r) => (
            <li key={r} className="py-2">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

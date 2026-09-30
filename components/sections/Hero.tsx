import { hero } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-white pt-24 sm:pt-28 lg:pt-20">
      {/* soft brand-blue atmosphere behind the 3D system (tints of #0068FD only) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-0 -z-10 h-[120%] w-[75%] bg-[radial-gradient(ellipse_at_60%_45%,rgb(0_104_253/0.10),transparent_62%)]"
      />
      <div className="container-x grid items-center gap-2 lg:min-h-[720px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
        <Stagger gap={0.09} className="relative z-10 pb-4 pt-6 lg:pb-16">
          <RevealItem>
            <p className="eyebrow">{hero.eyebrow}</p>
          </RevealItem>
          <RevealItem>
            <h1 id="hero-heading" className="display mt-5 text-[clamp(2.15rem,7.4vw,4.75rem)] text-navy">
              {hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-brand">{hero.headlineAccent}</span>
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-[27rem] text-[15px] leading-relaxed text-navy/70 sm:text-base">{hero.copy}</p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={hero.primaryCta.href} arrow>
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </RevealItem>
          <RevealItem>
            {/* PLACEHOLDER figures — edit in data/site.ts (hero.stats) */}
            <dl className="mt-12 flex items-start gap-8 sm:gap-12">
              {hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-navy/60">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-navy sm:text-[1.75rem]">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </RevealItem>
        </Stagger>

        <Reveal distance={0} className="relative -mx-4 sm:mx-0">
          <HeroVisual />
        </Reveal>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-3 hidden justify-center lg:flex">
        <div className="flex flex-col items-center gap-2">
          <span className="grid h-8 w-5 place-items-start justify-center rounded-full border border-navy/30 pt-1.5">
            <span className="block h-1.5 w-0.5 rounded-full bg-navy/60 [animation:scroll-cue_1.8s_ease-in-out_infinite]" />
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-navy/45">Scroll</span>
        </div>
      </div>
    </section>
  );
}

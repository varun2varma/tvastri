import Link from "next/link";
import { approach } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { ApproachVisual } from "./ApproachVisual";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x grid items-center gap-10 [&>*]:min-w-0 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-6">
        <Stagger className="max-w-md">
          <RevealItem>
            <p className="eyebrow">{approach.eyebrow}</p>
          </RevealItem>
          <RevealItem>
            <h2 id="approach-heading" className="display mt-4 text-[clamp(1.75rem,5.2vw,3.5rem)]">
              {approach.headline}
              <span className="block text-brand">{approach.headlineAccent}</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 text-[15px] leading-relaxed text-navy/70">{approach.copy}</p>
          </RevealItem>
          <RevealItem>
            <Link
              href={approach.cta.href}
              className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#0a2f4f]"
            >
              {approach.cta.label}
              <ArrowRight width={15} height={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </RevealItem>
        </Stagger>
        <Reveal distance={20}>
          <ApproachVisual />
        </Reveal>
      </div>
    </section>
  );
}

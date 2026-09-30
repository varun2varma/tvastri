import { ecosystem } from "@/data/site";
import { LogoMark } from "@/components/ui/LogoStrip";
import { Reveal } from "@/components/ui/Reveal";

/** PLACEHOLDER logos — list only platforms TVASTRI actually works with (data/site.ts → ecosystem). */
export function TrustBar() {
  return (
    <section aria-label={ecosystem.label} className="border-y border-navy/[0.07] bg-white py-8 sm:py-10">
      <Reveal className="container-x">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/45">{ecosystem.label}</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 lg:justify-between">
          {ecosystem.items.map((item) => (
            <li key={item.name}>
              <LogoMark item={item} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

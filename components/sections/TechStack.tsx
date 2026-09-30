import { techStack } from "@/data/site";
import { LogoMark } from "@/components/ui/LogoStrip";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";

/** PLACEHOLDER list — only keep technologies TVASTRI actually uses (data/site.ts → techStack). */
export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">{techStack.eyebrow}</p>
            <h2 id="stack-heading" className="mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight">
              Built with the
              <span className="block">Best in the Ecosystem.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy/65 lg:ml-auto">{techStack.copy}</p>
        </Reveal>
        <Stagger gap={0.05} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 md:grid-cols-5 lg:flex lg:flex-wrap lg:justify-between" role="list">
          {techStack.items.map((t) => (
            <RevealItem key={t.name} role="listitem" distance={16}>
              <LogoMark item={t} />
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

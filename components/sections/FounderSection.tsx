import { company } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** "Meet TVASTRI": the human behind the work. No stock photography — initials monogram. */
export function FounderSection({ full = false }: { full?: boolean }) {
  const f = company.founder;
  const initials = f.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <section aria-labelledby="founder-heading" className="bg-white py-16 sm:py-20">
      <Reveal className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-[2rem] bg-navy">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgb(0_104_253/0.55),transparent_60%)]" />
          <div aria-hidden className="absolute inset-6 rounded-[1.5rem] border border-white/10" />
          <span aria-hidden className="absolute inset-0 grid place-items-center text-[7rem] font-bold tracking-tighter text-white/90">
            {initials}
          </span>
          <p className="absolute inset-x-0 bottom-6 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">Founder · TVASTRI</p>
        </div>
        <div>
          <p className="eyebrow">Meet TVASTRI</p>
          <h2 id="founder-heading" className="mt-3 text-[clamp(1.6rem,3.2vw,2.15rem)] font-semibold leading-[1.15] tracking-tight text-navy">
            {f.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-brand">{f.role}</p>
          {(full ? f.bio : f.bio.slice(0, 1)).map((para) => (
            <p key={para.slice(0, 24)} className="mt-4 max-w-xl text-[15px] leading-relaxed text-navy/70">
              {para}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-2">
            {f.expertise.map((e) => (
              <li key={e} className="rounded-full border border-navy/10 px-3 py-1 text-[11px] font-medium text-navy/75">
                {e}
              </li>
            ))}
          </ul>
          {full ? (
            <p className="mt-6 text-xs text-navy/55">{company.leadershipNote}</p>
          ) : (
            <div className="mt-8">
              <Button href="/about" variant="outline" size="md" arrow>
                Our story
              </Button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}

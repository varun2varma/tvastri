import Link from "next/link";
import { projects, industryList, solutions, workSection, type Project } from "@/data/site";
import Image from "next/image";
import { ProjectMedia } from "@/components/visuals/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { StatusPill } from "./StatusPill";
import { StoreBadges } from "./StoreBadges";
import { ProjectCard } from "./ProjectCard";

/** Full page body for a product or piece of work. All content comes from data/site.ts → projects. */
export function ProjectDetail({ project: p }: { project: Project }) {
  const relatedSolutions = solutions.filter((s) => s.proof.includes(p.slug));
  const inds = industryList.filter((i) => p.industries.includes(i.slug));
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      {/* hero visual + facts */}
      <section className="bg-white pb-16">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status={p.status} tone="light" />
            <span className="rounded-full bg-brand/[0.07] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">{p.relation}</span>
            <span className="text-xs text-navy/55">{p.category}</span>
          </div>
          <Reveal className="mt-8 aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/7]">
            <ProjectMedia variant={p.visual} size="hero" priority />
          </Reveal>
          {(p.facts || p.links || p.stores) && (
            <div className="mt-6 flex flex-col gap-6 rounded-2xl border border-navy/10 p-6 shadow-card lg:flex-row lg:items-center lg:justify-between">
              {p.facts && (
                <dl className="grid flex-1 gap-6 sm:grid-cols-3">
                  {p.facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-[11px] uppercase tracking-[0.12em] text-navy/50">{f.label}</dt>
                      <dd className="text-sm font-semibold text-navy">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {(p.links || p.stores) && (
                <div className="flex flex-wrap items-center gap-3">
                  <StoreBadges stores={p.stores} name={p.name} />
                  {p.links?.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand"
                    >
                      {l.label}
                      <ArrowRight width={14} height={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* overview + problem */}
      <section className="bg-white pb-16">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Reveal>
            <p className="eyebrow">Overview</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">{p.tagline}</h2>
            {p.description.map((d) => (
              <p key={d.slice(0, 30)} className="mt-4 text-[15px] leading-relaxed text-navy/70">
                {d}
              </p>
            ))}
          </Reveal>
          <Reveal className="rounded-3xl bg-navy p-8 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cc3ff]">{p.kind === "product" ? "The problem" : "The challenge"}</p>
            <ul className="mt-5 space-y-3">
              {p.problem.map((x) => (
                <li key={x} className="flex gap-3 text-sm leading-relaxed text-white/80">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {p.screens && (
        <section className="bg-[#06121f] py-16 text-white sm:py-20">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7fb2ff]">Inside the app</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">A workspace for every role.</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65">Real GarageST screens, shown with sample data.</p>
              <StoreBadges stores={p.stores} name={p.name} className="mt-6" />
            </Reveal>
            <ul className="hide-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0">
              {p.screens.map((sc) => (
                <li key={sc.src} className="w-[46vw] max-w-[220px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                  <Image src={sc.src} alt={`GarageST ${sc.title} screen`} width={508} height={1036} sizes="(min-width:1024px) 16vw, 46vw" className="h-auto w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]" />
                  <h3 className="mt-4 text-sm font-semibold">{sc.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">{sc.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.journey && (
        <section className="bg-white py-16 sm:py-20">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">The connected journey</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">One car, one job card, from booking to delivery.</h2>
              <p className="mt-3 text-sm text-navy/55">Illustrative scenes with a sample vehicle, not actual customer footage.</p>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {p.journey.map((j) => (
                <li key={j.src} className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card">
                  <div className="relative aspect-[16/10] bg-[#06121f]">
                    <Image src={j.src} alt={`${j.title}: GarageST journey render`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">{j.step}</p>
                    <h3 className="mt-1 text-[15px] font-semibold tracking-tight text-navy">{j.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy/65">{j.caption}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* features */}
      <section className="bg-[#f7faff] py-16">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">{p.kind === "product" ? "Key features" : "Highlights"}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">What it does</h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <li key={f.title} className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                <span className="text-[11px] font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[15px] font-semibold tracking-tight text-navy">{f.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-navy/65">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* what we built + tech */}
      <section className="bg-white py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">{p.status === "In development" ? "What we are building" : "What we built"}</p>
            <ol className="mt-6 space-y-4">
              {p.built.map((b, i) => (
                <li key={b} className="flex gap-4 border-b border-navy/10 pb-4 text-sm leading-relaxed text-navy/75">
                  <span className="w-6 shrink-0 font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {b}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Technology</p>
            <dl className="mt-6 space-y-5">
              {p.tech.map((t) => (
                <div key={t.group}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/50">{t.group}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {t.items.map((it) => (
                      <span key={it} className="rounded-lg border border-navy/10 bg-[#f7faff] px-3 py-1.5 text-xs font-medium text-navy">
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            {(relatedSolutions.length > 0 || inds.length > 0) && (
              <div className="mt-8 border-t border-navy/10 pt-6 text-xs text-navy/60">
                {relatedSolutions.length > 0 && (
                  <p>
                    Capabilities:{" "}
                    {relatedSolutions.map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && ", "}
                        <Link href={`/solutions/${s.slug}`} className="font-medium text-brand hover:underline">
                          {s.title}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
                {inds.length > 0 && (
                  <p className="mt-2">
                    Industry:{" "}
                    {inds.map((i) => (
                      <Link key={i.slug} href={`/industries#${i.slug}`} className="font-medium text-brand hover:underline">
                        {i.title}
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            )}
            {p.relation === "TVASTRI Product" && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand/[0.07] px-3 py-1.5 text-[11px] font-semibold text-brand">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
                {workSection.builtBy}
              </p>
            )}
            {p.note && <p className="mt-6 text-[11px] text-navy/45">{p.note}</p>}
          </Reveal>
        </div>
      </section>

      {/* more work */}
      <section className="bg-white pb-20">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-navy">More from TVASTRI</h2>
            <Link href="/products" className="text-[13px] font-semibold text-brand">
              All products & work
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <ProjectCard key={o.slug} project={o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}


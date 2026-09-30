import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

/** Shared frame for the placeholder routes so every nav link resolves to a real, on-brand page. */
export function PageShell({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-14 pt-32 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute -right-[15%] top-0 h-full w-[70%] bg-[radial-gradient(ellipse_at_60%_30%,rgb(0_104_253/0.08),transparent_65%)]" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-xs text-navy/50">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy/80">{eyebrow}</span>
          </nav>
          <p className="eyebrow mt-6">{eyebrow}</p>
          <h1 className="display mt-3 max-w-3xl text-[clamp(2.1rem,5.4vw,3.75rem)]">{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-base leading-relaxed text-navy/70">{intro}</p>}
        </div>
      </section>
      {children}
      <section className="bg-navy py-14 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-xl font-semibold tracking-tight">Have a complex problem to solve?</p>
          <Button href="/contact" arrow>
            Start a Conversation
          </Button>
        </div>
      </section>
    </>
  );
}

import type { ProjectStatus } from "@/data/site";

export function StatusPill({ status, tone = "dark" }: { status: ProjectStatus; tone?: "dark" | "light" }) {
  const live = status !== "In development";
  const base =
    tone === "dark"
      ? live
        ? "bg-brand text-white"
        : "bg-white/10 text-white ring-1 ring-white/25"
      : live
        ? "bg-brand text-white"
        : "bg-navy/[0.06] text-navy ring-1 ring-navy/15";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${base}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${status === "Live" ? "bg-white animate-pulse" : live ? "bg-white" : tone === "dark" ? "bg-white/60" : "bg-navy/50"}`} />
      {status}
    </span>
  );
}

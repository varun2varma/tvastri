import Image from "next/image";
import type { ProjectVisual } from "@/data/site";

/**
 * Card / hero media for each project.
 * GarageST uses its real renders and real app screens. The other projects use typographic
 * title cards built from real project facts until approved photography / frames are supplied —
 * never stock imagery presented as real work.
 */
export const mediaTheme: Record<ProjectVisual, { surface: string; text: string; muted: string; accent: string }> = {
  garage: { surface: "bg-[#06121f]", text: "text-white", muted: "text-white/65", accent: "text-[#7fb2ff]" },
  studio: { surface: "bg-[#0b0b0d]", text: "text-white", muted: "text-white/60", accent: "text-[#e8c47a]" },
  film: { surface: "bg-black", text: "text-white", muted: "text-white/60", accent: "text-[#d9d2c3]" },
  realty: { surface: "bg-[#1F3D31]", text: "text-[#F7F2E8]", muted: "text-[#F7F2E8]/70", accent: "text-[#C9A96E]" },
  mockingbird: { surface: "bg-[#05070d]", text: "text-white", muted: "text-white/60", accent: "text-[#D8B878]" },
};

export function ProjectMedia({ variant, size = "card", priority = false }: { variant: ProjectVisual; size?: "card" | "hero"; priority?: boolean }) {
  const hero = size === "hero";

  if (variant === "garage") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_60%_20%,#16365c_0%,#06121f_62%)]">
        <div aria-hidden className="absolute left-1/2 top-0 h-[70%] w-[45%] -translate-x-1/2 bg-[linear-gradient(180deg,rgb(160_200_255/0.18),transparent)] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" />
        <Image
          src="https://garagest.tvastriinnovations.com/img/car-hero-photo.webp"
          alt="GarageST's sample vehicle, a silver sedan (illustrative image)"
          width={1466}
          height={760}
          priority={priority}
          sizes={hero ? "100vw" : "(min-width:1024px) 55vw, 100vw"}
          className={`absolute ${hero ? "left-[3%] top-[22%] w-[60%]" : "left-[-4%] top-[26%] w-[80%]"} h-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]`}
        />
        <Image
          src="/projects/garagest/screen-estimate.png"
          alt="GarageST estimate approval screen"
          width={508}
          height={1036}
          sizes="240px"
          className={`absolute ${hero ? "right-[20%] top-[10%] w-[17%]" : "right-[22%] top-[12%] w-[27%]"} h-auto rotate-[-4deg] drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]`}
        />
        <Image
          src="/projects/garagest/screen-trip.png"
          alt="GarageST live vehicle journey screen"
          width={508}
          height={1036}
          sizes="240px"
          className={`absolute ${hero ? "right-[4%] top-[18%] w-[17%]" : "right-[-2%] top-[22%] w-[27%]"} h-auto rotate-[5deg] drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]`}
        />
      </div>
    );
  }

  if (variant === "studio") {
    const pipeline = ["Shot plan", "Generate", "3D & animate", "Edit", "Voice & sound", "QC"];
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0b0b0d] p-6 sm:p-8">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(232_196_122/0.16),transparent_55%)]" />
        <p className="relative mt-9 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e8c47a]">Production pipeline</p>
        <ol className="relative grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-6">
          {pipeline.map((p, i) => (
            <li key={p} className="border-t border-white/20 pt-2">
              <span className="block text-[10px] font-semibold text-white/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-1 block text-[11px] font-medium leading-tight text-white/85">{p}</span>
            </li>
          ))}
        </ol>
        <p className={`relative font-semibold tracking-tight text-white ${hero ? "text-4xl sm:text-6xl" : "text-2xl sm:text-3xl"}`}>
          Story, engineered.
        </p>
      </div>
    );
  }

  if (variant === "film") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-black px-6 pt-10 text-center">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgb(120_100_70/0.35),transparent_60%)]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[11%] bg-[#050505]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[11%] bg-[#050505]" />
        <p className="relative text-[10px] font-medium uppercase tracking-[0.5em] text-white/45">A Telugu mystery-thriller</p>
        <p className={`relative mt-4 font-serif font-semibold uppercase leading-none tracking-[0.18em] text-[#ece6da] ${hero ? "text-5xl sm:text-7xl" : "text-3xl sm:text-4xl"}`}>
          The Last
          <br />
          Location
        </p>
        <p className="relative mt-5 max-w-xs font-serif text-sm italic text-white/60">Some places hold secrets that refuse to stay buried.</p>
        <p className="relative mt-6 text-[10px] uppercase tracking-[0.3em] text-white/35">44 shots · 120 s · 24 fps</p>
      </div>
    );
  }

  if (variant === "mockingbird") {
    // Mockingbird Entertainments' own palette: near-black, gold, condensed display type
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#05070d] px-6 pt-10 text-center">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_40%,rgb(216_184_120/0.22),transparent_55%)]" />
        <div aria-hidden className="absolute -left-10 top-1/2 h-[140%] w-24 -translate-y-1/2 rotate-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.06),transparent)]" />
        <p className="relative text-[10px] font-medium uppercase tracking-[0.4em] text-white/60">Film production house</p>
        <p
          className={`relative mt-3 uppercase leading-[0.9] text-[#D8B878] ${hero ? "text-[2.6rem] sm:text-7xl lg:text-8xl" : "text-[2.6rem] sm:text-6xl"}`}
          style={{ fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif", letterSpacing: "0.02em" }}
        >
          Mockingbird
        </p>
        <p className="relative mt-2 text-[11px] uppercase tracking-[0.5em] text-white/75">Entertainments</p>
        <p className="relative mt-6 text-[10px] uppercase tracking-[0.3em] text-white/40">Work · Services · Team · Journal</p>
      </div>
    );
  }

  // realty — Arudhra Realty's own brand palette (forest green, ivory, gold)
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1F3D31] p-6 sm:p-8">
      <div aria-hidden className="absolute inset-4 rounded-[1.25rem] border border-[#C9A96E]/35" />
      <p className="relative mt-9 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#C9A96E]">Client project · Digital experience</p>
      <div className="relative">
        <p className={`font-serif leading-none text-[#F7F2E8] ${hero ? "text-6xl sm:text-8xl" : "text-4xl sm:text-5xl"}`}>Arudhra</p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.45em] text-[#F7F2E8]/70">Realty</p>
      </div>
      <dl className="relative grid grid-cols-3 gap-3 border-t border-[#C9A96E]/30 pt-4 text-[#F7F2E8]">
        {[
          ["4", "Aerial 360° views"],
          ["4", "Interior rooms"],
          ["1", "Connected enquiry flow"],
        ].map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse">
            <dt className="text-[10px] leading-tight text-[#F7F2E8]/60">{l}</dt>
            <dd className="font-serif text-2xl text-[#C9A96E]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

# TVASTRI website

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Motion · React Three Fiber · Lenis

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | Purpose |
| --- | --- |
| `data/site.ts` | **All editable content** — nav, hero, solutions, process, case studies, metrics, tech stack, principles, footer. Entries marked `PLACEHOLDER` are not verified company claims. |
| `app/globals.css` | Locked brand tokens (Navy `#031C32`, Blue `#0068FD`, White) + Inter |
| `components/sections/` | One component per homepage section |
| `components/three/` | Hero 3D system: `Hero3DScene`, `TechnologyCore`, `TechnologyCube`, `FloatingNode`, `ConnectionLines`, `DataParticles`, `MouseInteraction`, `CameraController`; plus `ApproachScene` (scroll-driven chaos → structure) |
| `components/visuals/` | SVG art: solution icons, case-study placeholders, final-CTA portal, canvas wave field |
| `components/layout/` | Navbar, mobile menu, search, footer, smooth scroll |
| `public/brand/` | Logo artwork extracted unmodified from the Brand Guide |

## Before launch

- Replace every `PLACEHOLDER` in `data/site.ts` (stats, metrics, ecosystem logos, tech stack, case studies, social URLs, contact email).
- Swap `public/brand/*.png` for the original SVG/vector master of the logo (Brand Guide §8). The PNGs were extracted from the guide PDF and are raster.
- Contact and newsletter forms open the visitor's mail app (`mailto:`) — wire to a real endpoint when available.
- Case-study cards use brand illustrations; set `image` on an entry to use a photo.

## Notes

- The 3D scene pauses off-screen / in background tabs, lowers detail on mobile, and renders a single still frame for `prefers-reduced-motion`. Without WebGL a static fallback is shown.
- ESLint relaxes `react-hooks/immutability` for `components/three/**` only (R3F mutates three.js objects imperatively in `useFrame`).

## Flying 3D character

`components/character/` contains the scroll-driven flying TVASTRI character: spline flight path (`FlightPath.ts`),
flight physics (`CharacterFlightController.ts`), bone-chain hair springs (`HairPhysics.ts`), jacket/backpack motion
(`ClothMotion.ts`), hologram + trail (`HologramEffects.tsx`). The character is a 2.5D sprite built from your supplied turnaround art (`public/character/*.webp`, `SpriteCharacter.tsx`): views cross-fade with attitude, and the hair region is warped by the bone-chain spring simulation. A real rigged GLB placed at `public/models/tvastri-character.glb` (see `public/models/README.md`). Reduced-motion users get a static
anchored pose; mobile reduces physics and particles.

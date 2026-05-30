# WEST POINT AIRSOFT TEAM

Premium tactical web experience — Battlefield / Tarkov inspired UI for a modern US Army SF impression airsoft team.

**Motto:** DE OPPRESSO LIBER

## Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS** — Dark Tactical theme
- **GSAP** + **ScrollTrigger** — scroll reveals
- **Framer Motion** — UI animations
- **Three.js** + **React Three Fiber** + **Drei** — 3D Gunsmith & Operator builders

## Sections

1. Hero — cinematic intro, particles, CTA
2. About Team — SF impression standards
3. Equipment Database — 13 categories, full cards with galleries
4. Arsenal — 11 weapon platforms
5. 3D Arsenal Builder — modular attachments (procedural placeholder, GLB pending)
6. 3D Operator Builder — loadout visualization
7. Role Presets — Rifleman, Medic, RTO, Breacher, Sniper
8. Team Gallery
9. Recruitment form

## Quick Start

```bash
cd west-point-airsoft
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npm install -g vercel   # or use Vercel Git integration
vercel
```

Or connect the repo in [vercel.com](https://vercel.com) — framework is auto-detected.

## Asset Pipeline

```bash
npm run fetch-assets
```

Searches Wikimedia Commons for reference images and writes `public/images/cache/asset-manifest.json`.  
Place GLB/GLTF models in `public/models/` and set `modelStatus: "ready"` in data files.

## 3D Models (Pending)

All items are marked **3D PENDING** until GLB assets are added. Search:

- [Sketchfab](https://sketchfab.com) (filter: downloadable)
- [CGTrader](https://www.cgtrader.com)
- [Polycam](https://poly.cam)

## Project Structure

```
src/
  app/           # layout, page, globals
  components/    # sections, builders, three, ui
  data/          # equipment, weapons, presets
  hooks/         # Lenis smooth scroll, GSAP
  lib/           # constants, utils
  types/         # TypeScript interfaces
public/
  models/        # GLB/GLTF (add here)
  images/        # local assets
scripts/
  fetch-assets.mjs
```

## License

Fan / team site. Manufacturer trademarks belong to their owners. Images from Wikimedia Commons & Unsplash where noted.

# LatPax

**Open a pack. Build something great.**

LatPax is a storefront for six collectible "packs" of premium design & dev
resources — Adobe (PSD/AI templates), Dev (website source code), Social
(social-media templates), UI/UX (Figma kits), Video (motion assets) and
Consultant (strategy playbooks). Each pack carries its own colour drawn from a
bold, red-led palette.

This is a React (Vite) port of a Webflow template, rebranded to LatPax. The
original design, layout and GSAP animations are preserved; only the copy, the
product imagery (the six pack mockups in `/public`) and the branding were
changed.

## Stack
- **React 19 + Vite** with **react-router-dom** (one route per source page)
- **GSAP** (ScrollTrigger, Draggable, Flip, InertiaPlugin, SplitText) — the
  reference's scroll-reveal, gooey blob-button, nav Flip menu and product-wheel
  interactions, run verbatim after mount
- **lottie-web** for the footer wave animation
- **jQuery** (a few of the original interaction scripts depend on it)
- Styling comes entirely from the reference stylesheets in `src/styles` plus
  `overrides.css`. **No inline CSS** — inline `style=""` attributes were moved to
  utility classes.

## Structure
- `src/components/` — shared `Nav`, `Footer`, `Layout`, `BlobButton`,
  `LottieWave`, `GooFilter`
- `src/pages/` — one component per page (`Index`, `Home01`, `About`, `ShopAll`,
  `Product`, `Reviews`, `Faq`, `Checkout`, …)
- `src/scripts/` — the reference's embedded animation scripts, kept verbatim:
  `sharedScripts.js` (site-wide) + `pages/*.js` (per-page)
- `src/lib/` — `gsapBootstrap.js` (exposes GSAP/jQuery + a Webflow shim as
  globals) and `useWebflowPage.js` (runs the scripts after each route mounts)
- `src/data/packs.js` — the six packs (name, colour, price, contents, image)

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

> StrictMode is intentionally omitted (see `src/main.jsx`): the ported scripts
> mutate the DOM imperatively and are not idempotent.

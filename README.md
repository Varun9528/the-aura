# THE AURA — Women's Fashion Boutique

*Where Elegance Finds Its Form.*

A curated luxury women's fashion boutique showcase built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Routes

- `/` — Main boutique landing showcase featuring the editorial hero, 8 asymmetric collection chapters, 24 curated demonstration garments with category filtering & search, full-screen garment detail overlay with zoomable studio gallery, Saved Lookbook drawer, Signature Edit, Our Story, and boutique footer.
- `/social` — Compact official social hub (`CONNECT WITH THE AURA.`) with configurable channels managed in `src/data/socialLinks.ts` and route-specific Open Graph / WhatsApp metadata prerendered via `vite.config.ts`.

## Categories

- Dresses
- Sarees
- Ethnic Wear
- Western Wear
- Co-ord Sets
- Kurtis
- Party Wear
- Festive Edit

## Configuring Social Links

Open `src/data/socialLinks.ts` and populate a platform's `url` and set `enabled: true` to activate it on `/social`. Unconfigured links remain safely disabled (`aria-disabled="true"`).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

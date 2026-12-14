# Grace Home — Front End

Next.js (App Router) + TypeScript + Tailwind CSS v4 implementation of the
Figma designs in `designs/hero_pages.fig` and `designs/admin_pages.fig`.
See `IMPLEMENTATION_PLAN.md` for the full plan and `designs/exports/SPEC.md`
for design values (provisional until Figma exports are supplied).

## Run

```bash
npm install   # NOTE: if NODE_ENV=production is set, use --include=dev
npm run dev   # http://localhost:3000
npm run build && npm run start
npm run lint
```

## Routes

| Route | Screen | Source frame |
|---|---|---|
| `/` | Landing hero + signature-meal showcase (4 selectable states) | hero H2, H4–H8 |
| `/admin/meals` | Meal Management: KPI stats, search/filter/sort, meal grid, live/paused toggles, delete | admin A1 |
| `/admin/meals/new` | Add New Meal: validated form + live preview card, publish → list | admin A2 |
| `/admin/kitchen` | Kitchen orders: status filters, advance pending→preparing→ready→done, summary rail | admin A3 |

## Architecture

- `src/app/` — routes; `src/components/{ui,layout,home,admin}/` — components
- `src/lib/types.ts` — `Meal`, `Order`, `Stat` models
- `src/lib/data/repository.ts` — data interface (the backend-swap seam)
- `src/lib/data/mock.ts` + `mock-repository.ts` — in-memory mock adapter
- `src/lib/admin-store.tsx` — admin state (meals/orders/toast) across admin pages
- **Swap mock → API:** implement `MealRepository`/`OrderRepository` with
  `fetch()` and export it from `mock-repository.ts`'s place — no UI changes.

## Assets

Originals extracted from the `.fig` ZIPs live in
`assets/source/fig-extracted/`; optimised, deduplicated, semantically-named
copies in `public/images/`; mapping in `assets/MANIFEST.json`.
Re-extract with `scripts/extract-fig-assets.sh`.

## Known gaps

No footer/auth/dashboard/mobile-admin frames exist in the design files.
Exact copy/fonts await per-frame Figma exports (Phase 0 in the plan).
Confirm photo licences before public launch.

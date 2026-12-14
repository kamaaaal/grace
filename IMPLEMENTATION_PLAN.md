# Grace Home — Design Implementation Plan

> Source designs: `designs/hero_pages.fig` (13 MB) + `designs/admin_pages.fig` (1.2 MB)
> Stack (confirmed): **Next.js (App Router) + TypeScript + Tailwind CSS**
> Scope (confirmed): **Both files, full scope — responsive UI + typed mock data behind a data layer, no backend yet**
> Repo state at planning time: greenfield. `front_end/` contains only `designs/` and `.commandcode/` — no app scaffold exists yet.

---

## 0. Ground truth discovered during planning (read this first)

### 0.1 What a `.fig` file actually is
Both files are ZIP archives:
```
canvas.fig      Kiwi-binary scene graph ("fig-kiwij" header)
thumbnail.png   400px-wide composite preview of the whole canvas
meta.json       canvas background (#1e1e1e) + render_coordinates of the canvas
images/<hash>   embedded raster images (PNG, extensionless filenames)
```
- Hero: canvas render area 7714×3600, thumbnail 400×187, **17 embedded images**
- Admin: canvas render area 3904×1226, thumbnail 400×126, **6 embedded images**

### 0.2 Blocker — `canvas.fig` cannot be parsed for text/fonts/geometry
`canvas.fig` uses Figma's Kiwi binary encoding with a **private, undocumented schema**.
Verified experimentally: raw-byte scan finds **zero** occurrences of any readable
word (`kerala`, `meal`, `font`, `text`…), and `strings` output is pure gibberish.
Decoding the scene graph (frame names, layer positions, copy, font names/sizes,
exact colors) is therefore **not possible from the file alone** — the generic
`kiwi-schema` npm package is useless without Figma's schema definition.

**Consequence for the plan:** Phase 0 includes a mandatory design-verification
step (Figma export). Everything inferred below from the 400px thumbnails is
labelled *provisional* and must be confirmed against per-frame exports before
 pixel-perfect work begins. Layout-level structure (screens, composition,
palette, imagery) is legible from thumbnails; small copy is not.

### 0.3 Palette sampled from thumbnails (provisional tokens)
| Token | Hex (sampled) | Used for |
|---|---|---|
| `cream` | `#F6F0E4` | Hero background, admin main background |
| `cream-light` | `#FBF8F0` / `#FDF7EB` | Card image wells, subtle panels |
| `forest` | `#173C2D` | Admin sidebar, primary CTAs, hero headings |
| `forest-deep` | `#0D3425` | Sidebar gradient/shadow end |
| `olive-tan` | `#827053` | Accent text, decorative curve/shadow |
| `sand` | `#D5C3A7` | Decorative arcs, dividers |
| `taupe-panel` | ~`#54463C` (eyeballed — sample from export) | Right detail panel in meal showcase |
| `mint-tint` | `#E7F6EA` | Active/success badge backgrounds |
| `white` | `#FFFFFF` | Admin cards/forms |
| Status amber/red-brown | sample from export | Price badges, pending/warning states |

### 0.4 Typography (provisional — verify in Phase 0)
- Display/headings (landing headline, `KERALA MEAL`): elegant high-contrast
  **serif** — candidates: Fraunces / Playfair Display.
- UI/body (admin, buttons, card text): clean grotesque sans — candidate: Inter.
Phase 0 must confirm actual font family + weights from Figma; tokens are
structured so a font swap is a one-line change (`next/font/google`).

---

## 1. Screen inventory → route/component map

### 1.1 `hero_pages.fig` — public site (8 frames visible in thumbnail)

| # | Frame (as seen) | Interpretation | Route / component |
|---|---|---|---|
| H1 | Blank cream frame, soft olive radial shadow bottom-centre | Background/texture study or empty frame — **confirm & likely ignore** | CSS gradient/mesh, no page |
| H2 | Landing hero: top nav (logo left, links, CTA), eyebrow, large serif headline, subcopy, dark-green pill CTA + secondary action, huge oval thali photo, dark-green curved shape at right edge with small circular dish inset | **Home page hero** | `/` → `SiteHeader` + `HeroSection` |
| H3 | Blank cream frame | Empty/divider — confirm & likely ignore | — |
| H4 | `KERALA MEAL`: circular thali left, big green display type, pill button, dark taupe stacked panel at right, bottom row of 4 mini circular thumbs + labels, 1st thumb selected (dark-green card) | **Meal showcase — Kerala state** | `/` → `MealShowcase` (state: kerala) |
| H5 | Same layout, 2nd thumb selected, title reads like `THAI MEAL` | Showcase state: thai | `MealShowcase` (state: thai) |
| H6 | Same layout, 3rd thumb selected, title like `CHICKEN … MEAL` | Showcase state: chicken | `MealShowcase` (state: chicken) |
| H7 | Same layout, 4th thumb selected, `KERALA MEAL` again | Showcase state 4 (verify distinct meal vs. duplicate) | `MealShowcase` (state: meal-4) |
| H8 | Taller variant of H4/H7 with more text under title | Likely a **mobile/portrait frame** or expanded detail state — verify | Responsive variant of `MealShowcase` |

Key insight: H4–H8 are almost certainly **one interactive showcase component
with 4 selectable states**, not 5 separate pages. Selecting a thumbnail swaps
the big circular image, title, copy, right panel, and selected-thumb highlight.

### 1.2 `admin_pages.fig` — admin app (3 frames)

| # | Frame | Route / components |
|---|---|---|
| A1 | **Meal Management**: dark-green sidebar (logo, nav, user card bottom), cream main, title + subtitle, `+ ADD MEAL` button, 4 KPI stat cards, filter tabs + search/sort, 3-col meal-card grid (2 rows visible), badges, prices, toggles, one greyscale/disabled card | `/admin/meals` → `AdminSidebar`, `StatCard`, `MealCard`, `FilterTabs`, `Toggle` |
| A2 | **Add New Meal**: same sidebar; left white form card (title, category pill/select, price, description, ingredients/tags, veg/dietary toggle, image upload, Cancel + Publish CTA); right `LIVE PREVIEW` card mirroring a meal card | `/admin/meals/new` → `MealForm`, `LivePreviewCard` |
| A3 | **Kitchen (orders?)**: same sidebar; title + subtitle + add button, status filter pills, stacked order cards (order id, time, status dot, item lines, qty/price, action button whose colour changes by state), right summary rail | `/admin/kitchen` → `OrderCard`, `KitchenSummary` |

Not present in either file (out of scope until frames supplied): site footer,
meal detail page, login/auth, dashboard home, orders list page, mobile frames
for admin, empty/loading/error states. Sidebar items without frames get
disabled/placeholder treatment only — see §7 open questions.

### 1.3 Embedded image assets (already extracted & catalogued)

Hero (17): large 1536×1024 top-down thali plates (×5), oval hero plate
1774×887 (`2a01c0de…`, clearly the H2 hero image), fried fish on banana leaf,
cinnamon sticks (626×471 + duplicate 313×236), sliced red onions 505×361,
green chilli (370×370 + 740×740), and several 384×256 downscaled duplicates
of the plates.

Admin (6): chicken-curry bowl + fish-fry plate (400×400 lifestyle shots),
4 thali plates at 320×214.

Duplicates exist at multiple resolutions — Phase 0 dedupes by perceptual
hash/size and keeps the largest source per unique photo.

---

## 2. Architecture

```
front_end/
├── app/
│   ├── layout.tsx                  # fonts, tokens, providers
│   ├── page.tsx                    # H2 hero + H4–H8 showcase sections
│   ├── globals.css                 # Tailwind + design tokens (@theme)
│   └── admin/
│       ├── layout.tsx              # AdminSidebar shell
│       ├── meals/page.tsx          # A1 Meal Management
│       ├── meals/new/page.tsx      # A2 Add New Meal
│       └── kitchen/page.tsx        # A3 Kitchen/orders
├── components/
│   ├── layout/  SiteHeader.tsx, SiteFooter.tsx (footer: Phase 0 confirm)
│   ├── home/    HeroSection.tsx, MealShowcase.tsx, MealThumb.tsx
│   ├── admin/   AdminSidebar.tsx, StatCard.tsx, MealGridCard.tsx,
│   │            MealForm.tsx, LivePreviewCard.tsx, OrderCard.tsx,
│   │            KitchenSummary.tsx
│   └── ui/      Button.tsx, Badge.tsx, Toggle.tsx, Input.tsx, Select.tsx,
│                Textarea.tsx, Tabs.tsx(=FilterPills), Card.tsx, Toast.tsx, Modal.tsx
├── lib/
│   ├── types.ts                    # Meal, Order, MealStatus…
│   ├── data/
│   │   ├── repository.ts           # interfaces (backend-swap seam)
│   │   └── mock.ts                 # in-memory mock data + adapter
│   └── utils.ts                    # cn(), formatPrice, time-ago…
├── public/images/                  # optimised, semantically-named assets
├── assets/source/fig-extracted/    # untouched originals from .fig zips
└── scripts/extract-fig-assets.sh   # reproducible unzip + dedupe + rename
```

Decisions:
- **App Router, Server Components by default**; interactive islands
  (`MealShowcase`, admin pages, form) are Client Components with state
  local to the page/component — no global store needed for mock phase.
  A thin `repository.ts` interface (`listMeals`, `createMeal`, `listOrders`,
  `advanceOrderStatus`) is the seam where real `fetch()` calls replace mocks.
- **Tailwind** with design tokens in `globals.css` (`@theme` in v4 / config
  in v3 — pin whichever is current at scaffold time). No CSS-in-JS.
- **Icons:** `lucide-react` only. No emoji-as-icon anywhere.
- **Images:** `next/image` everywhere; serve optimised WebP/AVIF; the
  extracted PNGs are sources, never shipped raw at full size.
- **Dependencies kept minimal:** next, react, tailwindcss, lucide-react, clsx.
  Form validation with plain controlled state + zod only if needed.

---

## 3. Data model (mock-first, backend-ready)

```ts
type MealStatus = 'active' | 'inactive';
interface Meal {
  id: string; slug: string;
  name: string;
  category: 'kerala' | 'thai' | 'chicken' | 'combo'; // extend from exports
  price: number; durationMins: number;
  description: string;
  image: string;                 // /images/… path
  badges: string[];              // e.g. veg, spicy, chef-special
  status: MealStatus; isVeg?: boolean;
  tags: string[]; ingredients: string[];
}
type OrderStatus = 'pending' | 'preparing' | 'ready' | 'done';
interface Order {
  id: string; label: string;     // e.g. customer/table ref as designed
  items: { name: string; qty: number; price: number }[];
  total: number; status: OrderStatus;
  placedAt: string; note?: string;
}
interface Stat { label: string; value: number; delta?: string }
```
Mock seed data mirrors what A1's KPI cards and grid imply (a handful of
meals incl. one inactive/greyscale, 4 orders — one per status) so every
visual state in the frames is reproducible before any backend exists.

---

## 4. Component / interaction specification

### 4.1 Public home (`/`)
- **SiteHeader** — logo left, nav links centre/right, CTA button; sticky with
  cream backdrop blur on scroll; mobile hamburger → slide-down menu.
- **HeroSection (H2)** — centred eyebrow + serif H1 + subcopy + dual CTA;
  large oval thali image bleeding to bottom edge; dark-green curved shape
  anchored right with circular dish inset; decorative ingredient cutouts
  (chilli/cinnamon/onion) as absolutely-positioned accents if exports confirm.
- **MealShowcase (H4–H8)** — the centrepiece interaction:
  - State = selected meal (4 states). Selecting swaps: big circular plate
    image, display title, description, pill CTA, right taupe detail panel
    (stacked rows — contents confirmed in Phase 0, likely price/serves/items).
  - Bottom thumb row: circular mini plates + labels; selected thumb gets the
    dark-green vertical highlight card seen in frames.
  - Prev/next chevrons + keyboard ←/→; `aria-selected` tabs semantics;
    image crossfade/slide micro-transition (CSS only).
- **Footer** — not in frames; minimal brand/footer only after Phase 0 confirms
  whether one exists elsewhere in the files. Do not invent marketing sections.

### 4.2 Admin shell
- **AdminSidebar** — fixed dark-green column: logo/brand, nav items
  (active = gold/olive pill), bottom user/profile card. Collapses:
  ≥1024px full sidebar → <1024px top bar + drawer.
- Cream main region, max-width container, consistent header pattern
  (title + subtitle left, primary action right) reused by all 3 admin pages.

### 4.3 A1 — Meal Management (`/admin/meals`)
- 4 `StatCard`s (values computed from mock meals/orders).
- `FilterPills` (All / Active / Inactive / … per export) + search input +
  sort select — all functional over mock data.
- `MealGridCard`: image well (cream), status badge TL, price badge TR,
  name, price/duration, 2-line description clamp, footer actions
  (edit, delete) + `Toggle` for active/inactive; inactive card renders
  greyscale image (as in frame). Delete → confirm `Modal`.
- `+ ADD MEAL` → navigates to `/admin/meals/new`.

### 4.4 A2 — Add New Meal (`/admin/meals/new`)
- Controlled `MealForm`: name, category (select/pills), price, duration,
  description, ingredients/tags repeater, dietary toggle, image upload
  (file input → `URL.createObjectURL` preview; no real upload in mock phase).
- `LivePreviewCard` updates on every keystroke (name, price, badges, image).
- Validation: required name/price, inline errors; Publish → adds meal via
  repository, toast confirmation, redirect to `/admin/meals` where the new
  card appears. Cancel → back to list. Reuse same form for a future
  `/admin/meals/[id]/edit` (not framed — only if Phase 0 confirms).

### 4.5 A3 — Kitchen (`/admin/kitchen`)
- Status `FilterPills` (All / Pending / Preparing / Ready / Done).
- `OrderCard` list: id, time, coloured status dot, item lines, qty/total;
  action button advances status (`Start prep → Mark ready → Complete`),
  button colour follows state (green/brown/neutral as seen in frame).
- `KitchenSummary` rail: counts per status + totals, updates live as
  orders advance (all client state over mock adapter).

---

## 5. Responsive behaviour (no mobile frames exist — derived, then verified)

| Area | ≥1280 | 768–1279 | <768 |
|---|---|---|---|
| Hero | oval image ~70% width, curve right | image 90%, curve shrinks | stacked text→image, curve hidden/minimal |
| Showcase | image \| title \| panel 3-zone | image+title top, panel below | image top, title, horizontally-scrollable thumb row |
| Admin sidebar | full | icons-only rail | top bar + drawer |
| KPI stats | 4-up | 2-up | 1-up |
| Meal grid | 3-up | 2-up | 1-up |
| Add-meal | form \| preview | form \| preview (narrower) | stacked, preview after form |
| Kitchen | list \| summary rail | list \| summary below | stacked |

H8 (tall frame) is tested against this table first — if it *is* a designed
mobile frame, it overrides the derived mobile showcase layout.

---

## 6. Implementation phases (each ends with a verifiable checkpoint)

### Phase 0 — Design verification & asset pipeline  ⛔ gate before pixel work
1. Export **every frame** from Figma at ≥2× PNG (and PDF): hero ×8, admin ×3.
   Drop into `designs/exports/`. If a Figma link/API token is available,
   prefer programmatic per-frame export; manual export is acceptable fallback.
2. From exports, record the **design spec sheet** (`designs/exports/SPEC.md`):
   exact copy per screen, font families/weights/sizes, hex colours (replace
   §0.3 samples), spacing/radius/shadow, showcase right-panel contents,
   admin filter/stat labels, kitchen order labels, and verdicts on:
   H1/H3 blank frames, H8 = mobile?, H7 = distinct meal?, footer existence.
3. Promote extracted images: dedupe (perceptual hash), rename semantically
   (`hero-thali-oval.png`, `meal-kerala-1.png`, `ingredient-chilli.png`,
   `admin-curry-bowl.png`…), copy originals → `assets/source/fig-extracted/`,
   optimised → `public/images/`, mapping table in `assets/MANIFEST.md`.
   Script it: `scripts/extract-fig-assets.sh` (unzip → list → dedupe report).
4. **Checkpoint:** SPEC.md reviewed; every frame in §1 has a confirmed
   route; no provisional token remains unverified.

### Phase 1 — Scaffold
`create-next-app` (TS, App Router, Tailwind, ESLint) into `front_end/`;
fonts via `next/font`; tokens in `globals.css`; `lib/utils.ts`;
README with run instructions. **Checkpoint:** `npm run build` green on a
blank shell with header/sidebar placeholders.

### Phase 2 — Data layer + UI primitives
`lib/types.ts`, `lib/data/mock.ts`, `lib/data/repository.ts`;
`components/ui/*` (Button, Badge, Toggle, inputs, FilterPills, Card,
Toast, Modal). **Checkpoint:** Storybook-less visual check page (dev-only
route) renders all primitives in all states; filters/toggles show mock
interactions.

### Phase 3 — Public home
SiteHeader, HeroSection (H2), MealShowcase (H4–H8 states) with mock meals.
**Checkpoint:** desktop+mobile screenshots vs Phase-0 exports; showcase
keyboard/tab interaction works; Lighthouse a11y ≥95 on `/`.

### Phase 4 — Admin shell + Meal Management (A1)
Admin layout/sidebar, stats, filters/search/sort, meal grid, toggles,
delete modal. **Checkpoint:** filter/search/toggle/delete all mutate mock
state correctly; greyscale inactive state matches frame.

### Phase 5 — Add New Meal (A2)
MealForm + LivePreviewCard + validation + publish→redirect+toast flow.
**Checkpoint:** e2e: create meal → appears in A1 grid → toggle → reflects.

### Phase 6 — Kitchen (A3)
Order list, status filters, advance-status actions, summary rail.
**Checkpoint:** full lifecycle pending→done drives summary counts.

### Phase 7 — Polish & QA
Responsive pass per §5, focus-visible states, `prefers-reduced-motion`,
SEO metadata, image `sizes`/blur placeholders, 404 page.
**Checkpoint:** Playwright e2e (showcase switch, admin CRUD-lite, kitchen
flow) + visual-regression screenshots (Playwright snapshots vs exports at
1440 and 390 widths) + `lint`/`typecheck`/`build` all green.

### Phase 8 — Handoff
README (architecture, how to swap mock→API via `repository.ts`, asset
pipeline), final asset manifest, known-gaps list (§7). **Checkpoint:**
fresh-clone `npm install && npm run dev` works from README alone.

---

## 7. Risks, unknowns & open questions

| # | Risk / unknown | Mitigation |
|---|---|---|
| R1 | `canvas.fig` is unparseable Kiwi; copy/fonts/geometry unknown until export | Phase 0 gate; never pixel-work from 400px thumbnails |
| R2 | H4–H8 may be separate pages/detail views, not showcase states | SPEC.md verdict; component designed so states↔routes swap is cheap |
| R3 | No mobile/footer/auth/dashboard frames | Derived responsive rules (§5); placeholder nav only; get frames if wanted |
| R4 | Embedded photos may be stock/AI with unclear licence | Confirm rights before public launch; keep manifest of sources |
| R5 | Duplicate/low-res image variants | Dedupe in Phase 0; ship largest source via `next/image` |
| R6 | Admin “Kitchen” title/labels illegible at 400px | Confirm from export; rename route component only |

**Questions for the owner (needed at Phase 0):**
1. Figma link or per-frame PNG/PDF exports — and any mobile frames?
2. Brand name/logo assets; exact font names if not default Figma fonts?
3. Final copy/prices for the 4 showcase meals and admin seed data?
4. Is `/admin/kitchen` orders, kitchen display, or both? Any login needed?
5. Backend/API planned later? (base URL + auth method — only affects the
   `repository.ts` implementation, not the UI phases.)

---

## 8. Acceptance criteria (definition of done)

- Every frame in §1 maps to a route/component and is visually verified
  against its Phase-0 export at desktop + mobile widths.
- All interactions in §4 work on mock data: showcase switching, header
  menu, admin filter/search/sort/toggle/delete, add-meal live preview +
  publish flow, kitchen status lifecycle — fully keyboard-operable.
- `npm run build`, typecheck, lint, and Playwright e2e pass; no console
  errors; images optimised (no multi-MB PNGs served raw).
- Mock→API swap requires changing only `lib/data/repository.ts`.
- README + asset manifest complete; provisional tokens (§0.3/0.4) fully
  replaced by verified values from SPEC.md.


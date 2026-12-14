# Design SPEC — provisional (Phase 0 verification pending)

> **Status: PROVISIONAL.** No per-frame Figma exports were supplied. Everything
> below was read from the 400px `thumbnail.png` composites + embedded images
> inside the `.fig` ZIPs. `canvas.fig` is Kiwi-encoded with Figma's private
> schema — verified experimentally to contain zero readable strings — so exact
> copy, font names/sizes, and spacing CANNOT be extracted from the file alone.
>
> **To finalise:** export every frame from Figma at ≥2× PNG into this folder,
> then replace each "provisional" value below with the verified one.

## Palette (sampled from thumbnails — verify hex from export)
- cream `#F6F0E4` · cream-light `#FBF8F0` · forest `#173C2D` · forest-deep `#0D3425`
- olive `#827053` · sand `#D5C3A7` · taupe panel ~`#54463C` · mint tint `#E7F6EA`

## Typography (provisional)
- Display: high-contrast serif → implemented as Fraunces (confirm family/weights)
- UI/body: grotesque sans → implemented as Inter (confirm family/weights)

## Hero frames (hero_pages.fig — 8 frames on canvas)
- H1/H3: blank cream frames — likely background studies; ignored (CSS radial).
- H2: landing hero — nav, serif headline, pill CTAs, huge oval thali,
  dark-green right curve + circular inset → `/` HeroSection. ✅ built
- H4–H7: meal showcase states (Kerala / Thai / Chicken / 4th — titles partly
  legible) → single `MealShowcase` with 4 selectable states. ✅ built
  - VERIFY: H7 distinct meal or duplicate? right taupe panel contents?
- H8: taller frame — likely mobile variant of showcase.
  - VERIFY: adopt as mobile layout if confirmed.

## Admin frames (admin_pages.fig — 3 frames)
- A1 Meal Management → `/admin/meals` ✅ built
- A2 Add New Meal (form + LIVE PREVIEW) → `/admin/meals/new` ✅ built
- A3 Kitchen (order cards + summary rail) → `/admin/kitchen` ✅ built
  - VERIFY: exact order labels, stat labels, filter names.

## Not in files (built minimally / gaps)
Footer, auth/login, dashboard, meal detail, mobile admin frames — none exist
in the supplied `.fig` files. Footer built as minimal brand block; rest deferred.

## Open owner questions (Phase 0 gate)
1. Figma link or per-frame PNG/PDF exports (incl. any mobile frames)?
2. Brand/logo assets + exact font names?
3. Final copy/prices for showcase meals + admin seed data?
4. Kitchen = orders or KDS? Login required?
5. Backend planned? (only affects `src/lib/data/repository.ts`)

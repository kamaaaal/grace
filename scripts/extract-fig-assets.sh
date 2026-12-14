#!/usr/bin/env sh
# Extract embedded images from .fig design files (ZIP archives).
# Originals land in assets/source/fig-extracted/; optimised copies in public/images/
# (rename/dedupe mapping lives in assets/MANIFEST.json — see IMPLEMENTATION_PLAN.md Phase 0).
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$ROOT/assets/source/fig-extracted" "$ROOT/public/images"
for fig in hero_pages admin_pages; do
  echo "== $fig =="
  unzip -o -q "$ROOT/designs/$fig.fig" -d "$TMP/$fig"
  cat "$TMP/$fig/meta.json" || true
  cp "$TMP/$fig/thumbnail.png" "$ROOT/assets/source/fig-extracted/${fig}_thumbnail.png" 2>/dev/null || true
  for img in "$TMP/$fig/images/"*; do
    [ -f "$img" ] || continue
    cp "$img" "$ROOT/assets/source/fig-extracted/${fig}_$(basename "$img").png"
    echo "  $(basename "$img")"
  done
done
echo "Done. Originals in assets/source/fig-extracted/ — promote optimised, renamed copies to public/images/ (see assets/MANIFEST.json)."

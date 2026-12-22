#!/usr/bin/env bash
# Renders the SIMON. brand assets into public/ using headless Chrome.
# Usage: bash brand/render.sh   (needs Google Chrome + internet for Google Fonts)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$ROOT/public"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

shot() { # shot <html> <width> <height> <out.png>
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=6000 --window-size="$2,$3" \
    --screenshot="$4" "file://$ROOT/brand/$1" >/dev/null 2>&1
}

shot og.html 1200 630 "$OUT/og-image.png"
shot icon.html 512 512 "$TMP/icon-512.png"

cp "$TMP/icon-512.png" "$OUT/logo512.png"
sips -z 192 192 "$TMP/icon-512.png" --out "$OUT/logo192.png" >/dev/null
sips -z 180 180 "$TMP/icon-512.png" --out "$OUT/apple-touch-icon.png" >/dev/null
sips -z 48 48 "$TMP/icon-512.png" --out "$OUT/favicon-48.png" >/dev/null
sips -z 32 32 "$TMP/icon-512.png" --out "$TMP/icon-32.png" >/dev/null
sips -s format ico "$TMP/icon-32.png" --out "$OUT/favicon.ico" >/dev/null

echo "Rendered brand assets into public/"

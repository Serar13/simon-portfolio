#!/usr/bin/env bash
# Capture the booted iOS simulator screen as a portfolio-ready WebP.
# Clean status bar (9:41, full battery/signal), resized to 780px wide.
#
# Usage: bash tools/sim-shot.sh <out.webp> [simulator-udid]
set -euo pipefail

OUT="$1"
UDID="${2:-booted}"
TMP="$(mktemp -t simshot).png"

xcrun simctl status_bar "$UDID" override \
  --time "9:41" --batteryState charged --batteryLevel 100 \
  --cellularMode active --cellularBars 4 --wifiMode active --wifiBars 3 \
  --dataNetwork wifi >/dev/null 2>&1 || true
sleep 0.6

xcrun simctl io "$UDID" screenshot --type=png "$TMP" >/dev/null 2>&1
mkdir -p "$(dirname "$OUT")"
cwebp -quiet -q 84 -m 6 -resize 780 0 "$TMP" -o "$OUT"
rm -f "$TMP"
echo "saved $OUT ($(ls -lh "$OUT" | awk '{print $5}'))"

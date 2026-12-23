#!/bin/zsh
# Regenerates the optimized images in src/assets/img from the originals in
# assets-src. Requires macOS `sips`, plus `cwebp` and `avifenc`
# (brew install webp libavif). Output: <name>-<width>.webp and .avif.
#
# To add an image: put the original in assets-src, add a line below, run this
# script, and add the image's intrinsic size to src/content/media.js.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=assets-src
OUT=src/assets/img
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

# encode <source file> <output name> <width...>
encode() {
  local file=$1 name=$2; shift 2
  for w in "$@"; do
    cwebp -quiet -q 80 -resize "$w" 0 "$file" -o "$OUT/$name-$w.webp"
    sips -s format png --resampleWidth "$w" "$file" --out "$TMP/$name.png" >/dev/null
    avifenc -q 55 -s 6 "$TMP/$name.png" "$OUT/$name-$w.avif" >/dev/null
  done
}

# crop43 <source> <name> <y offset>: 1080x810 (4:3) crop of a 1080px square.
# sips treats an offset of 0 as "centre", so the smallest top offset is 1.
crop43() {
  sips -c 810 1080 --cropOffset "$3" 1 "$SRC/$1" --out "$TMP/$2.png" >/dev/null
  echo "$TMP/$2.png"
}

# Product screens, captured from each app running locally with demo data.
for n in clock route pool report overview editor; do
  encode "$SRC/poolshark-$n.jpg" "poolshark-$n" 800 480
done
for n in planner-phone buffs-phone guild-phone; do
  encode "$SRC/rosterboss-$n.jpg" "rosterboss-$n" 800 480
done
encode "$SRC/rosterboss-planner.jpg" rosterboss-planner 2400 1400 800

# ProfilerV2 is cropped below its header (it shows a personal email address).
encode "$(crop43 profilerv2.png profilerv2 120)" profilerv2 1080 640
encode "$(crop43 rosterrecap.png rosterrecap 1)" rosterrecap 1080 640
encode "$(crop43 mash-elite.png mash-elite 1)" mash-elite 1080 640
encode "$SRC/portrait.jpg" portrait 1120 640

echo "Wrote $(ls "$OUT" | wc -l | tr -d ' ') files to $OUT"

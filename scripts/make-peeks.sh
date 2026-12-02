#!/usr/bin/env bash
# Builds the short looping preview clips shown in the Software list's hover peek.
# Usage: bash scripts/make-peeks.sh   (needs ffmpeg on PATH)
set -euo pipefail
cd "$(dirname "$0")/../public/assets"
W=800; H=500; D=2.4; X=0.6; FPS=30; BG=0xF0F0EE

# Each image holds still, fitted whole inside the 16:10 frame (letterboxed in page grey);
# only the change between images is animated. The first image is appended again at the
# end so the loop seam is invisible.
build() {
  local out=$1; shift
  set -- "$@" "$1"
  local n=$# inputs=() fg="" i=0
  for img in "$@"; do
    inputs+=(-loop 1 -t "$D" -framerate "$FPS" -i "$img")
    fg+="[$i:v]scale=$W:$H:force_original_aspect_ratio=decrease,pad=$W:$H:(ow-iw)/2:(oh-ih)/2:color=$BG,setsar=1,format=yuv420p,fps=$FPS[v$i];"
    i=$((i+1))
  done
  local prev="v0" off
  for ((k=1; k<n; k++)); do
    off=$(awk -v k=$k -v d=$D -v x=$X 'BEGIN{printf "%.3f", k*(d-x)}')
    fg+="[$prev][v$k]xfade=transition=fade:duration=$X:offset=$off[x$k];"
    prev="x$k"
  done
  # stop exactly when the repeated first image is fully in, so frame 0 == last frame
  fg+="[$prev]trim=duration=$(awk -v n=$n -v d=$D -v x=$X 'BEGIN{printf "%.3f", (n-1)*(d-x)}')[out]"
  ffmpeg -y -loglevel error "${inputs[@]}" -filter_complex "$fg" -map "[out]" \
    -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an "peek/$out.mp4"
  ffmpeg -y -loglevel error -i "peek/$out.mp4" -frames:v 1 -q:v 3 "peek/$out.jpg"
}

build carlot    carlot-app.jpg carlot-live.jpg carlot-site.jpg carlot-g63.jpg carlot-prado.jpg
build buybox    buybox-screens.jpg buybox-logo.jpg buybox-colour.jpg buybox-type.jpg
build soundturf st-dj.jpg st-phones.jpg st-crowd.jpg st-add.jpg st-site.jpg
ls -la peek

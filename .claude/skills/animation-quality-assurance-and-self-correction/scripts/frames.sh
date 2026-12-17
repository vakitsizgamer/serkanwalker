#!/usr/bin/env bash
# Pull frames from a RENDERED video (not from the state functions) and tile them into a contact sheet.
#   frames.sh <video.mp4> <outdir> <t1> [t2 ...]          one frame per time (seconds, video clock)
#   frames.sh <video.mp4> <outdir> --strip <t> [n] [step]  n consecutive frames from t (default 8 frames, 1/60 s)
# Writes <outdir>/fNNNNN.jpg and <outdir>_sheet.jpg (uses cartoon-engine/render/contact.py).
set -euo pipefail
V=$1; O=$2; shift 2; rm -rf "$O"; mkdir -p "$O"
ROOT=$(cd "$(dirname "$0")/../../../.." && pwd)
if [ "${1:-}" = "--strip" ]; then
  T=$2; N=${3:-8}; S=${4:-0.0166667}
  for i in $(seq 0 $((N-1))); do t=$(python3 -c "print(round($T+$i*$S,4))"); ffmpeg -v error -y -ss "$t" -i "$V" -frames:v 1 -vf scale=540:-1 "$O/f$(printf %05d $i).jpg"; done
  COLS=$N
else
  i=0; for t in "$@"; do ffmpeg -v error -y -ss "$t" -i "$V" -frames:v 1 -vf scale=540:-1 "$O/f$(printf %05d $i)_${t}s.jpg"; i=$((i+1)); done
  COLS=6
fi
python3 "$ROOT/cartoon-engine/render/contact.py" "$O" "${O%/}_sheet.jpg" "$COLS"
echo "${O%/}_sheet.jpg"

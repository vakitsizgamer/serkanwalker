#!/usr/bin/env bash
# Tam render: kareler (paralel) + seslendirme/müzik/efekt miksi → MP4
set -euo pipefail
cd "$(dirname "$0")"; P=$(pwd); CE=../../cartoon-engine; OUT=${1:-$CE/out/gezegen_aile_fotografi.mp4}; JOBS=${JOBS:-6}
mkdir -p $CE/out/gzc
node $CE/render/render.js "$P" cues $CE/out/gz_cues.json
python3 mix.py $CE/out/gz_cues.json $CE/out/gz_mix.wav
TOTAL=$(python3 -c "import json;d=json.load(open('$CE/out/gz_cues.json'));print(round(d['duration']*d['fps']))")
STEP=$(( (TOTAL + JOBS - 1) / JOBS )); : > $CE/out/gzc/list.txt; pids=()
for i in $(seq 0 $((JOBS-1))); do
  A=$((i*STEP)); B=$(( (i+1)*STEP < TOTAL ? (i+1)*STEP : TOTAL ))
  node $CE/render/render.js "$P" video $A $B $CE/out/gzc/c$i.mp4 > $CE/out/gzc/c$i.log 2>&1 & pids+=($!)
  echo "file 'c$i.mp4'" >> $CE/out/gzc/list.txt
done
for p in "${pids[@]}"; do wait $p; done
ffmpeg -v error -y -f concat -safe 0 -i $CE/out/gzc/list.txt -c copy $CE/out/gzc/video.mp4
ffmpeg -v error -y -i $CE/out/gzc/video.mp4 -i $CE/out/gz_mix.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact "$OUT"

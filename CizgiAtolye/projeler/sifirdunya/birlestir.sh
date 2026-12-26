#!/bin/bash
# parca/0..7.mp4 + mix.wav -> teslim/Sifir_Dunyasi_1.mp4
mkdir -p teslim; for k in 0 1 2 3 4 5 6 7; do echo "file '$PWD/parca/$k.mp4'"; done > liste.txt
ffmpeg -y -v error -f concat -safe 0 -i liste.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af "volume=3dB,alimiter=limit=.8:level=0" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest teslim/Sifir_Dunyasi_1.mp4
rm liste.txt; ls -la teslim

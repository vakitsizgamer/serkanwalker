#!/bin/bash
# ./kontrol.sh film sayfa.jpg
f=$1; ffprobe -v error -count_frames -select_streams v -show_entries stream=width,height,nb_read_frames,duration -of compact out_$f.mp4
ffmpeg -hide_banner -nostats -i out_$f.mp4 -vf blackdetect=d=0.05,freezedetect=n=0.0003:d=0.4 -af ebur128=peak=true:framelog=quiet,silencedetect=n=-45dB:d=0.5 -f null - 2>&1 | grep -E "black_start|freeze_(start|dur)|silence_(start|end)| I:|Peak:"
ffmpeg -v error -y -i out_$f.mp4 -vf "fps=2,scale=250:-1,tile=10x3" -frames:v 1 $2

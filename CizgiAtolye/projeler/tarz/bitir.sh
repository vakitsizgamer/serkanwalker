#!/bin/bash
# ./bitir.sh film.. : cekim bitince video + ses birlesir -> out_<film>.mp4
for f in "$@"; do
 fps=24; [[ $f = kagit || $f = pelus ]] && fps=12; n=$((15*fps))
 until [ "$(ls po_$f/[0-9]*.jpg 2>/dev/null | wc -l)" -ge $n ]; do pgrep -f cek.sh >/dev/null || { echo "$f: cekim durdu"; exit 1; }; sleep 5; done; sleep 1
 ffmpeg -v error -y -framerate $fps -i po_$f/%03d.jpg -i $f.wav -vf "fps=24,scale=1080:1920:flags=lanczos:out_color_matrix=bt709:out_range=tv,unsharp=5:5:.5" -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart -shortest out_$f.mp4 && echo "$f tamam"
done

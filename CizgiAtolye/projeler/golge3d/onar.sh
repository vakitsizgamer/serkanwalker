# kesik planların yeniden çizimi + yedek + birleştirme (out.mp4)
until [ $(ls fr/0*.jpg | wc -l) -ge 1754 ]; do bash cek.sh; sleep 3; done
for k in 0 1 2; do ffmpeg -y -v error -framerate 30 -start_number $((k*250)) -i fr/%05d.jpg -frames:v 250 -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p parca/$k.mp4; done
python3 bitir.py && python3 jumpcheck.py out.mp4
ffmpeg -hide_banner -i out.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:|Stream|Duration" | tail -8

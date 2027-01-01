# parça parça render: ./parca.sh <ilk> <son>  (0..7) → parca/k.mp4 ; disk dolmasın diye kareler kodlandıktan sonra silinir
export SIZE=1920x1080 OMP_NUM_THREADS=1; mkdir -p parca; D=$(python3 -c "import json;print(int(json.load(open('data.json'))['D']*60))"); Q=$(( (D+7)/8 ))
for k in $(seq $1 $2); do a=$((k*Q)); b=$((a+Q)); [ $b -gt $D ] && b=$D
A=$(python3 -c "print(($a+.01)/60)"); B=$(python3 -c "print(($b+.01)/60)")
for w in 0 1 2 3; do ARALIK=$A-$B python3 render.py frames $w 4 > r$w.log 2>&1 & done; wait
n=$(ls fr | awk -F. -v a=$a -v b=$b '$1+0>=a && $1+0<b' | wc -l); echo "parca $k kare $n / $((b-a))"; cat r?.log
ffmpeg -y -v error -framerate 60 -start_number $a -i fr/%05d.jpg -frames:v $((b-a)) -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset veryfast -crf 19 -colorspace bt709 -color_primaries bt709 -color_trc bt709 parca/$k.mp4 && rm -f fr/*.jpg; done; echo tamam

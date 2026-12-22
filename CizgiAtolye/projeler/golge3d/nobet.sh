# ~115 dk nöbet: çizim ölürse yeniden başlatır; biten her 250 karelik bölümü yüksek kaliteli mp4 olarak yedekler
S=$(date +%s); mkdir -p parca
while [ $(( $(date +%s)-S )) -lt 6900 ]; do
  [ -f fr/01753.jpg ] && break
  pgrep -f "film.py kare 0 1754" >/dev/null || (nohup bash cek.sh >/dev/null 2>&1 &)
  sleep 30
done
for k in 0 1 2 3 4 5 6 7; do a=$((k*250)); b=$((a+249)); [ $b -gt 1753 ] && b=1753
  [ -f $(printf 'fr/%05d.jpg' $b) ] && [ ! -f parca/$k.mp4 ] && ffmpeg -y -v error -framerate 30 -start_number $a -i fr/%05d.jpg -frames:v $((b-a+1)) -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p parca/$k.mp4; done
echo "kare: $(ls fr/0*.jpg | wc -l)/1754"; ls -la parca; grep -iE "error|traceback" cek.log | tail -3

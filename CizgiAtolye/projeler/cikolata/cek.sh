# 3B çizimi (kendi sürecim) duraklat → 2B çiz → 3B'yi mutlaka devam ettir
X=$(pgrep -f "film.py kare 0 1754"); trap 'kill -CONT $X 2>/dev/null' EXIT; kill -STOP $X
rm -rf fr; for w in 0 1 2 3; do MB=4 python3 render.py frames $w 4 > r$w.log 2>&1 & P="$P $!"; done; wait $P
ls fr | wc -l; tail -qn1 r?.log | cut -c1-200

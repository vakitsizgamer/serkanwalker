export SIZE=1920x1080 OMP_NUM_THREADS=1
for w in 0 1 2 3; do python3 render.py frames $w 4 > r$w.log 2>&1 & done; wait; echo bitti; ls fr | wc -l; cat r?.log

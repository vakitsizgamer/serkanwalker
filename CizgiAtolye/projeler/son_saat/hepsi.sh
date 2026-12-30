# bütün render öncesi denetimler (4 çekirdek): bash hepsi.sh <çıktı klasörü>
o=$1; mkdir -p $o
( python3 denet.py > $o/denet.txt 2>&1; python3 pop.py > $o/pop.txt 2>&1; python3 altyazi.py > $o/altyazi.txt 2>&1 )
for i in 0 1 2 3; do ( python3 tekdurum.py $i 4 > $o/tekdurum$i.txt 2>&1; python3 elkafa.py $i 4 > $o/elkafa$i.txt 2>&1; python3 tara.py $i 4 > $o/tara$i.txt 2>&1; python3 el.py $i 4 > $o/el$i.txt 2>&1 ) & done; wait
python3 capraz.py > $o/capraz.txt 2>&1; echo bitti

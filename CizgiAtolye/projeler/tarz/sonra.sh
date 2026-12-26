#!/bin/bash
# balon cekimi bitince deniz kalan kareleri, sonra ses + birlestirme
until [ "$(ls po_balon/[0-9]*.jpg | wc -l)" -ge 360 ]; do sleep 5; done; sleep 3
python3 mix.py balon; nice -n 12 /opt/bl/bin/python film_deniz.py cek 720 5 > deniz.log 2>&1; ./bitir.sh balon deniz

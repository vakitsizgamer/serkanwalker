#!/bin/bash
# sira.txt'teki bolumleri sirayla ceker (tek kopya)
cd "$(dirname "$0")"; while pgrep -f "render.py cek 1 3" >/dev/null; do sleep 5; done
while :; do k=$(head -1 sira.txt 2>/dev/null); [ "$k" = dur ] && break; if [ -z "$k" ]; then sleep 5; continue; fi; sed -i 1d sira.txt; python3 render.py cek $k 3 >> sira.log 2>&1; done

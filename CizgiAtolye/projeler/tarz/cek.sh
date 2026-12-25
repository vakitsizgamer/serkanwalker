#!/bin/bash
# sirayla tam boy cekim (720x1280, sonra 1080x1920'ye buyutulur)
for f in $(cat sira.txt); do /opt/bl/bin/python film_$f.py cek 720 5 > $f.log 2>&1; done

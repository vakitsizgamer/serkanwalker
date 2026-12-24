# 1280x720 kapak: python3 kapak.py 1 kapak.jpg
import sys;n,out=sys.argv[1:3];sys.argv=['x','sinir']
from render import *
with sync_playwright() as p:
    b=ac(p);port=sun();g=b.new_page(viewport={'width':1280,'height':720});g.on('pageerror',lambda e:print('HATA',str(e)[:600]));g.goto(f'http://127.0.0.1:{port}/kapak.html?n={n}&w=1280&h=720');g.wait_for_function('window.hazir===true',timeout=25000);g.screenshot(path=out,type='jpeg',quality=94);b.close()

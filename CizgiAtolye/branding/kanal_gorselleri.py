"""Kanal profil (800x800) ve kapak (2560x1440) görselleri: kp projesinin gerçek rig'lerinden.
Kullanım: python3 kanal_gorselleri.py   (önce projeler/kp/src/build.py çalışmış olmalı)"""
import asyncio,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));SRC=os.path.join(D,'..','projeler','kp','index.html')
JS=r"""
([W,H,bg,place])=>{
 {const st=document.createElement('style');st.textContent="@font-face{font-family:PopB;src:url(file:///root/.fonts/Poppins-Bold.ttf)}";document.head.appendChild(st)}
 amp=()=>0;lookFor=()=>'CAM';
 const _PS=PS,_TS=TS;
 PS=(t,o)=>{const c=_PS(t,o);c.H={m:'wave'};c.closed='smile';c.eyes='open';c.wide=false;c.lid=0;c.brow=0;c.yaw=0;c.look=[0,0];return c};
 TS=(t,o)=>{const c=_TS(t,o);c.H={m:'up'};c.closed='smile';c.eyes='open';c.wide=false;c.lid=0;c.brow=0;c.yaw=0;c.rot=0;c.look=[0,4];return c};
 CS=(t,o,i)=>{const f=o.C;return {x:f.x,y:f.y,sc:.8*f.s,pose:'sit',yaw:0,tilt:0,eyes:'open',look:[0,4],mouth:'w',tail:10,crown:false,lid:0,sy:1}};
 render(30.0);
 const st=document.getElementById('stage');st.style.position='absolute';st.style.left='-6000px';document.getElementById('Tband').style.display='none';document.getElementById('Tant3').style.display='none';
 const NSs='http://www.w3.org/2000/svg';const sv=document.createElementNS(NSs,'svg');sv.setAttribute('width',W);sv.setAttribute('height',H);sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML=bg;document.body.appendChild(sv);
 const fg=sv.querySelector('#FG');
 for(const [slot,cx,by,h,flip] of place){const src=document.getElementById(slot);src.style.display='';
  const cl=src.cloneNode(true);cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(e=>{if(e.id.startsWith('sh'))e.remove();else e.removeAttribute('id')});
  cl.querySelectorAll('[fill="url(#shadowG)"]').forEach(e=>e.remove());cl.setAttribute('transform','');cl.style.display='';
  const g=document.createElementNS(NSs,'g');g.appendChild(cl);fg.appendChild(g);const b=cl.getBBox();const s=h/b.height;
  g.setAttribute('transform',`translate(${cx} ${by}) scale(${flip?-s:s} ${s}) translate(${-(b.x+b.width/2)} ${-(b.y+b.height)})`);
  const sh=document.createElementNS(NSs,'ellipse');sh.setAttribute('cx',cx);sh.setAttribute('cy',by-4);sh.setAttribute('rx',b.width*s*.42);sh.setAttribute('ry',b.width*s*.07);sh.setAttribute('fill','#1A1440');sh.setAttribute('opacity','.25');fg.insertBefore(sh,g)}
}"""
FONT="font-family:PopB,sans-serif"
def stars(n,W,H,seed=1):
    import random;r=random.Random(seed);o=''
    for i in range(n):
        x,y,s=r.uniform(0,W),r.uniform(0,H*.62),r.uniform(10,26);c=r.choice(['#FFD23F','#FFFFFF','#FF9EC4','#9FE8FF'])
        o+=f'<path transform="translate({x:.0f} {y:.0f}) scale({s/26:.2f})" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill="{c}" opacity=".8"/>'
    return o
BANNER=f"""<defs><linearGradient id="bgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4BB0"/><stop offset=".6" stop-color="#8E7CF0"/><stop offset="1" stop-color="#B9A7FF"/></linearGradient>
<radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6D6" stop-opacity="0"/></radialGradient></defs>
<rect width="2560" height="1440" fill="url(#bgB)"/>{stars(70,2560,1440)}
<ellipse cx="1280" cy="720" rx="1150" ry="330" fill="url(#spot)"/>
<path d="M0 900 Q1280 820 2560 900 L2560 1440 L0 1440Z" fill="#3EC7B6"/><path d="M0 900 Q1280 820 2560 900" stroke="#1B1B1F" stroke-width="10" fill="none"/>
<path d="M0 960 Q1280 880 2560 960" stroke="#5FE3CF" stroke-width="16" fill="none" stroke-dasharray="40 30"/>
{''.join(f'<g transform="translate({x} {y})"><circle r="16" fill="{c}" stroke="#1B1B1F" stroke-width="5"/><circle r="6" fill="#FFD23F"/></g>' for x,y,c in [(120,1060,'#FF9EC4'),(330,1180,'#FFFFFF'),(760,1120,'#FF9EC4'),(1080,1240,'#FFFFFF'),(1500,1150,'#FF9EC4'),(1820,1230,'#FFFFFF'),(2150,1100,'#FF9EC4'),(2440,1200,'#FFFFFF')])}
<g id="FG"></g>
<g text-anchor="middle"><text style="{FONT}" x="1280" y="700" font-size="130" fill="#FFD23F" stroke="#1B1B1F" stroke-width="24" paint-order="stroke">ÇİZGİ ATÖLYE</text>
<rect x="890" y="752" width="780" height="92" rx="46" fill="#FF6FA3" stroke="#1B1B1F" stroke-width="8"/><text x="1280" y="815" font-size="52" fill="#FFFFFF" style="{FONT}">Her hafta yeni komik çizgi film!</text></g>"""
PROFILE=f"""<defs><radialGradient id="bgP" cx=".5" cy=".42" r=".65"><stop offset="0" stop-color="#FFE58A"/><stop offset=".55" stop-color="#FFB86B"/><stop offset="1" stop-color="#8E7CF0"/></radialGradient></defs>
<rect width="800" height="800" fill="url(#bgP)"/>{stars(14,800,800,3)}<g id="FG"></g>"""
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
        for name,W,H,bg,place in [
          ('Cizgi_Atolye_kapak_2560x1440.png',2560,1440,BANNER,[['slotB',250,930,380,0],['slotP',665,935,350,0],['slotT',1885,935,320,0],['slotD',2165,935,185,0],['slotC',2345,930,190,1],['slotN',2480,930,225,0]]),
          ('Cizgi_Atolye_profil_800.png',800,800,PROFILE,[['slotP',300,860,640,0],['slotT',560,860,520,0]])]:
            pg=await br.new_page(viewport={'width':W,'height':H})
            await pg.goto('file://'+os.path.abspath(SRC));await pg.evaluate(JS,[W,H,bg,place]);await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(500)
            await pg.screenshot(path=os.path.join(D,name),clip={'x':0,'y':0,'width':W,'height':H});await pg.close();print(name)
        await br.close()
asyncio.run(main())

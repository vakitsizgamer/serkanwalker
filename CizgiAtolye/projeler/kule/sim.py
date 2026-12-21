"""Fizik ayarı: açılışta 3 küpün yan yana düştüğü ve 4. küpün kuleyi devirdiği başlangıcı arar."""
import json,sys
from playwright.sync_api import sync_playwright
JS='''(P)=>{initShots();
 const J=(t,k)=>FZ.at(k,t).map(v=>+v.toFixed(2));
 const run=(par)=>{Object.assign(PAR,par);const c=TL.C;c[2].x=PAR.cx;c[2].dur=PAR.cd;const r=c.find(e=>e.t===tRun);r.x=PAR.end;r.dur=PAR.run;delete _kc['C.x'];FZ.run(PAR)};
 const end=USTA.end,H=USTA.holds;let best=[];USTA.holds=[];USTA.end=2.75;
 let R=P*7919+17;const rn=(a,b)=>{R=(R*16807)%2147483647;return +(a+(b-a)*R/2147483647).toFixed(2)};for(let n=0;n<3500;n++){E0=[330,350,370,390][n%4];const cd=rn(1.1,2.2),rest=rn(.05,.4),j1=rn(-6,6),j2=rn(0,14),j3=j2+rn(0,14),cx=E0+rn(190,235);USTA.solids[1][0]=E0;run({cd,rest,j1,j2,j3,cx});const s=['k1','k2','k3'].map(k=>[k,...J(2.7,k)]).sort((a,b)=>a[1]-b[1]);const k4=J(2.7,'k4');
  if(s.some(q=>q[2]>41||q[2]<39)||k4[1]<675||k4[0]>E0+70)continue;const g=[s[1][1]-s[0][1],s[2][1]-s[1][1]];if(Math.min(...g)<81||s[0][1]<125)continue;const c=Math.abs(s[1][1]-300)+Math.max(0,s[2][1]-440)*2+Math.abs(s[0][1]-170)*.5;best.push([c,{E0,cd,rest,j1,j2,j3,cx,L:s[0][0],M:s[1][0],R:s[2][0]},s.map(q=>q[1]),k4[0]])}
 best.sort((a,b)=>a[0]-b[0]);USTA.holds=H;USTA.end=end;return best.slice(0,3)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if m.type in('error','warning') else None)
    g.goto('file://'+__import__('os').path.abspath('index.html'));r=g.evaluate(JS,int(sys.argv[1]));[print(x) for x in r];b.close()

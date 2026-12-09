/* ===== pofi-motion-kit: El koruması — eller gövdeye/prop'a GİREMEZ =====
   Yerel koordinatlar (rig 800x~700 alanı). Gövde elipsleri clipPath'lerden ölçüldü. */
const HG={body:{P:{cx:401,cy:420,rx:214,ry:220,hr:29},T:{cx:400,cy:445,rx:212,ry:195,hr:28}},margin:6};
/* yerel el noktasını gövde elipsinin DIŞINA it (el yarıçapı + pay kadar) */
HG.pushOut=(kind,l)=>{const b=HG.body[kind];const rx=b.rx+b.hr+HG.margin,ry=b.ry+b.hr+HG.margin;
 const dx=(l[0]-b.cx)/rx,dy=(l[1]-b.cy)/ry,d=Math.hypot(dx,dy);if(d>=1||d===0)return l;return [b.cx+dx/d*rx,b.cy+dy/d*ry]};
/* bilinçli temas (eller başta, kafayı tutma): izinli modlar */
HG.allow={head:1,hide:1,ik:1};
/* dünya engelleri: {type:'circle',x,y,r} | {type:'ellipse',x,y,rx,ry} | {type:'below',y} (rim/zemin çizgisi) */
HG.pushWorld=(w,r,obs)=>{let p=w.slice();for(const o of obs||[]){
 if(o.type==='circle'||o.type==='ellipse'){const rx=(o.rx||o.r)+r,ry=(o.ry||o.r)+r;const dx=(p[0]-o.x)/rx,dy=(p[1]-o.y)/ry,d=Math.hypot(dx,dy);if(d<1&&d>0)p=[o.x+dx/d*rx,o.y+dy/d*ry]}
 else if(o.type==='below'&&p[0]>o.x0&&p[0]<o.x1&&p[1]+r>o.y)p[1]=o.y-r}return p};
/* ana çağrı: handsW sonrası, dünya koordinatlı [L,R] döner.
   kullanım (generic.js drawPofi içinde): let [PL,PR]=handsW(p,'P',t,o); [PL,PR]=HG.guard(p,'P',[PL,PR],typeof OBST==='function'?OBST(t,'P'):[]); */
HG.guard=(c,kind,hands,obs)=>{if(HG.allow[c.H&&c.H.m])return hands;const hr=HG.body[kind].hr*c.S;
 return hands.map(w=>{let l=toL(c,w);l=HG.pushOut(kind,l);let ww=toW(c,l);return HG.pushWorld(ww,hr,obs)})};
/* QA: el ile hedef arasında çakışma ölçümü (piksel) — qa.py'ye ek rapor için */
HG.overlap=(a,ra,b,rb)=>Math.max(0,ra+rb-Math.hypot(a[0]-b[0],a[1]-b[1]));

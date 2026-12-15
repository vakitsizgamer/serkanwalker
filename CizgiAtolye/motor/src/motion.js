/* ===== pofi-motion-kit: Disney 12 ilke yardımcıları (deterministik, render(t) güvenli) =====
   generic.js'den SONRA, scene.js'den ÖNCE yüklenir. Hepsi saf fonksiyon: aynı t -> aynı sonuç. */
const MK={};
/* 1) Squash & stretch: inişte sıkış, sonra overshoot ile otur. return [sx,sy] (hacim korunur) */
MK.land=(t,t0,amt=.22,dur=.32)=>{const k=(t-t0)/dur;if(k<0||k>1)return [1,1];const s=amt*Math.exp(-k*5)*Math.cos(k*Math.PI*2.2);return [1+s*.8,1-s]};
/* 2) Anticipation: hareketten ÖNCE ters yönde hazırlık (zıplamadan önce çömel). */
MK.antic=(t,tGo,dur=.2,amt=.16)=>{const k=(t-(tGo-dur))/dur;if(k<0||k>1)return [1,1];const s=amt*Math.sin(k*Math.PI*.5);return [1+s*.7,1-s]};
/* 3) Havada hıza göre uzama: vy = dikey hız (px/s). */
MK.stretchV=(vy,max=.18)=>{const s=Math.min(max,Math.abs(vy)/4000);return [1-s*.6,1+s]};
/* hız ölçümü (sayısal türev) — fn(t) skaler döner */
MK.vel=(fn,t,h=1/60)=>(fn(t+h)-fn(t-h))/(2*h);
/* 4) Zıplama: anticipation + yay + iniş tek pakette. return {y, sx, sy} (y = zemine göre yükseklik, eksi=yukarı) */
MK.hop=(t,t0,t1,h,opt={})=>{const a=MK.antic(t,t0,opt.antic||.18,opt.anticAmt||.15);let y=0,sx=a[0],sy=a[1];
 if(t>=t0&&t<t1){const k=(t-t0)/(t1-t0);y=-4*h*k*(1-k);const vy=-4*h*(1-2*k)/(t1-t0);const s=MK.stretchV(vy);sx=s[0];sy=s[1]}
 const l=MK.land(t,t1,opt.land||.22);if(t>=t1){sx=l[0];sy=l[1]}return {y,sx,sy}};
/* 5) Follow-through / overlapping: anten, kulak, kuyruk gövdenin gerisinden gelir.
   posFn(t)->x (veya açı). Geçmişe bakarak yaylı gecikme açısı üretir (state yok). */
MK.follow=(posFn,t,gain=.08,lag=.12,max=35)=>{const v=(posFn(t-lag*.5)-posFn(t-lag*1.5))/lag;return Math.max(-max,Math.min(max,-v*gain))};
/* durunca yaylı salınım: t0 = durma anı */
MK.settle=(t,t0,amp=14,f=14,d=5)=>t<t0?0:amp*Math.exp(-(t-t0)*d)*Math.sin((t-t0)*f);
/* 6) Slow in/out ailesi + overshoot (bounce/elastic YASAK) */
MK.ease={io:k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,o4:k=>1-Math.pow(1-k,4),i4:k=>k*k*k*k,back:(k,s=1.5)=>1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)};
/* 7) Arcs: düz çizgi yerine kavisli yol */
MK.arcPath=(a,b,k,h)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*h];
/* 8) Yürüme / koşma döngüsü: gövde zıplaması, öne eğilme, el/ayak fazı */
MK.walk=(t,speed=1,run=false)=>{const f=(run?13:8)*speed,ph=t*f;return {bob:-Math.abs(Math.sin(ph))*(run?22:10),lean:(run?7:3),sq:1-.04*Math.abs(Math.cos(ph)),phase:ph}};
/* 9) Secondary action: ana hareketi bozmayan küçük ek (göz kırpma, kuyruk sallama) — idle wobble DEĞİL, olaya bağlı kullan */
MK.blink=(t,seed=0,every=3.3)=>((t+seed)%every)<.13;
/* 10) Exaggeration: tepkiyi büyüt (şaşırma: göz büyüt, gövde uzat, geri sıçra) */
MK.takeReact=(t,t0)=>{const k=t-t0;if(k<0||k>.6)return {sx:1,sy:1,dy:0,eye:1};const a=Math.sin(Math.min(1,k/.12)*Math.PI*.5)*Math.exp(-Math.max(0,k-.12)*6);return {sx:1-.12*a,sy:1+.2*a,dy:-40*a,eye:1+.25*a}};
/* 11) Timing yardımcı: aksiyon -> 0.3-0.75 sn duraklama -> sonuç */
MK.beat=(t0,action,pause=.45)=>({act:t0,hold:t0+action,result:t0+action+pause});
/* 12) Staging: aynı anda tek ana hareket — iki karakter aynı anda büyük hareket ediyorsa uyar (QA'da çağır) */
MK.stagingWarn=(moves)=>moves.filter(m=>m>.5).length>1;
/* 13) Smear (hız esnemesi): hızlı harekette gövde hareket yönünde uzar, dik yönde incelir; hacim korunur.
   fx,fy: zamana göre konum fonksiyonları. Dönen değer SVG transform metni (pivot cx,cy etrafında).
   Kullanım: g.setAttribute('transform', MK.smear(t,k=>xOf(k),k=>yOf(k),cx,cy)+' '+eski) */
MK.smearK=(vx,vy,max=.28,v0=900)=>{const v=Math.hypot(vx,vy),s=Math.min(max,Math.max(0,v-v0)/6000);return {s,ang:Math.atan2(vy,vx)*180/Math.PI}};
MK.smear=(t,fx,fy,cx,cy,max=.28)=>{const vx=MK.vel(fx,t),vy=MK.vel(fy,t),k=MK.smearK(vx,vy,max);if(k.s<.005)return '';
 const a=k.ang.toFixed(1),sl=(1+k.s).toFixed(3),sw=(1/Math.sqrt(1+k.s)).toFixed(3);
 return `translate(${cx} ${cy}) rotate(${a}) scale(${sl} ${sw}) rotate(${-a}) translate(${-cx} ${-cy})`};
/* 14) Takip çizgileri (speed lines): hızlı hareketin arkasına 3 kısa çizgi; dönen SVG <g> metni */
MK.speedLines=(t,fx,fy,r,col='#ffffff',v0=1400)=>{const vx=MK.vel(fx,t),vy=MK.vel(fy,t),v=Math.hypot(vx,vy);if(v<v0)return '';
 const ux=-vx/v,uy=-vy/v,px=-uy,py=ux,x=fx(t),y=fy(t),L=Math.min(220,v/14),o=Math.min(.8,(v-v0)/2500);let s='';
 for(const j of [-.55,0,.55]){const sx=x+ux*r*1.05+px*r*j,sy=y+uy*r*1.05+py*r*j;s+=`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx+ux*L*(1-Math.abs(j)*.4)).toFixed(1)}" y2="${(sy+uy*L*(1-Math.abs(j)*.4)).toFixed(1)}" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`}
 return `<g class="speedlines">${s}</g>`};

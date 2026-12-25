// Defter karalamasi: her sey zamanin saf fonksiyonu. ciz(t)
const W=1080,H=1920,SURE=10.5,cv=document.getElementById('c'),A=cv.getContext('2d'),lay=()=>{const k=document.createElement('canvas');k.width=W;k.height=H;return k.getContext('2d')},D=lay();
let g=A,say=0,boil=0;const PI=Math.PI,S=Math.sin,C=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,u)=>a+(b-a)*u;
const hs=n=>{const x=S(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const INK='#23252e',KAGIT='#fffdf6';
// --- kalem cizgileri
function yol(p,A_=1.6,kap){const s=hs(++say*3.7+boil*17.3)*50;g.beginPath();p.forEach(([x,y],i)=>{const q=kap?i/p.length*2*PI:0,k=kap?S(q*3+s)*A_+S(q*7+s*2)*A_*.5:S(i*.8+s)*A_+S(i*2.1+s*2)*A_*.5,m=kap?C(q*2+s*1.3)*A_+S(q*5+s)*A_*.5:C(i*.7+s*1.3)*A_;i?g.lineTo(x+k,y+m):g.moveTo(x+k,y+m)});if(kap)g.closePath()}
function cz(p,o={}){const{c=INK,w=6,kap=0,d=null,a=1.6,al=1,ara=8}=o;g.lineCap=g.lineJoin='round';
 if(d){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of p){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  g.save();yol(p,a,1);g.fillStyle=KAGIT;g.globalAlpha=al;g.fill();g.clip();g.globalAlpha=al*.68;g.fillStyle=d;g.fillRect(x0-9,y0-9,x1-x0+18,y1-y0+18);g.globalAlpha=al*.8;g.strokeStyle=d;g.lineWidth=ara*.72;const h=y1-y0+20;g.beginPath();for(let x=x0-h*.6-9,i=0;x<x1+9;x+=ara,i++){const j=(hs(i+boil*31+say)-.5)*ara*.8;g.moveTo(x+j,y1+10);g.lineTo(x+h*.6-j,y0-10)}g.stroke();g.restore()}
 if(w){g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;yol(p,a,kap);g.stroke();g.globalAlpha=al*.45;g.lineWidth=w*.45;yol(p,a*2.2,kap);g.stroke();g.globalAlpha=1}}
const el=(x,y,rx,ry=rx,r=0,n=30)=>Array.from({length:n},(_,i)=>{const q=i/n*2*PI,a=C(q)*rx,b=S(q)*ry;return[x+a*C(r)-b*S(r),y+a*S(r)+b*C(r)]});
const yay=(x,y,rx,ry,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const q=a+(b-a)*i/n;return[x+C(q)*rx,y+S(q)*ry]});
const cog=(p,n=9)=>{const o=[];p.forEach((a,i)=>{const b=p[i+1];if(!b){o.push(a);return}for(let k=0;k<n;k++)o.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)])});return o};
const kut=(x,y,w,h)=>cog([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],8);
const kis=(p,u)=>p.slice(0,Math.max(2,Math.ceil(p.length*cl(u))));
const nok=(x,y,r,c=INK)=>{g.fillStyle=c;yol(el(x,y,r,r,0,14),.8,1);g.fill()};
// --- karakter (yerel birim: govde yaricapi 100)
const RENK={P:'#22cdb8',T:'#ff86ba',H:'#33aacb'};
function kar(k,x,y,r,o={}){const s=r/100,q=o.sq||1,f=o.f||0,px=(o.gx||0),py=(o.gy||0),lid=o.lid,al=o.al??1;g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s,s);
 const ell=(o.el||[[-128,-70],[128,-70]]).map(e=>e.w?[(e.w[0]-x)/s,(e.w[1]-y)/s]:e),yu=o.yanlis?62:0;g.translate(0,-yu);const cy=-100*q,rx=100/Math.sqrt(q),ry=100*q;
 g.globalAlpha=o.hava?0:.16;g.fillStyle='#345';g.beginPath();g.ellipse(0,yu+3,95,11,0,0,7);g.fill();g.globalAlpha=1;
 ell.forEach((e,i)=>{const z=i?1:-1,a=[z*rx*.86,cy+18],m=[(a[0]+e[0])/2+z*10,(a[1]+e[1])/2+12];cz(cog([a,m,e],5),{w:22,a:1,al});cz(cog([a,m,e],5),{w:12,c:RENK[k],a:1,al})});
 if(k=='P'){cz([[0,cy-ry],[-4,cy-ry-16],[8,cy-ry-34],[24,cy-ry-30],[20,cy-ry-16],[4,cy-ry-14]],{w:8,c:'#0f8f7c',al})}
 if(k=='T')for(const z of[-1,1]){const w=S(o.t*9+z)*5;cz([[z*30,cy-ry+8],[z*36,cy-ry-20],[z*44+w,cy-ry-44]],{w:7});cz(el(z*46+w,cy-ry-52,13),{d:'#ff4f97',kap:1,w:4})}
 if(o.yanlis){cz([...yay(0,40,104,74,PI,2*PI),[140,44],[108,62],[-104,62]],{d:'#a5663a',kap:1,w:7})}
 cz(el(0,cy,rx,ry),{d:RENK[k],kap:1,w:7,al});
 if(k=='H'){const by=cy+ry*.5;cz([...yay(0,cy,rx*.98,ry*.98,PI/6,5*PI/6,16)],{d:'#fff0c4',kap:1,w:5});cz([[-rx*.86,by],[-30,by+5],[30,by+5],[rx*.86,by]],{w:7,c:'#ef5f97'})}
 const X=px*13+f*20,Y=cy+py*9;
 const goz=(ex,ey,a,b)=>{if(lid)cz(yay(ex,ey,a*.85,b*.4,.1*PI,.9*PI),{w:7});else{g.fillStyle='#fff';const e=el(ex,ey,a,b);g.beginPath();e.forEach(p=>g.lineTo(...p));g.fill();cz(e,{kap:1,w:5.5,a:1});nok(ex+px*a*.42,ey+py*b*.42,a*.45*(o.kork?.6:1));nok(ex+px*a*.42+a*.14,ey+py*b*.42-a*.17,a*.15,'#fff')}};
 const ka=o.ka||0,kas=(ex,ey,z,l)=>cz(yay(ex,ey-(ka>0?ka*8:0),l,11,PI*1.12,PI*1.88),{w:9});
 if(k=='T'){goz(X,Y-22,32,37);kas(X,Y-68,0,22)}else for(const z of[-1,1]){goz(X+z*32,Y-20,25,32);kas(X+z*34,Y-60,z,20)}
 for(const z of[-1,1]){const p=el(X*.8+z*64,Y+20,12,9);cz(p,{d:'#ff6d92',kap:1,w:0,ara:5})}
 const my=Y+(k=='T'?38:34),m=o.ag||'gul';
 if(m=='gul')cz(yay(X,my-6,24,16,.1*PI,.9*PI),{w:7});
 if(m=='ac'){cz([...yay(X,my-8,30,38,0,PI),[X-10,my-8],[X+10,my-8]],{d:'#a3203c',kap:1,w:6});if(k=='T')cz(kut(X-10,my-7,20,12),{d:'#fff',kap:1,w:3,a:.5})}
 if(m=='o')cz(el(X,my+3,13,17),{d:'#a3203c',kap:1,w:6});
 if(m=='uz')cz(Array.from({length:13},(_,i)=>[X-28+i*4.7,my+4+S(i*1.5)*5]),{w:7,a:.5});
 if(m=='duz')cz([[X-18,my+2],[X,my+3],[X+18,my+2]],{w:7});
 if(m=='dis'){cz(kut(X-27,my-8,54,22),{d:'#fff',kap:1,w:5});for(const i of[-13,0,13])cz([[X+i,my-7],[X+i,my+13]],{w:3,a:.4})}
 if(o.yanlis)biyik(0,cy-ry-12);if(o.biyik)biyik(X,my-12,.62*o.biyik);
 ell.forEach(e=>cz(el(e[0],e[1],21),{d:RENK[k],kap:1,w:6}));g.restore()}
const biyik=(x,y,k=1)=>{for(const z of[-1,1])cz(cog([[x,y-6*k],[x+z*26*k,y-20*k],[x+z*58*k,y-8*k],[x+z*88*k,y-30*k],[x+z*80*k,y+8*k],[x+z*48*k,y+22*k],[x,y+10*k]],3),{d:'#6b3a1e',kap:1,w:5,a:1})};
function ufak(k,x,y,o){const R={F:'#ffa53a',M:'#a9afbd',D:'#7fd957'}[k];g.save();g.translate(x,y-Math.abs(S(o.t*13+x*.0+k.charCodeAt(0)))*(o.kos||0)*30);g.scale(.78,.78);
 if(k=='M')cz([[60,-30],[100,-50],[98,-100+S(o.t*4)*10]],{w:15,c:R});if(k=='D')cz([[-50,-20],[-100,-14],[-112,-46],[-50,-60]],{d:R,kap:1,w:5});if(k=='F')cz([[60,-40],[92,-66+S(o.t*20)*14]],{w:14,c:R});
 for(const z of[-1,1]){if(k=='M')cz([[z*22,-168],[z*56,-206],[z*64,-140]],{d:R,kap:1,w:5});cz(el(z*30,-6,22,13),{d:R,kap:1,w:5})}
 if(k=='D')for(const i of[-1,0,1])cz([[i*28-12,-172],[i*28,-202],[i*28+13,-172]],{d:'#ff9d3c',kap:1,w:4});
 cz(el(0,-46,56,48),{d:R,kap:1,w:6});cz(el(0,-118,70,60),{d:R,kap:1,w:6});if(k=='F'){for(const z of[-1,1])cz(el(z*70,-112,19,42,z*-.25),{d:'#e2711d',kap:1,w:5});cz([[-44,-66],[0,-58],[44,-66]],{w:11,c:'#e8364f'})}
 for(const z of[-1,1]){if(o.lid)cz(yay(z*26,-124,14,8,0,PI),{w:5});else{cz(el(z*26,-124,17,20),{d:'#fff',kap:1,w:4,a:1});nok(z*26+(o.gx||0)*7,-122+(o.gy||0)*8,8)}}
 nok(0,-98,k=='D'?4:7,k=='M'?'#f07aa0':INK);if(o.ag)cz(el(0,-80,10,12),{d:'#a3203c',kap:1,w:4});else cz(yay(0,-90,13,9,.1*PI,.9*PI),{w:5});g.restore()}
function kalem(x,y,q){g.save();g.translate(x,y);g.rotate(q);cz([[0,0],[-14,-30],[14,-30]],{d:'#f3d3a2',kap:1,w:4,a:.6});nok(0,-5,5);cz(kut(-14,-150,28,120),{d:'#ffc928',kap:1,w:5});cz(kut(-14,-172,28,22),{d:'#ff6f91',kap:1,w:5});g.restore()}
// --- silgi: (x,y) alt orta
function yuzP(){return[cz=>yay(-62,-330,32,40,0,2*PI,24),0,0]}
const YZ=[el(-62,-340,34,42),el(62,-340,34,42),yay(0,-268,74,58,.05*PI,.95*PI,18)];
function silgi(x,y,rot,o={}){g.save();g.translate(x,y);g.rotate(rot);g.scale(1,o.sq||1);
 cz([...cog([[-160,-190],[-160,-34],[-128,0]],6),...cog([[128,0],[160,-34],[160,-190]],6)],{d:'#f1ead9',kap:1,w:8});for(let i=0;i<5;i++)cz([[-110+i*50,-16],[-90+i*50,-26-i%2*10]],{w:6,c:'#8b8d96'});
 cz(kut(-170,-560,340,380),{d:'#ff7a2f',kap:1,w:9,ara:11});cz(kut(-168,-548,336,46),{d:'#ffe07a',kap:1,w:5});
 const u=o.yuz||0;YZ.forEach((p,i)=>{const v=cl(u*3-i);if(v<=0)return;if(i<2){if(v>=1&&!o.lid){cz(p,{d:'#fff',kap:1,w:8,ara:30});if(u>=1)nok(p[0][0]-34+(o.gx||0)*14,-340+(o.gy||0)*16,17),nok(p[0][0]-28+(o.gx||0)*14,-348+(o.gy||0)*16,6,'#fff')}else if(o.lid)cz(yay(i?62:-62,-335,30,22,PI*1.05,PI*1.95),{w:10});else cz(kis([...p,p[0]],v),{w:8})}
  else if(o.ag=='o')cz(el(0,-240,22,26),{d:'#7d1630',kap:1,w:8});else if(o.ag=='ac')cz([...yay(0,-270,72,70,0,PI,16),[0,-270]],{d:'#7d1630',kap:1,w:8});else cz(kis(p,v),{w:10})});
 if(u>=1)for(const z of[-1,1])cz(el(z*122,-280,20,14),{d:'#ff3d6e',kap:1,w:0,ara:6});g.restore()}
const kalp=(x,y,r,c='#ff3d6e')=>cz(Array.from({length:26},(_,i)=>{const q=i/26*2*PI;return[x+r*S(q)**3,y-r*(.81*C(q)-.31*C(2*q)-.125*C(3*q)-.06*C(4*q))]}),{d:c,kap:1,w:5});
const unlem=(x,y,s,c='#e8364f')=>{cz([[x,y-70*s],[x,y-22*s]],{w:17*s,c});nok(x,y,10*s,c)};
const soru=(x,y,s,c='#7a4de0')=>{cz([...yay(x,y-62*s,22*s,22*s,-PI,.4*PI),[x,y-24*s]],{w:12*s,c});nok(x,y,8*s,c)};
// --- zaman cizelgesi
const Z=1250,Z2=1590,KEN=3275;
const kos=t=>ss(1.2,1.5,t)*.0+cl((t-1.25)/1.95)**1.15;
const PX=t=>mix(590,2480,kos(t)),TX=t=>mix(890,2745,kos(t));
function uc(t){ // silginin kagida degdigi nokta
 if(t<.42)return[230,mix(-250,1240,(t/.42)**2)];if(t<1.25){const u=(t-.42)/.83;return[230+S(u*PI*5)*120,1240-Math.abs(S(u*PI*2.5))*330]}
 if(t<3.25){const u=t-1.25;return[mix(230,2080,(u/2)**1.15),1240-(.5-.5*C(u*PI*5))*400]}return[2080,1240]}
const IZ=[];for(let q=.4;q<3.26;q+=1/90)IZ.push([q,...uc(q)]);
function ev(x){cz(kut(x-120,Z-210,240,210),{d:'#ffd75e',kap:1});cz([[x-155,Z-205],[x,Z-345],[x+155,Z-205]],{d:'#ef5350',kap:1});cz(kut(x-30,Z-115,64,115),{d:'#9c6238',kap:1});cz(kut(x+52,Z-165,46,46),{d:'#8fd9ff',kap:1,w:5});cz(kut(x+62,Z-350,32,70),{d:'#b9684b',kap:1,w:5});cz([[x+78,Z-370],[x+95,Z-400],[x+72,Z-425],[x+98,Z-455]],{w:5,c:'#8a8f9c'})}
function agac(x,s=1,c='#53c451'){cz(kut(x-20*s,Z-170*s,40*s,170*s),{d:'#9c6238',kap:1});cz(Array.from({length:44},(_,i)=>{const q=i/44*2*PI,r=(112+13*S(q*7))*s;return[x+C(q)*r,Z-255*s+S(q)*r]}),{d:c,kap:1});for(const[a,b]of[[-40,-280],[35,-235],[10,-320]])cz(el(x+a*s,Z+b*s,14*s),{d:'#ef5350',kap:1,w:4})}
function cicek(x,y,c){cz([[x,y],[x-3,y-25],[x+2,y-52]],{w:6,c:'#3aa648'});for(let i=0;i<5;i++)cz(el(x+C(i*1.257)*14,y-62+S(i*1.257)*14,10,10,0,10),{d:c,kap:1,w:3,ara:5,a:.8});cz(el(x,y-62,8,8,0,10),{d:'#ffd23c',kap:1,w:3,a:.5})}
function bulut(x,y,s){cz(Array.from({length:40},(_,i)=>{const q=i/40*2*PI,r=1+.16*Math.abs(S(q*3.5));return[x+C(q)*95*s*r,y+S(q)*42*s*r]}),{d:'#a9defa',kap:1,w:5})}
function gunes(x,y){for(let i=0;i<12;i++){const q=i/12*2*PI+.1;cz([[x+C(q)*98,y+S(q)*98],[x+C(q)*(i%2?128:142),y+S(q)*(i%2?128:142)]],{w:9,c:'#ffa81f'})}cz(el(x,y,78),{d:'#ffd23c',kap:1});nok(x-24,y-10,7);nok(x+24,y-10,7);cz(yay(x,y+8,26,20,.1*PI,.9*PI),{w:6})}
const RK={2:[[0,12],[10,0],[26,2],[30,16],[0,48],[32,48]],5:[[30,0],[4,0],[2,20],[22,18],[31,32],[20,48],[0,44]],'+':[[0,25],[30,25],null,[15,10],[15,40]],'=':[[0,18],[30,18],null,[0,33],[30,33]],3:[[2,2],[24,2],[14,20],[30,34],[14,48],[0,42]]};
function hesap(x,y,s,m,c='#3a62d8'){[...m].forEach((h,i)=>{let p=[];for(const q of[...RK[h],null]){if(q)p.push([x+(i*46+q[0])*s,y+q[1]*s]);else{cz(p,{w:7,c,a:1});p=[]}}})}
function roket(x,y){cz([[x,y-110],[x+42,y-40],[x+42,y+50],[x-42,y+50],[x-42,y-40]],{d:'#e9ecf5',kap:1});cz([[x,y-112],[x+38,y-44],[x-38,y-44]],{d:'#ef5350',kap:1});cz(el(x,y-2,19),{d:'#6fcdf7',kap:1,w:5});for(const z of[-1,1])cz([[x+z*42,y+5],[x+z*78,y+66],[x+z*42,y+50]],{d:'#ef5350',kap:1});cz([[x-22,y+54],[x-10,y+92],[x,y+66],[x+12,y+100],[x+22,y+54]],{d:'#ffb02e',kap:1,w:5})}
function kale(x){cz(kut(x-150,Z-230,300,230),{d:'#c9b3f0',kap:1});for(const z of[-1,1]){cz(kut(x+z*150-42,Z-330,84,330),{d:'#b397ea',kap:1});cz([[x+z*150-58,Z-328],[x+z*150,Z-430],[x+z*150+58,Z-328]],{d:'#ff86ba',kap:1})}cz([...yay(x,Z-95,48,52,PI,2*PI),[x+48,Z],[x-48,Z]],{d:'#7a4f33',kap:1})}
function dunya(t){gunes(800,330);bulut(330,470,1);bulut(1250,380,1.15);bulut(1900,520,1);bulut(2420,330,1.1);gunesMi:gunes2:{};roket(1590,560);hesap(1010,640,1.7,'2+2=5');hesap(2620,470,1.7,'3+2=5');cz(Array.from({length:11},(_,i)=>{const q=i/10*2*PI*1-PI/2,r=i%2?26:62;return[2900+C(q)*r,300+S(q)*r]}),{d:'#ffd23c',kap:1});roketKucuk(t);
 cz(Array.from({length:120},(_,i)=>[-200+i*(KEN+190)/119,Z+4+S(i*.9)*4]),{w:8,c:'#2f9e44'});for(let x=-180;x<KEN-30;x+=52)cz([[x,Z],[x+7,Z-22-hs(x)*14],[x+15,Z],[x+26,Z-18]],{w:5,c:'#2f9e44'});
 ev(230);agac(1180);cicek(1010,Z,'#ff6fae');kale(1650);cicek(1400,Z,'#8f6bff');agac(2080,.9,'#ffa04a');cicek(2300,Z,'#ff6fae')}
function xox(x,y){for(const i of[1,2]){cz([[x+i*55,y],[x+i*55,y+165]],{w:6,c:'#3a62d8'});cz([[x,y+i*55],[x+165,y+i*55]],{w:6,c:'#3a62d8'})}for(const[a,b,k]of[[0,0,1],[1,1,1],[2,1,0],[0,2,0],[2,2,1]]){const p=x+a*55+27,q=y+b*55+27;if(k){cz([[p-15,q-15],[p+15,q+15]],{w:7,c:'#e8364f'});cz([[p+15,q-15],[p-15,q+15]],{w:7,c:'#e8364f'})}else cz(el(p,q,16),{kap:1,w:7,c:'#2f9e44'})}}
const ucak=(x,y)=>{cz([[x,y],[x+150,y-60],[x+60,y+50],[x+48,y+14]],{d:'#fff',kap:1});cz([[x+48,y+14],[x+150,y-60]],{w:5});for(let i=0;i<5;i++)cz([[x-30-i*38,y+22+S(i)*16],[x-48-i*38,y+26+S(i+.5)*16]],{w:5,c:'#8a8f9c'})};
function roketKucuk(){ucak(300,200);ucak(1750,300);ucak(2650,150);xox(2330,-10+30);hesap(1300,140,1.7,'5+5=2');cz(el(3080,120,40),{d:'#8fe0b0',kap:1});cz(yay(2240,640,70,70,0,2*PI,26),{d:'#ff9fc6',kap:1});cz(yay(2240,640,118,26,-.1,PI+.2,18),{w:9,c:'#8f6bff'})}
function altDunya(){cz(Array.from({length:120},(_,i)=>[-200+i*(KEN+190)/119,Z2+3+S(i*.7)*4]),{w:7,c:'#e07b39'});for(let i=0;i<13;i++){const x=60+i*262;cicek(x,Z2+190+hs(i)*90,['#ff6fae','#5aa9ff','#ffb02e','#8f6bff'][i%4]);if(i%3==1){cz(kut(x+116,Z2+128,28,44),{d:'#fff0c4',kap:1,w:5});cz(yay(x+130,Z2+130,54,50,PI,2*PI),{d:'#ef5350',kap:1,w:5});nok(x+112,Z2+108,7,'#fff');nok(x+142,Z2+98,8,'#fff')}}}
const KP=kut(2940,Z-400,225,398);
function kapi(t){const u=cl((t-3.45)/.62);if(u<=0)return;const ac=ss(4.2,4.38,t)*(1-ss(4.6,4.72,t));
 if(u<1){cz(kis(KP,u*1.25),{w:9,c:'#6b3a1e'});return}cz(KP,{d:ac>.02?'#ffe9a8':'#ef6a5a',kap:1,w:9});
 if(ac>.02){const w=225*(1-ac*1.25);cz([[2940,Z-400],[2940+w,Z-400-40*ac],[2940+w,Z+30*ac],[2940,Z]],{d:'#ef6a5a',kap:1,w:8})}else nok(3135,Z-190,11,'#ffd23c')}
const ATLA=t=>t<6.0?0:t<7.45?ss(6.0,6.25,t)*(1-ss(7.25,7.45,t)):0;
function ucYuz(u){const i=Math.min(2,Math.floor(u*3)),p=YZ[i],v=cl(u*3-i),q=p[Math.min(p.length-1,Math.floor(v*p.length))];return[SX(6.5)+q[0],Z+q[1]]}
const SX=t=>t<5.2?mix(1500,1760,0):t<7.95?mix(1700,2175,ss(5.2,5.55,t)):t<8.95?mix(2175,2500,ss(7.95,8.12,t)):mix(2500,2175,ss(8.95,9.15,t));
function kam(t){const u=ss(1.2,1.6,t),x=t<3.3?mix(560,mix(PX(t)+30,2650,ss(2.5,3.2,t)),u):2650;let z=mix(1,.85,u);let y=mix(960,1010,u);
 z-=.03*ss(2.5,3.2,t);let q=0;for(const[a,b]of[[.42,26],[4.35,10],[5.5,18],[8.1,14]])if(t>=a&&t<a+.4)q+=b*(1-(t-a)/.4);const k=Math.round(t*12);return[x+q*(k%2?1:-1),y+q*(k%3-1),z]}
const goz=(x,y,hx,hy)=>{const a=hx-x,b=hy-y,d=Math.hypot(a,b)||1;return[a/d,b/d]};
const KIR=[2.4,3.35,4.75,5.95,7.0,9.35];const kirp=(t,o)=>KIR.some(k=>t>=k+o&&t<k+o+.12);
function ciz(tt){const t=Math.floor(tt*12+1e-4)/12;boil=Math.floor(t*8)%4;say=0;const[cx,cy,z]=kam(t);
 const T=c=>{c.setTransform(z,0,0,z,W/2-cx*z,H/2-cy*z)};
 g=A;g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);g.fillStyle=KAGIT;g.fillRect(0,0,W,H);T(g);
 g.strokeStyle='#bfd9f2';g.lineWidth=2.5;g.beginPath();for(let x=-720;x<KEN;x+=60){g.moveTo(x,-400);g.lineTo(x,2400)}for(let y=-420;y<2400;y+=60){g.moveTo(-800,y);g.lineTo(KEN,y)}g.stroke();
 // sayfa kenari ve masa
 g.fillStyle='#b9824f';g.fillRect(KEN,-500,900,3000);g.fillStyle='rgba(60,30,10,.28)';g.fillRect(KEN,-500,26,3000);g.strokeStyle='#8a5c33';g.lineWidth=4;g.beginPath();g.moveTo(KEN,-500);g.lineTo(KEN,2500);g.stroke();
 // dunya katmani + silme
 g=D;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);T(g);dunya(t);
 A.save();A.setTransform(1,0,0,1,0,0);A.globalAlpha=.13;A.drawImage(D.canvas,0,0);A.restore();
 const iz=IZ.filter(a=>a[0]<=t);if(iz.length>1){D.globalAlpha=1;D.globalCompositeOperation='destination-out';D.lineCap=D.lineJoin='round';D.lineWidth=300;D.beginPath();iz.forEach((a,i)=>i?D.lineTo(a[1],a[2]-90):D.moveTo(a[1],a[2]-90));D.stroke();D.globalCompositeOperation='source-over'}
 g=A;A.save();A.setTransform(1,0,0,1,0,0);A.drawImage(D.canvas,0,0);A.restore();altDunya();
 // silgi kirintilari
 if(t>.42)for(let i=0;i<90;i++){const b=.45+i*.031;if(b>t)break;const[x,y]=uc(b),u=cl((t-b)/.45),dx=(hs(i)-.5)*340;cz([[x+dx*u,mix(y-60,Z+14+hs(i*3)*60,u*u)],[x+dx*u+13,mix(y-64,Z+8+hs(i*3)*60,u*u)]],{w:9,c:'#a9a294',a:.6})}
 kapi(t);
 const e=t<3.3?uc(t):[SX(t),Z];const kosma=t>1.25&&t<3.15,bas=t<.42;
 const px=PX(t),tx0=TX(t),at=ATLA(t),sar=t>=8.02&&t<8.95;
 const hop=(o,h=60)=>kosma?-Math.abs(S((t-1.25)*PI*3.5+o))*h:0;const sok=t>.42&&t<1.25?-Math.abs(S((t-.42)*PI*2.4))*70*(1-(t-.42)/.9):0;
 // ufaklar
 const uy=(k,d,i)=>{const x=mix([250,560,830][i],[2370,2660,2930][i],kos(t));const h=t<3.3?e:t<5.2?[2950,1000]:[SX(t),850];const[a,b]=goz(x,Z2-100,h[0],h[1]);ufak(k,x,Z2,{t,kos:kosma?1:(t>9.2&&k!='M')?.35:0,gx:a,gy:b,ag:(t>.42&&t<1.4)||(t>5.4&&t<6.1)||(t>8.9),lid:k=='M'?(t>9.6||t<.42):kirp(t,.1*i)})};uy('D',0,0);uy('F',0,1);uy('M',0,2);
 // Hoppo
 if(t>=4.33){const u=ss(4.33,4.55,t),x=mix(3050,3045,u),kor=t>5.45&&t<7.5,b=goz(x,1000,kor?SX(t):2740,kor?700:1100);const son=t>9.05?goz(x,1100,2490,1100):b;
  kar('H',x,Z-S(u*PI)*70,155*mix(.55,1,u),{t,yanlis:1,sq:t<4.75?1+.1*S((t-4.5)*26)*(1-u*.4):kor?.95:1,gx:son[0],gy:son[1],ag:t<5.4?'ac':kor?'dis':t<9.05?'gul':'o',lid:kirp(t,.07)||sar,kork:kor,ka:1,el:t<5.4?[[-128,-190+S(t*16)*12],[130,-195-S(t*16)*12]]:kor||t>9.05?[[-62,-58],[62,-58]]:[[-118,-60],[118,-60]]})}
 // Pofi
 {const kor=t>5.45&&t<7.45,sil=t>8.85;let h=t<3.3?e:t<4.25?[2950,1000]:t<5.2?[2950,1100]:[SX(t),850];let b=goz(px,Z-150,h[0],h[1]);if(kosma&&S(t*5)>.1)b=[.95,.1];if(t<.42)b=[-.3,-.95];if(sil)b=t<9.35?[0,1]:t<9.8?[.05,.1]:[.95,-.1];
  const o={t,gx:b[0],gy:b[1],f:kosma?.8:0,rot:kosma?.13:0,sq:kosma?1+S(t*22)*.07:t>4.85&&t<5.3?.97:kor?.94:1,ag:bas?'o':t<1.25?'dis':kosma?'ac':t<4.35?'gul':t<5.4?'duz':kor?'dis':t<7.95?'gul':sil?(t<9.35?'duz':t<9.8?'uz':'duz'):'o',lid:kirp(t,0)||sar,kork:kor||(t>.42&&t<1.25),ka:t<1.25||kor||sil?1.2:0,el:t<1.25&&t>.42?[[-120,-215],[120,-215]]:kosma?[[-118,-90+S(t*22)*48],[118,-90-S(t*22)*48]]:kor?[[-60,-55],[60,-55]]:sil&&t<9.6?[[-118,-130],[118,-130]]:undefined,biyik:t>9.5?ss(9.5,10,t):0,al:sil?.13:sar?mix(1,.13,ss(8.15,8.8,t)):1};
  kar('P',px,Z+hop(0)+sok+(sar?S(t*50)*4:0),140,o)}
 // silgi (sarilirken herkesin onunde)
 const sil=()=>{if(t<3.3)silgi(e[0],e[1],t<.42?.12:S(t*21)*.13+.08,{sq:t>=.42&&t<.52?.88:1});else if(t>=5.2){const yu=t>=6.5?cl((t-6.4)/.75):cl((t-6.4)/.75),mut=t>7.45;silgi(SX(t)+(sar?S(t*38)*26:0),Z-(mut&&t<7.95?Math.abs(S((t-7.45)*PI*4))*36:0)-(t<5.5?(1-ss(5.2,5.5,t))*260:0),t<5.55?.1:sar?.16+S(t*38)*.08:t>9.1?-.05:0,{yuz:yu,ag:t>9.2?'o':mut?'ac':0,lid:sar||(t>7.2&&t<7.33),gx:t>9.1?.9:.7,gy:t>9.1?.35:.4})}};
 if(!sar)sil();
 // Pitir
 {let x=mix(tx0,2560,at),y=Z-at*470+hop(1.2,75)+sok*1.2;const kor=t>5.45&&t<5.95,yaz=t>=6.35&&t<7.2,by=t>=9.45&&t<10.05,kap=t>=3.4&&t<4.1;let uçn=null;if(kap){const p=kis(KP,cl((t-3.45)/.62)*1.25);uçn=p[p.length-1]}if(yaz)uçn=ucYuz(cl((t-6.4)/.75));if(by)uçn=[px+S(t*26)*48+10,Z-112];
  if(kap)x=mix(tx0,2790,ss(3.4,3.5,t));let h=uçn||(t<3.3?e:t<5.2?[2990,1000]:t>8.9?[px,1100]:[SX(t),850]);let b=goz(x,y-120,h[0],h[1]);if(kosma&&S(t*4.4+1)>.2)b=[.95,0];
  const kq=yaz?.95:by?.8:kap?-.75:0;let sag;if(uçn){const L=95;sag={w:[uçn[0]+S(kq)*L,uçn[1]-C(kq)*L]}}else sag=kosma?[122,-110-S(t*22)*40]:[126,-95];
  let sol=t<1.25&&t>.42?[-120,-215]:kosma?[-118,-90+S(t*22+1)*48]:kor?[-60,-55]:[-122,-70];let els=[sol,sag];if(yaz||by)els=[sag,[122,-110]];
  kar('T',x,y,118,{t,gx:b[0],gy:b[1],f:kosma?.8:0,rot:kosma?.13:0,sq:kosma?1+S(t*22+1)*.08:at>0&&at<1?1.12:1,ag:bas?'gul':t<1.25?'o':kosma?'ac':t<4.35?'ac':t<5.4?'uz':kor?'dis':t<7.45?'gul':t<8.9?'ac':t<9.6?'o':'ac',lid:kirp(t,.13)||sar,kork:kor,ka:1,hava:at>.1,el:els});
  if(uçn)kalem(uçn[0],uçn[1],kq);else if(!sar){const s=1.18,hx=x+sag[0]*s,hy=y+sag[1]*s;kalem(hx+10,hy+62,-.16);cz(el(hx,hy,24),{d:RENK.T,kap:1,w:6})}
  if(t>=5.72&&t<6.05)unlem(x+10,y-330,1.5,'#ffa81f')}
 if(sar){sil();for(let i=0;i<9;i++){const q=i*.7+t*9,r=170+60*hs(i+Math.floor(t*12));cz(el(2560+C(q)*r*1.2,1110+S(q)*r*.75,30+20*hs(i),24),{d:'#e4dfd2',kap:1,w:4})}}
 // isaretler
 if(t>.45&&t<1.2){unlem(px,Z-400+sok,1.5);unlem(tx0,Z-400+sok,1.5)}
 if(t>=.42&&t<.7)for(let i=0;i<9;i++){const q=PI+i/8*PI,u=(t-.42)/.28;cz([[230+C(q)*(230+90*u),1200+S(q)*(200+90*u)],[230+C(q)*(300+130*u),1200+S(q)*(270+130*u)]],{w:13,c:'#ffa81f'})}
 if(kosma)for(const[x,o]of[[px,0],[tx0,1]])for(let i=0;i<3;i++)cz([[x-175-hs(i+boil)*18,Z-70-i*55],[x-235-hs(i+boil+4)*40,Z-66-i*55]],{w:7,c:'#7b8498'});
 if(t>4.75&&t<5.35){soru(px,Z-370,1.5);soru(tx0+5,Z-370,1.5)}
 if(t>7.5&&t<9)for(let i=0;i<6;i++){const u=(t-7.5-i*.13);if(u>0&&u<.9)kalp(SX(t)-120+i*66+S(u*7+i)*18,Z-590-u*230,34*cl(u*6)*(1-.3*u))}
 if(t>10.05)for(let i=0;i<5;i++){const q=PI*(1.2+i*.15);cz([[px+C(q)*200,Z-130+S(q)*200],[px+C(q)*245,Z-130+S(q)*245]],{w:9,c:'#ffa81f'})}
 if(t>9.0&&t<9.8)cz([[SX(t)+135,Z-470],[SX(t)+122,Z-435],[SX(t)+136,Z-420],[SX(t)+150,Z-435]],{d:'#6fcdf7',kap:1,w:5});
 // kagit dokusu
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='multiply';g.drawImage(DOKU,0,0);g.globalCompositeOperation='source-over'}
const DOKU=(()=>{const c=lay(),d=c.createImageData(W,H);for(let i=0;i<W*H;i++){const v=255-hs(i%9973+i*.00137)*17;d.data.set([v,v,v-2,255],i*4)}c.putImageData(d,0,0);return c.canvas})();
window.hazir=1;

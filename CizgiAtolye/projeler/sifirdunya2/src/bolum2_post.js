/* SIFIR DÜNYASI 2: motor üstü bağlar (dir.js + usta.js + hoppo.js + dino.js'den sonra) */
const KST={el:{}};SPK.S='SIS';const TERP={PA:[527,192,20],PH:[598,120,24]};
{/* yazı tipleri, SF/FS tanımları, önbellekli set katmanları */const st=document.createElement('style');st.textContent=`@font-face{font-family:PP;src:url(font/Poppins-Bold.ttf)}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2);unicode-range:U+0000-00FF}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-024F,U+1E00-1EFF}text[font-family="PP"]{font-family:PP,sans-serif;font-weight:normal}text[font-family="LG"]{font-family:LG,PP,sans-serif;font-weight:normal}`;document.head.appendChild(st);
 const L2=$('L2'),P=L2.parentNode,sv=L2.ownerSVGElement,d=document.createElementNS('http://www.w3.org/2000/svg','g');d.innerHTML=SF.defs+FS.icDefs+FS.ormanDef+FK.def+`<defs><linearGradient id="altZ" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".5" stop-color="#FFC83A"/><stop offset="1" stop-color="#D98A1E"/></linearGradient></defs>`;sv.insertBefore(d,sv.firstChild);
 const SK=document.createElementNS('http://www.w3.org/2000/svg','g');SK.id='SETK';P.insertBefore(SK,L2);
 /* yazı tipi önden yüklensin */document.fonts.load('20px PP','Şğı');document.fonts.load('20px LG','A0');document.fonts.load('20px LG','Ş')}
const SETC={};let _set=null;
const setCiz=t=>{const ad=setAt(t)[1],SK=$('SETK');let k=SETC[ad];if(!k){const a=ad.match(/^(\w+)(?:\((\d)\))?$/),ls=FS[a[1]](a[2]===undefined?undefined:+a[2]);k=SETC[ad]={ls,g:null}}
 if(_set!==ad){SK.innerHTML='';k.g=k.ls.map(l=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');if(!l.dyn)g.innerHTML=l.s();SK.appendChild(g);return g});_set=ad}
 const c=cam(t),sc=SCRL(t);k.ls.forEach((l,i)=>{const g=k.g[i],o=l.o?l.o(t):1;g.style.display=o<=.004?'none':'';if(o<=.004)return;const p=l.p,hz=l.hiz===undefined?1-p:l.hiz;g.setAttribute('opacity',o);g.setAttribute('transform',`translate(${540-c.x*c.z} ${c.gs-1500*c.z}) scale(${c.z}) translate(${(c.x-540)*p-420-(sc?sc*hz:0)} 570)`);if(l.dyn)g.innerHTML=l.dyn(t)})};
/* dudak: 0,1 sn'den kısa susmalar kapalı dudak olur */
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{const a=a0(w,t);return a>0&&a<.13?.13:a}}
{const b0=blinkAt,b=(id,u)=>b0(id,u,emoAt(id,u));blinkAt=(id,t,e)=>{if(!b0(id,t,e))return false;let n=1;for(let k=1;k<7&&b(id,t-k/60);k++)n++;for(let k=1;k<7&&b(id,t+k/60);k++)n++;return n>=6}}
/* gövde: yumuşatma + düşme/uçma dönmesi + koşu yayı + karın içeri */
const BY_={PA:170,PH:175,T:150,D:95,N:90,C:60,B:230};
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px}b.rot=r/8;b.px=x/8;const z=cam(t).z,ro=RTA(id,t),q=SQZ(t);if(q&&id!=='C'){b.sx*=1-.2*q;b.sy*=1+.09*q}
 if(ro){/* gövdenin ortasından dön (ayaktan değil) */const h=(BY_[id]||120)*z*(b.sy||1)*SCL(id,t),a0=b.rot*PI/180,a1=(b.rot+ro)*PI/180;b.px+=h*(Math.sin(a0)-Math.sin(a1));b.py+=-h*(Math.cos(a0)-Math.cos(a1));b.rot+=ro}
 b.py-=KSYK(id,t)*z;return b}}
{const tr0=track,P_=(id,t)=>track(id,t);track=(id,t)=>OVR(id,t,tr0(id,t),P_)}
{const d0=drawPofi;drawPofi=function(t,p,o){if(p.lid>.88&&p.eyes==='open')p={...p,eyes:'closed'};d0(t,p,o);const tp=TERP[CUR];$('Psweat').setAttribute('transform',tp?`translate(${tp[0]-606} ${tp[1]-268}) rotate(${tp[2]} 606 268)`:'');KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d1=drawPitir;drawPitir=function(t,q,o){if(q.lid>.88&&q.eyes==='open')q={...q,eyes:'closed'};d1(t,q,o)}}
/* yeni şirin Dino: yüz yönü bakıştan (yumuşak), kollar H'den, kaş/ağız duygudan */
const YWN=[];const DYAW=t=>{let s=0;for(let k=0;k<10;k++){const u=t-k*.03,o=u<0?0:lkx(u);s+=o}return s/10},lkx=t=>{const k=tkv('N','look',t,'SPK');let g=k.v,x=null;const o=POSC;if(Array.isArray(g))x=g[0];else if(g==='CAM')return 0;else if(g==='SPK'){const s=speakerAt(t);const id=s&&(SPK[s]||s);x=id==null?null:CAST[id]?track(id,t).x:OBJ[id]?OBJ[id][0]:null}else x=CAST[g]?track(g,t).x:OBJ[g]?(Array.isArray(OBJ[g])?OBJ[g][0]:null):null;if(x===null)return 0;const f=tkv('N','face',t,null).v;if(f==='L')return -.85;if(f==='R')return .85;return clamp((x-track('N',t).x)/420,-1,1)*.8};
{const D0=dinoSVG;const d1=DinoS;DinoS=(id,t,o)=>{let yw=0,ar=[0,0];try{yw=DYAW(t)}catch(e){}const e=emoAt(id,t),km=tkv(id,'emo',t,'neutral').v,hk=tkv(id,'H',t,'rest'),up=v=>v==='up'||(v&&v.m==='up')?[1,1]:v==='run'?[.55+.35*Q(t*12),.55-.35*Q(t*12)]:[.05,.05],a=up(hk.pv),b=up(hk.v),k=easeIO(clamp((t-hk.t0)/.25));ar=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
 const kork=['fear','nervous','shock'].includes(km),uy=km==='sleep';dinoSVG=p=>D0({...p,eyes:uy?'closed':km==='happy'||km==='excited'?(p.eyes==='closed'?'closed':'open'):p.eyes,yaw:yw,el:ar,kas:kork?1:0,mouth:km==='shock'||km==='surprise'?'o':kork?'sad':km==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
/* gölgeler */
const golge=t=>{const c=cam(t);const S=(e,id)=>{if(!e)return;const g=vis_(id,t)?GOL(id,t):null,w=track(id,t);if(g===null){e.style.display='none';return}e.style.display='';const yer=g==='y'?w.y:g;e.setAttribute('cy',c.gs+4-(yer+(id==='PA'||id==='PH'||id==='T'?14:0))*c.z);e.setAttribute('opacity',.36*(1-clamp((w.y-yer)/320))*Math.min(1,SCL(id,t)))};
 for(const id of ['PA','PH']){const s=$('slot_'+id);if(s&&s.style.display!=='none')S(s.querySelector('ellipse'),id)}S($('shT'),'T');S($('shD'),'D');S($('slotN').querySelector('ellipse'),'N');S($('slotB').querySelector('ellipse'),'B');const ce=$('slotC').querySelector('ellipse.shd,.shd');if(ce)ce.style.display='none'};
{const r0=render;render=T=>{const t=T;TNOW=t;TNOW_C=t;initShots();setCiz(t);r0(T);golge(TNOW);
 /* kedi sepetin içinde: ön yüzden önce, herkesten sonra çizilir */const C=$('slotC'),P=C.parentNode,PR=$('PR');if(PR.previousSibling!==C&&C.parentNode===PR.parentNode)PR.parentNode.insertBefore(C,PR)}}
/* sepetteki kedi sepetle birlikte sallanır ve küçülür */
{const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);const s=SPOZ(t);c.tilt=(c.tilt||0)*.3+(IC(t,[KED,t8])?0:s[3]||0);return c}}
/* kesmeye denk gelen tutuşlar kesmede bırakılmaz */
for(const p of USTA.points)for(const b of BLK){if(Math.abs(p.t0-b.t)<.035){p.t0=b.t-.0005;p.in=1e-5}if(Math.abs(p.t1-b.t)<.035){p.t1=b.t-.0004;p.out=1e-5}}
const HAZ=/#temiz/.test(location.hash);
/* altyazı kesmeden bir iki kare önce bitmez: kesme .1 sn içindeyse ona kadar kalır */
const KSNC=(e,t)=>{if(t<e||t>e+.1)return e;const q=SHOTS.find(z=>z.t>=e&&z.t<e+.1);return q?q.t-1e-4:e};
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<KSNC(Math.min(c[1],l.e+.12),t)&&!(SHN(t).t>l.e-.1&&SHN(t).t>c[0]+.05))cp=[c[0],c[1],c[2],l.who];const cg=$('cap');if(!cp||HAZ){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const nm={P:'POFİ',T:'PITIR',H:'HOPPO DAYI',S:'SİSTEM',A:'ANLATICI',B:'BIDIK'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',H:'#7FD0EE',S:'#8FE8FF',A:'#FFE2A0',B:'#C9A8FF'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};
/* el başta: kasketin/başın üstünde kopuk durmaz, gövde kenarına itilir (kol görünür) */
delete HG.allow.head;

/* ---------- BIDIK: kaş/ağız duygudan, pervane hızı, pelerin + kemer + kukuleta (onaylı çizime dokunmadan eklenir) ---------- */
const BKAS={anger:-1,focus:-.8,suspicion:-.75,effort:-1,deadpan:-.35,proud:-.3,mischief:-.55,sad:1,fear:1,nervous:.9,disappointed:.75,shock:.55,surprise:.3,relief:.45,confusion:.4,curiosity:.1},BYUK={shock:-16,surprise:-14,excited:-12,happy:-7,awe:-14,fear:-10,curiosity:-9,proud:-5,confusion:-6,deadpan:7,sleep:4,anger:4,focus:4},BAGZ={sad:'huz',disappointed:'huz',fear:'dal',nervous:'dal',anger:'duz',focus:'duz',suspicion:'duz',deadpan:'duz',effort:'dis',shock:'o',surprise:'o',awe:'o',confusion:'dal'};
let BIDT=0;
const BDY=t=>tkv('B','emo',t,'neutral').v,BORT=(M,t)=>{let s=0;const b=BLKT(t);for(let k=0;k<10;k++)s+=M[BDY(Math.max(b+1e-4,t-k/60))]||0;return s/10};
const PERV=t=>{const W=7,d=UY1-UY0;if(t<UY0)return W*t;const A=W*UY0;if(t<SES){const u=Math.min(t-UY0,d);return A+W*(u-u*u/(2*d))}const u=t-SES,q=Math.min(u,2);return A+W*d/2+q*q*5+Math.max(0,u-2)*20};
const PLR=t=>t>=t3||IC(t,[-9,t2],[t2b,t2c],[t2e,t2f])?!IC(t,[t5m,t5n]):0,KUKK=t=>IC(t,[-9,KUKC+.55],[t5j,t5k])?1-easeIO(RP(t,KUKC,KUKC+.24))*(t<t2?1:0):0;
const PLRZ=t=>{const r=IC(t,[t8,t8c])?1:IC(t,[t7,t8])?.6:IC(t,[SIM,t2])?.55:.22;return [Q(t*2.1)*14*r+Q(t*5.3)*7*r,r]};
const PELA=t=>{const [w,r]=PLRZ(t),a=-60*r;return `<path d="M-120 -372 Q-206 -330 -212 -196 Q${-226+a+w} -96 ${-236+a*1.6+w*2} ${-6-30*r} Q${-190+a+w*1.6} ${-26-20*r} ${-150+a*.6+w} ${2-10*r} Q-60 -22 0 0 Q60 -22 ${150+w*.4} 2 Q${196+w*.6} -20 ${236+w} -4 Q226 -96 212 -196 Q206 -330 120 -372Z" fill="#4B3590" stroke="${INK}" stroke-width="10"/><path d="M${-218+a*1.5+w*1.9} ${-26-30*r} Q${-186+a+w*1.5} ${-44-20*r} ${-148+a*.6+w} ${-16-10*r} M${150+w*.4} -16 Q${190+w*.6} -36 ${222+w} -22" fill="none" stroke="#FFD25A" stroke-width="8" stroke-linecap="round"/>`};
const PELO=()=>`<path d="M-166 -238 Q-190 -150 -172 -66 Q-162 -20 -132 -6 Q-150 -90 -132 -168 Q-124 -214 -104 -236 Q-140 -246 -166 -238Z" fill="#6A4CC0" stroke="${INK}" stroke-width="8"/><path d="M166 -238 Q190 -150 172 -66 Q162 -20 132 -6 Q150 -90 132 -168 Q124 -214 104 -236 Q140 -246 166 -238Z" fill="#6A4CC0" stroke="${INK}" stroke-width="8"/><path d="M-158 -70 Q0 -24 158 -70 L150 -40 Q0 8 -150 -40Z" fill="#8A5236" stroke="${INK}" stroke-width="8"/><g transform="translate(0 -32)"><path d="M-26 -22 H26 V22 H-26Z" fill="#FFD25A" stroke="${INK}" stroke-width="7"/><circle r="9" fill="#8E6ED6" stroke="${INK}" stroke-width="5"/></g><path d="M-104 -54 v34 h30 v-28Z M74 -48 v28 h30 v-34Z" fill="#B9793E" stroke="${INK}" stroke-width="6"/>`;
const KUKG_=(k,t)=>{/* kukuleta: açılırken alttan yukarı sıyrılır */const y=lerp(-170,-640,1-k),dy=-(1-k)*40;return `<clipPath id="kkc"><rect x="-260" y="-900" width="520" height="${900+y}"/></clipPath><g clip-path="url(#kkc)"><g transform="translate(0 ${dy})"><path d="M0 -604 C-120 -596 -206 -470 -200 -330 Q-196 -216 -150 -178 Q-126 -206 -132 -300 C-134 -404 -76 -430 0 -430 C76 -430 134 -404 132 -300 Q126 -206 150 -178 Q196 -216 200 -330 C206 -470 120 -596 0 -604Z" fill="#6A4CC0" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="M-150 -196 Q-140 -210 -142 -300 C-144 -414 -80 -442 0 -442 C80 -442 144 -414 142 -300 Q140 -210 150 -196" fill="none" stroke="#FFD25A" stroke-width="8"/><path d="M-120 -512 Q-70 -566 -6 -572" fill="none" stroke="#9B7EE0" stroke-width="12" stroke-linecap="round"/></g></g>`};
/* açık kukuleta: ensede toplanmış kumaş */
const KUKA=k=>{const q=1-k;return q<=.02?'':`<g transform="translate(0 ${lerp(-60,0,q)}) scale(${lerp(.8,1,q)} ${lerp(.4,1,q)})"><path d="M-172 -262 Q-214 -330 -150 -380 Q-60 -420 0 -412 Q60 -420 150 -380 Q214 -330 172 -262 Q0 -220 -172 -262Z" fill="#6A4CC0" stroke="${INK}" stroke-width="10"/><path d="M-160 -280 Q-186 -330 -138 -364 M160 -280 Q186 -330 138 -364" fill="none" stroke="#FFD25A" stroke-width="7" stroke-linecap="round"/></g>`};
const KASR=/<path d="M[-\d.]+ [-\d.]+ Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+" fill="none" stroke="#[0-9A-Fa-f]+" stroke-width="9" stroke-linecap="round"\/>/g;
{const b0=bidikSVG;bidikSVG=function(o){const t=BIDT,uy=BDY(t)==='sleep',kas=BORT(BKAS,t),yk=BORT(BYUK,t),ag=BAGZ[BDY(t)]||'gul';let h=b0({...o,eyes:uy?'closed':o.eyes,prop:PERV(t),mouth:'smile',brow:0,worry:0});
 const EY=-262,kb=(x,s)=>{const d=kas*13*s,y=EY-64+yk;return `<path d="M${x-34} ${y+d} Q${x} ${y-14+Math.abs(kas)*6} ${x+34} ${y-d}" fill="none" stroke="${INK}" stroke-width="9.01" stroke-linecap="round"/>`};
 h=h.replace(KASR,'');const i=h.indexOf('<path d="M-4 -98');
 if(!(o.amp>.1)){const m={gul:null,duz:'<path d="M-20 -178 H20"',huz:'<path d="M-26 -168 Q0 -190 26 -168"',dal:'<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0"'}[ag];if(m)h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"/,m);else if(ag==='o')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<ellipse cy="-176" rx="13" ry="16" fill="#8A2A3E" stroke="${INK}" stroke-width="7"/>`);else if(ag==='dis')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<rect x="-30" y="-190" width="60" height="24" rx="10" fill="#FFF" stroke="${INK}" stroke-width="7"/><path d="M-10 -189 V-167 M10 -189 V-167" stroke="${INK}" stroke-width="4"/>`)}
 const j=h.indexOf('<path d="M-4 -98');h=h.slice(0,j)+kb(-58,1)+kb(58,-1)+h.slice(j);
 if(PLR(t)){const p=h.indexOf('<path d="M0 -470');h=h.slice(0,p)+PELA(t)+KUKA(KUKK(t))+h.slice(p);const q=h.lastIndexOf('<circle cx="0" cy="-552"'),e=h.indexOf('/>',q)+2;const k=KUKK(t),kk=(k>0||t>KUKC&&t<KUKC+.55)?KUKG_(k,t):'';const j2=h.indexOf('<path d="M-4 -98');h=h.slice(0,j2)+PELO()+h.slice(j2,e)+(k>.02?kk+(k>.5?`<path d="M-8 -604 v-16" stroke="${INK}" stroke-width="8"/><ellipse cy="-624" rx="${Math.abs(Math.cos(PERV(t)))*50+6}" ry="10" fill="#FFD23F" stroke="${INK}" stroke-width="6"/>`:''):'')+h.slice(e)}
 return h}}
{const b1=BS;BS=(id,t,o)=>{BIDT=t;return b1(id,t,o)}}

/* kesmeyle aynı ana yazılmış ifade/bakış/el: ilk karede yerinde olsun (yoksa eski hâl tek kare parlar) */
for(const id in TL)for(const e of TL[id])if(!e.x&&!e.move)for(const q of SHOTS){const f=Math.ceil(q.t*60-1e-6)/60;if(e.t>q.t-.003&&e.t<=f+.0175){e.t=q.t-.002;break}}
for(const id in TL)TL[id].sort((a,b)=>a.t-b.t);
/* kesmeyle ekrana gelen kişinin yüzü önceki sahnenin duygusundan geçmez, ilk karede yerindedir */
for(const id in TL)for(let i=1;i<SHOTS.length;i++){const c=SHOTS[i].t,gor=vis_(id,c-.03);if(!vis_(id,c+.03))continue;const A=TL[id].filter(e=>e.emo&&e.t<=c+.005);const e=A[A.length-1];if(e&&e.t>=c-(gor?.016:.3))for(const q of A)if(q.t>=c-(gor?.016:.3))q.ani=1}
for(const [id,a,b,emo] of [['PA',t5b-.01,t5b+.02,'anger'],['T',342.1,342.2,'nervous']])for(const e of TL[id])if(e.emo&&e.t>=a&&e.t<=b)e.emo=emo;
/* Mırmır otururken tek karede yatmaz: önce çöker, sonra yatar (uyanırken tersi) */
{const G=[];{let u=null;for(const e of TL.C)if(e.emo){const k=e.emo==='sleep';if(u!==null&&k!==u)G.push([e.t,k]);u=k}}
const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);for(const [a,yat] of G){const k=yat?(t>=a-.24&&t<a?easeIO((t-a+.24)/.24):0):(t>=a&&t<a+.24?1-easeIO((t-a)/.24):0);if(k){c.sy*=1-.3*k;c.bas=50*k;if(k>.45)c.eyes='closed'}if(yat&&t>=a&&t<a+.2)c.sy*=1+.05*Q((t-a)/.2*DI)}return c};
const d0=drawCat;drawCat=function(t,c){d0(t,c);if(c.bas){const h=$('catHead');h.setAttribute('transform',h.getAttribute('transform').replace(/translate\(([-\d.e]+) ([-\d.e]+)\)/,(m,x,y)=>`translate(${x} ${+y+c.bas})`))}}}
/* sistem penceresi kesmeden önce kapanmış olur, yeni planda bir an küçülürken görünmez */
for(const w of WIN){const c=SHOTS.find(q=>q.t>=w.b-.002&&q.t<w.b+.19);if(c)w.b=c.t-.19}
/* yeni planda ilk karesi havada başlayan zıplama kesmeden sonraya alınır (kişi önceki planda görünmüyorsa) */
for(const id of Object.keys(TL)){let d=0;for(const e of TL[id])if(e.act==='jump'||e.act==='hop'){const c=SHOTS.find(q=>q.t>e.t+.06&&q.t<e.t+.45);if(c&&!vis_(id,c.t-.03)){e.t=c.t+.05;d=1}}if(d)TL[id].sort((a,b)=>a.t-b.t)}

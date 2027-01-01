/* NOEL BABA'NIN ÇIRAKLARI: motor üstü bağlar (dir.js + usta.js + hoppo/dino/kedi/fistik/noel'den sonra) */
const KST={el:{}};const TERP={PA:[527,150,20],PH:[598,120,24],PN:[640,150,26]};
{const st=document.createElement('style');st.textContent=`@font-face{font-family:PP;src:url(font/Poppins-Bold.ttf)}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2);unicode-range:U+0000-00FF}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-024F,U+1E00-1EFF}text[font-family="PP"]{font-family:PP,sans-serif;font-weight:normal}text[font-family="LG"],g[font-family="LG"] text{font-family:LG,PP,sans-serif;font-weight:normal}`;document.head.appendChild(st);
 const L2=$('L2'),P=L2.parentNode,sv=L2.ownerSVGElement,d=document.createElementNS('http://www.w3.org/2000/svg','g');d.innerHTML=SF.defs+NLS.DEF+CZR.DEF+ST.DEF;sv.insertBefore(d,sv.firstChild);
 const SK=document.createElementNS('http://www.w3.org/2000/svg','g');SK.id='SETK';P.insertBefore(SK,L2);
 document.fonts.load('20px PP','Şğı');document.fonts.load('20px LG','A0');document.fonts.load('20px LG','Ş')}
const SETC={};let _set=null;
const setCiz=t=>{const ad=setAt(t)[1],SK=$('SETK');let k=SETC[ad];if(!k){const a=ad.match(/^(\w+)(?:\((\d)\))?$/),ls=ST[a[1]](a[2]===undefined?undefined:+a[2]);k=SETC[ad]={ls,g:null}}
 if(_set!==ad){SK.innerHTML='';k.g=k.ls.map(l=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');if(!l.dyn)g.innerHTML=l.s();SK.appendChild(g);return g});_set=ad}
 const c=cam(t);k.ls.forEach((l,i)=>{const g=k.g[i],o=l.o?l.o(t):1;g.style.display=o<=.004?'none':'';if(o<=.004)return;const p=l.p;if(o<1)g.setAttribute('opacity',o);else g.removeAttribute('opacity');g.setAttribute('transform',`translate(${540-c.x*c.z} ${c.gs-1500*c.z}) scale(${c.z}) translate(${(c.x-540)*p} 0)`);if(l.dyn)g.innerHTML=l.dyn(t)})};
/* dudak: 0,1 sn'den kısa susmalar kapalı dudak olur */
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{if(!w||!DATA.AMP&&!AMP[w]||!AMP[w])return 0;const a=a0(w,t);return a>0&&a<.13?.13:a}}
{const b0=blinkAt,ON={};/* kare ızgarasında say: 6 kareden kısa kırpma yok, tek karelik titreme yok */const b=(id,i)=>{const k=id+i;if(!(k in ON)){const u=(i+.001)/60;ON[k]=!!b0(id,u,emoAt(id,u))}return ON[k]};blinkAt=(id,t,e)=>{const i=Math.round(t*60);if(!b(id,i))return false;let n=1;for(let k=1;k<8&&b(id,i-k);k++)n++;for(let k=1;k<8&&b(id,i+k);k++)n++;return n>=6}}
/* gövde: yumuşatma + düşme/uçma dönmesi + koşu yayı + karın içeri */
const BY_={PA:170,PH:175,PN:230,T:150,D:95,N:90,C:60,B:230};
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px}b.rot=r/8;b.px=x/8;const z=cam(t).z,ro=RTA(id,t),q=EZK(id,t);if(q){b.sx*=1+.17*q;b.sy*=1-.1*q}
 if(ro){/* gövdenin ortasından dön (ayaktan değil) */const h=(BY_[id]||120)*z*(b.sy||1)*SCL(id,t),a0=b.rot*PI/180,a1=(b.rot+ro)*PI/180;b.px+=h*(Math.sin(a0)-Math.sin(a1));b.py+=-h*(Math.cos(a0)-Math.cos(a1));b.rot+=ro}
 b.py-=KSYK(id,t)*z;return b}}
{const tr0=track,P_=(id,t)=>track(id,t);track=(id,t)=>OVR(id,t,tr0(id,t),P_)}
{const d0=drawPofi;drawPofi=function(t,p,o){if(p.lid>.88&&p.eyes==='open')p={...p,eyes:'closed'};d0(t,p,o);const tp=CUR!=='PN'&&SPV(CUR,t)?(CUR==='PH'?[612,232,26]:[592,226,26]):TERP[CUR];$('Psweat').setAttribute('transform',tp?`translate(${tp[0]-606} ${tp[1]-268}) rotate(${tp[2]} 606 268)`:'');KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d1=drawPitir;drawPitir=function(t,q,o){if(q.lid>.88&&q.eyes==='open')q={...q,eyes:'closed'};d1(t,q,o)}}
/* yeni şirin Dino: yüz yönü bakıştan (yumuşak), kollar H'den, kaş/ağız duygudan */
const YWN=[];const DYAW=t=>{let s=0;for(let k=0;k<10;k++){const u=t-k*.03,o=u<0?0:lkx(u);s+=o}return s/10},lkx=t=>{const k=tkv('N','look',t,'SPK');let g=k.v,x=null;const o=POSC;if(Array.isArray(g))x=g[0];else if(g==='CAM')return 0;else if(g==='SPK'){const s=speakerAt(t);const id=s&&(SPK[s]||s);x=id==null?null:CAST[id]?track(id,t).x:OBJ[id]?OBJ[id][0]:null}else x=CAST[g]?track(g,t).x:OBJ[g]?(Array.isArray(OBJ[g])?OBJ[g][0]:null):null;if(x===null)return 0;const f=tkv('N','face',t,null).v;if(f==='L')return -.85;if(f==='R')return .85;return clamp((x-track('N',t).x)/420,-1,1)*.8};
{const Dg=dinoSVG,D0=o=>DNSP(Dg(o),o);const d1=DinoS;DinoS=(id,t,o)=>{let yw=0,ar=[0,0];try{yw=DYAW(t)}catch(e){}const e=emoAt(id,t),km=tkv(id,'emo',t,'neutral').v,hk=tkv(id,'H',t,'rest'),up=v=>v==='up'||(v&&v.m==='up')?[1,1]:v==='run'?[.55+.35*Q(t*12),.55-.35*Q(t*12)]:[.05,.05],a=up(hk.pv),b=up(hk.v),k=easeIO(clamp((t-hk.t0)/.25));ar=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
 const kork=['fear','nervous','shock'].includes(km),uy=km==='sleep';dinoSVG=p=>D0({...p,eyes:uy?'closed':km==='happy'||km==='excited'?(p.eyes==='closed'?'closed':'open'):p.eyes,yaw:yw,el:ar,kas:kork?1:0,mouth:km==='shock'||km==='surprise'?'o':kork?'sad':km==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
/* gölgeler */
const golge=t=>{const c=cam(t);const S=(e,id)=>{if(!e)return;const g=vis_(id,t)?GOL(id,t):null,w=track(id,t);if(g===null){e.style.display='none';return}e.style.display='';const yer=g==='y'?w.y:g;e.setAttribute('cy',c.gs+4-(yer+(id==='PA'||id==='PH'||id==='T'||id==='O'?14:0))*c.z);e.setAttribute('opacity',.36*(1-clamp((w.y-yer)/320))*Math.min(1,SCL(id,t)))};
 for(const id of ['PA','PH','PN']){const s=$('slot_'+id);if(s&&s.style.display!=='none')S(s.querySelector('ellipse'),id)}S($('shT'),'T');S($('shD'),'D');S($('slotN').querySelector('ellipse'),'N');S($('slotB').querySelector('ellipse'),'B');const ce=$('slotC').querySelector('ellipse.shd,.shd');if(ce)ce.style.display='none'};
{const r0=render;render=T=>{TNOW=T;TNOW_C=T;initShots();setCiz(T);r0(T);golge(TNOW);KATM(TNOW)}}
/* katman: bazı anlarda kişi kızağın önünde, kedi Pofi'nin kucağında durur */
const KATM=t=>{const PR=$('PR'),C=$('slotC'),B=$('slotB'),N=$('slotN'),G=N.parentNode;
 if(t>=t12){if(G.lastChild!==C)G.appendChild(C)}else if(G.firstElementChild!==C)G.insertBefore(C,G.firstChild);
 if(IC(t,[t2,t2b])){if(B.parentNode===G)PR.parentNode.insertBefore(B,PR.nextSibling)}else if(B.parentNode!==G)G.insertBefore(B,N.nextSibling)};
/* kesmeye denk gelen tutuşlar kesmede bırakılmaz */
for(const p of USTA.points)for(const b of BLK){if(Math.abs(p.t0-b.t)<.035){p.t0=b.t-.0005;p.in=1e-5}if(Math.abs(p.t1-b.t)<.035){p.t1=b.t-.0004;p.out=1e-5}}
const HAZ=/#temiz/.test(location.hash);
/* altyazı kesmeden bir iki kare önce bitmez: kesme .1 sn içindeyse ona kadar kalır */
const KSNC=(e,t)=>{if(t<e||t>e+.1)return e;const q=SHOTS.find(z=>z.t>=e&&z.t<e+.1);return q?q.t-1e-4:e};
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<KSNC(Math.min(c[1],l.e+.12),t)&&!(SHN(t).t>l.e-.1&&SHN(t).t>c[0]+.05))cp=[c[0],c[1],c[2],l.who,l];const cg=$('cap');if(!cp||HAZ){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const nm={P:'POFİ',T:'PITIR',H:'HOPPO DAYI',B:'BIDIK',N:'NOEL BABA'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',H:'#7FD0EE',B:'#C9A8FF',N:'#FF9A94'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};
/* el başta: kasketin/başın üstünde kopuk durmaz, gövde kenarına itilir (kol görünür) */
delete HG.allow.head;
/* ---------- BIDIK: kaş/ağız duygudan, pervane hızı, pelerin + kemer + kukuleta (onaylı çizime dokunmadan eklenir) ---------- */
const BKAS={anger:-1,focus:-.8,suspicion:-.75,effort:-1,deadpan:-.35,proud:-.3,mischief:-.55,sad:1,fear:1,nervous:.9,disappointed:.75,shock:.55,surprise:.3,relief:.45,confusion:.4,curiosity:.1},BYUK={shock:-16,surprise:-14,excited:-12,happy:-7,awe:-14,fear:-10,curiosity:-9,proud:-5,confusion:-6,deadpan:7,sleep:4,anger:4,focus:4},BAGZ={sad:'huz',disappointed:'huz',fear:'dal',nervous:'dal',anger:'duz',focus:'duz',suspicion:'duz',deadpan:'duz',effort:'dis',shock:'o',surprise:'o',awe:'o',confusion:'dal'};
let BIDT=0;
const BDY=t=>tkv('B','emo',t,'neutral').v,BORT=(M,t)=>{let s=0;const b=BLKT(t);for(let k=0;k<10;k++)s+=M[BDY(Math.max(b+1e-4,t-k/60))]||0;return s/10};
const PERV=t=>7*t;
const KASR=/<path d="M[-\d.]+ [-\d.]+ Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+" fill="none" stroke="#[0-9A-Fa-f]+" stroke-width="9" stroke-linecap="round"\/>/g;
{const b0=bidikSVG;bidikSVG=function(o){const t=BIDT,uy=BDY(t)==='sleep',kas=BORT(BKAS,t),yk=BORT(BYUK,t),ag=BAGZ[BDY(t)]||'gul';let h=b0({...o,eyes:uy?'closed':o.eyes,prop:PERV(t),mouth:'smile',brow:0,worry:0});
 const EY=-262,kb=(x,s)=>{const d=kas*13*s,y=EY-64+yk;return `<path d="M${x-34} ${y+d} Q${x} ${y-14+Math.abs(kas)*6} ${x+34} ${y-d}" fill="none" stroke="${INK}" stroke-width="9.01" stroke-linecap="round"/>`};
 h=h.replace(KASR,'');const i=h.indexOf('<path d="M-4 -98');
 if(!(o.amp>.1)){const m={gul:null,duz:'<path d="M-20 -178 H20"',huz:'<path d="M-26 -168 Q0 -190 26 -168"',dal:'<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0"'}[ag];if(m)h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"/,m);else if(ag==='o')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<ellipse cy="-176" rx="13" ry="16" fill="#8A2A3E" stroke="${INK}" stroke-width="7"/>`);else if(ag==='dis')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<rect x="-30" y="-190" width="60" height="24" rx="10" fill="#FFF" stroke="${INK}" stroke-width="7"/><path d="M-10 -189 V-167 M10 -189 V-167" stroke="${INK}" stroke-width="4"/>`)}
 const j=h.indexOf('<path d="M-4 -98');h=h.slice(0,j)+kb(-58,1)+kb(58,-1)+h.slice(j);
 return h}}
{const b1=BS;BS=(id,t,o)=>{BIDT=t;return b1(id,t,o)}}
/* kesmeyle aynı ana yazılmış ifade/bakış/el: ilk karede yerinde olsun (yoksa eski hâl tek kare parlar) */
for(const id in TL)for(const e of TL[id])if(!e.x&&!e.move)for(const q of SHOTS){const f=Math.ceil(q.t*60-1e-6)/60;if(e.t>q.t-.003&&e.t<=f+.0175){e.t=q.t-.002;break}}
for(const id in TL)TL[id].sort((a,b)=>a.t-b.t);
/* kesmeyle ekrana gelen kişinin yüzü önceki sahnenin duygusundan geçmez, ilk karede yerindedir */
for(const id in TL)for(let i=1;i<SHOTS.length;i++){const c=SHOTS[i].t,gor=vis_(id,c-.03);if(!vis_(id,c+.03))continue;const A=TL[id].filter(e=>e.emo&&e.t<=c+.005);const e=A[A.length-1];if(e&&e.t>=c-(gor?.016:.3))for(const q of A)if(q.t>=c-(gor?.016:.3))q.ani=1}
/* Mırmır otururken tek karede yatmaz: önce çöker, sonra yatar (uyanırken tersi) */
{const G=[];{let u=null;for(const e of TL.C)if(e.emo){const k=e.emo==='sleep';if(u!==null&&k!==u)G.push([e.t,k]);u=k}}
const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);for(const [a,yat] of G){const k=yat?(t>=a-.24&&t<a?easeIO((t-a+.24)/.24):0):(t>=a&&t<a+.24?1-easeIO((t-a)/.24):0);if(k){c.sy*=1-.3*k;c.bas=50*k;if(k>.45)c.eyes='closed'}if(yat&&t>=a&&t<a+.2)c.sy*=1+.05*Q((t-a)/.2*DI)}return c};
const d0=drawCat;drawCat=function(t,c){d0(t,c);if(c.bas){const h=$('catHead');h.setAttribute('transform',h.getAttribute('transform').replace(/translate\(([-\d.e]+) ([-\d.e]+)\)/,(m,x,y)=>`translate(${x} ${+y+c.bas})`))}}}
/* sistem penceresi kesmeden önce kapanmış olur, yeni planda bir an küçülürken görünmez */
for(const w of WIN){const c=SHOTS.find(q=>q.t>=w.b-.002&&q.t<w.b+.19);if(c)w.b=c.t-.19}
/* yeni planda ilk karesi havada başlayan zıplama kesmeden sonraya alınır (kişi önceki planda görünmüyorsa) */
for(const id of Object.keys(TL)){let d=0;for(const e of TL[id])if(e.act==='jump'||e.act==='hop'){const c=SHOTS.find(q=>q.t>e.t+.06&&q.t<e.t+.45);if(c&&!vis_(id,c.t-.03)){e.t=c.t+.05;d=1}}if(d)TL[id].sort((a,b)=>a.t-b.t)}
/* ---------- ÇIRAK ŞAPKALARI ---------- */
/* kaş şapka şeridinin altına girip kırpılmaz */const KASI=(id,en)=>{const e=$(id),h=e.getAttribute('transform')||'';e.setAttribute('transform',h.replace(/translate\(0 ([-\d.e]+)\)/,(m,y)=>`translate(0 ${Math.max(+y,en)})`))};
const SPV=(id,t)=>SAPT[id]>t?0:1;const SPD=(id,t)=>{const u=t-SAPT[id];if(u>=.8)return [0,1];const k=clamp(u/.22);return [-(1-k*k)*340,u<.22?1:1-.16*Math.exp(-(u-.22)*9)*Math.cos((u-.22)*26)]};
{const s0=setupPofiTurn;setupPofiTurn=function(){s0();const a=el('g',{id:'CskP'},$('Ppofi'));a.style.display='none';const b=el('g',{id:'CskT'});b.style.display='none';$('Tfront').appendChild(b)}}
{const koy=(id,who,t,x,y,s,yaw,rot=0)=>{const g=$(id),v=SPV(who,t);g.style.display=v?'':'none';if(!v)return;const [dy,sq]=SPD(who,t);g.setAttribute('transform',`translate(${x+Math.sin(yaw)*26} ${y+dy}) rotate(${rot}) scale(${s} ${s*sq})`);g.innerHTML=CZR.sapka(6*Math.sin(t*2.1+x+y)+Math.sin(yaw)*10,undefined,undefined,.5)};
 const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);const c=CUR;if(c==='PN'){$('CskP').style.display='none';return}const v=SPV(c,t);koy('CskP',c,t,400,c==='PH'?214:224,c==='PH'?.8:.78,p.yaw||0);if(c==='PH'&&v)$('Hcap').style.display='none';if(c==='PA'){$('Phair').style.display=v?'none':'';if(v){KASI('PbrowL',-4);KASI('PbrowR',17)}}};
 const t0=drawPitir;drawPitir=function(t,q,o){t0(t,q,o);koy('CskT','T',t,400,250,.68,(q&&q.yaw)||0);if(SPV('T',t)){KASI('TbrowL',5);KASI('TbrowR',5)}};
 const b0=bidikSVG;bidikSVG=function(o){let h=b0(o);const t=TNOW_C;if(!SPV('B',t))return h;const [dy,sq]=SPD('B',t),i=h.indexOf('<line x1="0" y1="-510"'),j=h.indexOf('<path d="M-128 -400');if(i<0||j<0)return h;/* çırak şapkası takılıyken mavi kep altından görünmez, pervane kalır */return h.slice(0,u_(t)?j:i)+`<g transform="translate(0 ${-408+dy}) scale(.86 ${.6*sq})">${CZR.sapka(5*Math.sin(t*2))}</g>`+h.slice(i)};
}
const u_=t=>t-SAPT.B>=.2;
function DNSP(h,o){const t=TNOW_C;if(!SPV('N',t))return h;const [dy,sq]=SPD('N',t),i=h.lastIndexOf('</g>');return h.slice(0,i)+`<g transform="translate(${((o&&o.yaw)||0)*6.6} ${-262+dy*.6}) scale(.52 ${.52*sq})">${CZR.sapka(6*Math.sin(t*2.4))}</g>`+h.slice(i)}
RENK.PN=[['#3EC7B6','#FFD3B1'],['#2DA594','#F0A583']];

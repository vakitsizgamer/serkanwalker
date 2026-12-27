/* SIFIR DÜNYASI: motor üstü bağlar (dir.js + usta.js + hoppo.js + dino.js'den sonra) */
const KST={el:{}};SPK.S='SIS';const TERP={PA:[527,192,20],PH:[598,120,24]};
{/* yazı tipleri, SF/FS tanımları, önbellekli set katmanları */const st=document.createElement('style');st.textContent=`@font-face{font-family:PP;src:url(font/Poppins-Bold.ttf)}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2);unicode-range:U+0000-00FF}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-024F,U+1E00-1EFF}text[font-family="PP"]{font-family:PP,sans-serif;font-weight:normal}text[font-family="LG"]{font-family:LG,PP,sans-serif;font-weight:normal}`;document.head.appendChild(st);
 const L2=$('L2'),P=L2.parentNode,sv=L2.ownerSVGElement,d=document.createElementNS('http://www.w3.org/2000/svg','g');d.innerHTML=SF.defs+FS.icDefs+FS.ormanDef+`<defs><linearGradient id="altZ" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".5" stop-color="#FFC83A"/><stop offset="1" stop-color="#D98A1E"/></linearGradient></defs>`;sv.insertBefore(d,sv.firstChild);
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
const BY_={PA:170,PH:175,T:150,D:95,N:90,C:60};
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px}b.rot=r/8;b.px=x/8;const z=cam(t).z,ro=RTA(id,t),q=SQZ(t);if(q&&id!=='C'){b.sx*=1-.2*q;b.sy*=1+.09*q}
 if(ro){/* gövdenin ortasından dön (ayaktan değil) */const h=(BY_[id]||120)*z*(b.sy||1)*SCL(id,t),a0=b.rot*PI/180,a1=(b.rot+ro)*PI/180;b.px+=h*(Math.sin(a0)-Math.sin(a1));b.py+=-h*(Math.cos(a0)-Math.cos(a1));b.rot+=ro}
 b.py-=KSY(id,t)*z;return b}}
{const tr0=track,P_=(id,t)=>track(id,t);track=(id,t)=>OVR(id,t,tr0(id,t),P_)}
{const d0=drawPofi;drawPofi=function(t,p,o){if(p.lid>.88&&p.eyes==='open')p={...p,eyes:'closed'};d0(t,p,o);const tp=TERP[CUR];$('Psweat').setAttribute('transform',tp?`translate(${tp[0]-606} ${tp[1]-268}) rotate(${tp[2]} 606 268)`:'');KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d1=drawPitir;drawPitir=function(t,q,o){if(q.lid>.88&&q.eyes==='open')q={...q,eyes:'closed'};d1(t,q,o)}}
/* yeni şirin Dino: yüz yönü bakıştan (yumuşak), kollar H'den, kaş/ağız duygudan */
const YWN=[];const DYAW=t=>{let s=0;for(let k=0;k<10;k++){const u=t-k*.03,o=u<0?0:lkx(u);s+=o}return s/10},lkx=t=>{const k=tkv('N','look',t,'SPK');let g=k.v,x=null;const o=POSC;if(Array.isArray(g))x=g[0];else if(g==='CAM')return 0;else if(g==='SPK'){const s=speakerAt(t);const id=s&&(SPK[s]||s);x=id==null?null:CAST[id]?track(id,t).x:OBJ[id]?OBJ[id][0]:null}else x=CAST[g]?track(g,t).x:OBJ[g]?(Array.isArray(OBJ[g])?OBJ[g][0]:null):null;if(x===null)return 0;const f=tkv('N','face',t,null).v;if(f==='L')return -.85;if(f==='R')return .85;return clamp((x-track('N',t).x)/420,-1,1)*.8};
{const D0=dinoSVG;const d1=DinoS;DinoS=(id,t,o)=>{let yw=0,ar=[0,0];try{yw=DYAW(t)}catch(e){}const e=emoAt(id,t),km=tkv(id,'emo',t,'neutral').v,hk=tkv(id,'H',t,'rest'),up=v=>v==='up'||(v&&v.m==='up')?[1,1]:v==='run'?[.55+.35*Q(t*12),.55-.35*Q(t*12)]:[.05,.05],a=up(hk.pv),b=up(hk.v),k=easeIO(clamp((t-hk.t0)/.25));ar=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];if(hk.v==='run'&&KOSW('N',t)<.3&&!IC(t,[sA(115)+.8,DUZ]))ar=[.1,.1];
 const kork=['fear','nervous','shock'].includes(km),uy=km==='sleep';dinoSVG=p=>D0({...p,eyes:uy?'closed':km==='happy'||km==='excited'?(p.eyes==='closed'?'closed':'open'):p.eyes,yaw:yw,el:ar,kas:kork?1:0,mouth:km==='shock'||km==='surprise'?'o':kork?'sad':km==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
/* gölgeler */
const golge=t=>{const c=cam(t);const S=(e,id)=>{if(!e)return;const g=vis_(id,t)?GOL(id,t):null,w=track(id,t);if(g===null){e.style.display='none';return}e.style.display='';const yer=g==='y'?w.y:g;e.setAttribute('cy',c.gs+4-yer*c.z);e.setAttribute('opacity',.36*(1-clamp((w.y-yer)/320))*Math.min(1,SCL(id,t)))};
 for(const id of ['PA','PH']){const s=$('slot_'+id);if(s&&s.style.display!=='none')S(s.querySelector('ellipse'),id)}S($('shT'),'T');S($('shD'),'D');S($('slotN').querySelector('ellipse'),'N');const ce=$('slotC').querySelector('ellipse.shd,.shd');if(ce)ce.style.display='none'};
/* silinen el: Pofi'nin sol kolu sayılara dönüşürken saydamlaşır */
let SOLUK=t=>{const s=$('slot_PA');if(!s)return;const k=IC(t,[t8c,VKR+.4])?KF([[t8c,.2],[sA(136),.55],[sA(143),.6],[VKR,.15],[VKR+.4,0]],t)*(typeof FC!=='undefined'&&FC.sol?FC.sol(t):1):0;if(k<=0)return;/* kopyada id kalmaz: kol sırasından, el yerinden bulunur */const A=s.querySelectorAll('*'),h=KST.el.PA&&KST.el.PA[0],e_=[A[3],A[5]].filter(e=>e&&e.tagName==='path');for(const c of s.querySelectorAll('circle'))if(h&&Math.abs(c.getAttribute('cx')-h[0])<.01&&Math.abs(c.getAttribute('cy')-h[1])<.01)e_.push(c);for(const e of e_)e.setAttribute('opacity',1-k*.75)};
{const r0=render;render=T=>{const t=T;TNOW=t;TNOW_C=t;initShots();setCiz(t);r0(T);golge(TNOW);SOLUK(TNOW);
 /* kedi sepetin içinde: ön yüzden önce, herkesten sonra çizilir */const C=$('slotC'),P=C.parentNode,PR=$('PR');if(PR.previousSibling!==C&&C.parentNode===PR.parentNode)PR.parentNode.insertBefore(C,PR)}}
/* sepetteki kedi sepetle birlikte sallanır ve küçülür */
{const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);const s=SPOZ(t),q=SCL('C',t);c.sc*=q;c.tilt=(c.tilt||0)*.3+(s[3]||0);return c}}
/* kesmeye denk gelen tutuşlar kesmede bırakılmaz */
for(const p of USTA.points)for(const b of BLK){if(Math.abs(p.t0-b.t)<.035){p.t0=b.t-.0005;p.in=1e-5}if(Math.abs(p.t1-b.t)<.035){p.t1=b.t-.0004;p.out=1e-5}}
const HAZ=/#temiz/.test(location.hash);
/* altyazı kesmeden bir iki kare önce bitmez: kesme .1 sn içindeyse ona kadar kalır */
const KSNC=(e,t)=>{if(t<e||t>e+.1)return e;const q=SHOTS.find(z=>z.t>=e&&z.t<e+.1);return q?q.t-1e-4:e};
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<KSNC(Math.min(c[1],l.e+.12),t)&&!(SHN(t).t>l.e-.1&&SHN(t).t>c[0]+.05))cp=[c[0],c[1],c[2],l.who];const cg=$('cap');if(!cp||HAZ){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const son=t>=sA(207)-.3,nm={P:'POFİ',T:'PITIR',H:'HOPPO DAYI',S:'SİSTEM',A:son?'???':'ANLATICI'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',H:'#7FD0EE',S:'#8FE8FF',A:son?'#D98CFF':'#FFE2A0'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};
/* el başta: kasketin/başın üstünde kopuk durmaz, gövde kenarına itilir (kol görünür) */
delete HG.allow.head;

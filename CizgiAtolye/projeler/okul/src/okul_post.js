/* OKUL: motor üstü bağlar (dir.js + usta.js + hoppo.js + dino.js'den sonra) */
const KST={el:{}};
const gorun=(id,t)=>cek(t).v.includes(id);
/* durağan set bir kez çizilir, kamerayla yalnız kaydırılır */
const SETK={};for(const [k,f] of [['sinif',OKL.sinif],['eski',OKL.eski]]){const g=el('g',{id:'SETK_'+k});g.innerHTML=f();$('L2').parentNode.insertBefore(g,$('L2'));SETK[k]=g}
/* dudak: 0,1 sn'den kısa susmalar kapalı dudak olur */
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{const a=a0(w,t);return a>0&&a<.13?.13:a}}
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const c=BLKT(t),b=b1(id,t,o,d);/* yalnız gövdenin KENDİ kayması ortalanır; kamera/yer anlık kalır, kesme karesi eski kamerayla karışmaz */let r=b.rot,x=b.px-o[id].x,n=1;for(let k=1;k<7;k++){const u=t-k/60+1e-6;if(u<c)break;const O=POS(u),q=b1(id,u,O,d);r+=q.rot;x+=q.px-O[id].x;n++}b.rot=r/n;b.px=o[id].x+x/n;if(id==='B'&&'uc'&&BUC(t)){b.rot+=3*Math.sin(t*3)}
 if(id==='PK'&&t>27.7)b.rot+=2*Math.sin(t*6);return b}}
const BUC=t=>ICI(t,[KR(C4)-1e-6,KR(C7)-1e-6]);
{const k0=track;track=function(id,t){const w=k0(id,t);if(id==='B'&&BUC(t))return {...w,y:w.y+Math.sin(t*4.2)*13};return w}}
{const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
/* Dino: yüz yönü bakıştan, kollar H'den, kaş/ağız duygudan (sifirdunya3'ten) */
const N_YON=t=>{const k=tkv('N','look',t,'CAM').v;if(Array.isArray(k))return clamp((k[0]-track('N',t).x)/420,-1,1)*.8;return 0};
{const D0=dinoSVG,d1=DinoS;DinoS=(id,t,o)=>{let yw=0;for(let k=0;k<10;k++)yw+=N_YON(Math.max(BLKT(t)+1e-4,t-k*.02))/10;const e=tkv(id,'emo',t,'neutral').v,hk=tkv(id,'H',t,'rest'),up=v=>v==='up'?[1,1]:[.05,.05],a=up(hk.pv),b=up(hk.v),k=easeIO(clamp((t-hk.t0)/.25)),ar=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];dinoSVG=p=>D0({...p,yaw:yw,el:ar,kas:0,mouth:e==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
const BKAS={anger:-1,focus:-.8,suspicion:-.75,effort:-1,deadpan:-.35,proud:-.3,mischief:-.55,sad:1,fear:1,nervous:.9,disappointed:.75,shock:.55,surprise:.3,relief:.45,confusion:.4,curiosity:.1},BYUK={shock:-16,surprise:-14,excited:-12,happy:-7,awe:-14,fear:-10,curiosity:-9,proud:-5,confusion:-6,deadpan:7,sleep:4,anger:4,focus:4},BAGZ={sad:'huz',disappointed:'huz',fear:'dal',nervous:'dal',anger:'duz',focus:'duz',suspicion:'duz',deadpan:'duz',effort:'dis',shock:'o',surprise:'o',awe:'o',confusion:'dal'};
const KASR=/<path d="M[-\d.]+ [-\d.]+ Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+" fill="none" stroke="#[0-9A-Fa-f]+" stroke-width="9" stroke-linecap="round"\/>/g;
let BIDT=0;
const BDY=t=>tkv('B','emo',t,'neutral').v,BORT=(M,t)=>{let s=0;const b=BLKT(t);for(let k=0;k<10;k++)s+=M[BDY(Math.max(b+1e-4,t-k/60))]||0;return s/10};
const PERV=t=>BUC(t)?t*34:t*7;
{const b0=bidikSVG;bidikSVG=function(o){const t=BIDT,kas=BORT(BKAS,t),yk=BORT(BYUK,t),ag=BAGZ[BDY(t)]||'gul';let h=b0({...o,prop:PERV(t),mouth:'smile',brow:0,worry:0});
 const EY=-262,kb=(x,s)=>{const d=kas*13*s,y=EY-64+yk;return `<path d="M${x-34} ${y+d} Q${x} ${y-14+Math.abs(kas)*6} ${x+34} ${y-d}" fill="none" stroke="${INK}" stroke-width="9.01" stroke-linecap="round"/>`};
 h=h.replace(KASR,'');if(!(o.amp>.1)){const m={gul:null,duz:'<path d="M-20 -178 H20"',huz:'<path d="M-26 -168 Q0 -190 26 -168"',dal:'<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0"'}[ag];if(m)h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"/,m);else if(ag==='o')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<ellipse cy="-176" rx="13" ry="16" fill="#8A2A3E" stroke="${INK}" stroke-width="7"/>`);else if(ag==='dis')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<rect x="-30" y="-190" width="60" height="24" rx="10" fill="#FFF" stroke="${INK}" stroke-width="7"/><path d="M-10 -189 V-167 M10 -189 V-167" stroke="${INK}" stroke-width="4"/>`)}
 const j=h.indexOf('<path d="M-4 -98');return h.slice(0,j)+kb(-58,1)+kb(58,-1)+h.slice(j)}}
{const b1=BS;BS=(id,t,o)=>{BIDT=t;return b1(id,t,o)}}
/* kedi: ön sırada uyur, perde gümbürtüsünde bir gözünü açar */
{const c0=CSt;CSt=function(t,o){const c=c0(t,o);c.sc*=CSC;c.pose='loaf';if(c.eyes!=='closed'){c.lid=.45;c.mouth='w'}c.tail=0;return c}}
/* kesmeyle aynı ana yazılmış ifade/bakış/el: ilk karede yerinde olsun (yoksa eski hâl tek kare parlar) */
for(const id in TL)for(const e of TL[id])if(!e.x&&!e.move)for(const q of SHOTS){const f=Math.ceil(q.t*60-1e-6)/60;if(e.t>q.t-.003&&e.t<=f+.0175){e.t=q.t-.002;break}}
for(const id in TL)TL[id].sort((a,b)=>a.t-b.t);
/* kesmeyle ekrana gelen kişinin yüzü önceki sahnenin duygusundan geçmez, ilk karede yerindedir */
for(const id in TL)for(let i=1;i<SHOTS.length;i++){const c=SHOTS[i].t,gor=gorun(id,c-.03);if(!gorun(id,c+.03))continue;const A=TL[id].filter(e=>e.emo&&e.t<=c+.005);const e=A[A.length-1];if(e&&e.t>=c-(gor?.016:.3))for(const q of A)if(q.t>=c-(gor?.016:.3))q.ani=1}
/* çizim sonrası: set seçimi, gölgeler, konuşan adı */
{const r0=render;render=function(T){const t=T,h=HAT(t);TNOW=t;TNOW_C=t;initShots();const c=cam(t),L=`translate(${540-c.x*c.z} ${c.gs-1500*c.z}) scale(${c.z})`;for(const k in SETK){const on=(k==='eski')===h;SETK[k].style.display=on?'':'none';if(on)SETK[k].setAttribute('transform',L)}
 r0(T);const G=(e,ok)=>{if(e)e.style.display=ok?'':'none'};
 const s=$('slotB').querySelector('.shd');G(s,!BUC(t));const k=$('slot_PK');if(k&&h){const e=k.querySelector('ellipse');G(e,false)}
 const mas=t>=KR(C20)-1e-6&&t<KR(C21)-1e-6;G($('shD'),!mas);const n=$('slotN').querySelector('ellipse');G(n,!mas);G($('shC'),false);/* birlikte ödev: ön sıradakiler masanın önünde durur */{const pr=$('PR'),kc=$('slotC'),kn=$('slotN'),kd=$('slotD');if(mas){if(pr.nextSibling!==kd){pr.after(kd,kn,kc)}}else if(kc.nextElementSibling!==kn){$('slotB').before(kc,kn);$('slotB').after(kd)}}if(mas){G($('shT'),false);G(s,false);const p=$('slot_PA');if(p)G(p.querySelector('ellipse'),false)}}}
/* altyazı: kesmede biter, konuşanın adı doğru; yüzden uzak (üstte) */
drawCap=function(t){let cp=null;const b=cek(t).t;for(const l of L)for(const c of l.caps){const n=SHOTS.find(z=>z.t>l.e-.12&&z.t<l.e+.5),e=Math.min(l.e+.3,n?n.t-1e-4:9e9);if(t>=c[0]&&t<e&&!(b>l.e-.12))cp=[c[0],c[1],c[2],l.who]}const cg=$('cap');if(!cp){cg.style.display='none';return}cg.style.display='';
 const [l1,l2]=cp[2].split('|'),two=!!l2,yA=two?262:282;$('capA').textContent=l1;$('capB').textContent=l2||'';$('capA').setAttribute('y',yA);$('capB').setAttribute('y',yA+64);
 const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+70,h=two?160:96,top=yA-62;$('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);
 const nm={P:'POFİ',T:'PITIR',B:'BIDIK',H:'HOPPO DAYI'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',B:'#C9A8FF',H:'#7FD0EE'}[cp[3]],nw=nm.length*19+34;$('capName').textContent=nm;$('capPill').setAttribute('x',540-w/2+24);$('capPill').setAttribute('y',top-22);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+24+nw/2);$('capName').setAttribute('y',top+7);
 const k=clamp((t-cp[0])/.12);cg.setAttribute('transform',`translate(540 ${top+h/2}) scale(${.88+.12*easeOut(k)}) translate(-540 ${-(top+h/2)})`);cg.setAttribute('opacity',k)};
/* kapı eşiği: Hoppo çıkana kadar yalnız kapı boşluğundan görünür, gölgesi de dışarı düşmez */
{const g=el('g');g.innerHTML='<clipPath id="kpC" clipPathUnits="userSpaceOnUse"><rect id="kpR" x="0" y="-400" width="10" height="2600"/></clipPath>';$('stage').insertBefore(g,$('stage').firstChild);
const r1=render;render=function(T){r1(T);const a=KR(C9),u=easeIO(clamp((T-a-.18)/.2)),on=T>=a-1e-6&&u<1&&T<KR(C10)-1e-6,k=$('slot_PH'),pr=$('PR');if(on){const c=cam(T),X=x=>540+(x-c.x)*c.z,x0=X(lerp(1470,1180,u)),x1=X(lerp(1750,1960,u));$('kpR').setAttribute('x',x0);$('kpR').setAttribute('width',x1-x0)}
 for(const e of [k,pr])if(e){if(on)e.setAttribute('clip-path','url(#kpC)');else e.removeAttribute('clip-path')}const s=k&&k.querySelector('ellipse');if(s)s.style.opacity=on?u*(+s.getAttribute('opacity')||1):''}}

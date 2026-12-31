/* YARIŞMA: motor üstü bağlar (dir.js + usta.js + hoppo.js + dino.js'den sonra) */
const KST={el:{}};
const gorun=(id,t)=>cek(t).v.includes(id);
{const k0=track;track=function(id,t){const w=k0(id,t);return YK[id]?{...w,y:YK[id](t)+w.mvx.dy*0}:w}}
/* çekim odağı: belirli yükseklik ekranda sabit; platform/vinç/düşüş kayması eklenir */
{const c0=cam0;cam0=function(t){const c=c0(t),s=SHOTS[c.i];return {...c,gs:s.y0+(s.a0+(s.sp?s.sp(t):0))*c.z}}}
/* durağan katmanlar bir kez çizilir */
const SETK={};for(const [k,f] of [['gok',YRS.gok],['arena',YRS.arena],['s0',()=>YRS.seyirci(0)],['s1',()=>YRS.seyirci(1)],['s2',()=>YRS.seyirci(2)],['kenar',YRS.kenar]]){const g=el('g',{id:'SETK_'+k});g.innerHTML=f();$('L2').parentNode.insertBefore(g,$('L2'));SETK[k]=g}
const COS=t=>{let v=0;for(const [a,b,g] of [[0,1.6,.8],[10.2,12,1],[17.5,20.4,1],[25.7,26,1],[42.4,48.1,1],[55.2,55.75,1]])v=Math.max(v,g*clamp((t-a)/.15)*clamp((b-t)/.3));return v};
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{const a=a0(w,t);return a>0&&a<.13?.13:a}}
const DSM={B:[OL.B0,OL.B1],T:[OL.T0,OL.T1],PA:[OL.P0,OL.P1],PH:[OL.H0,OL.H1]};
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const c=BLKT(t),b=b1(id,t,o,d);let r=b.rot,x=b.px-o[id].x,n=1;for(let k=1;k<7;k++){const u=t-k/60+1e-6;if(u<c)break;const O=POS(u),q=b1(id,u,O,d);r+=q.rot;x+=q.px-O[id].x;n++}b.rot=r/n;b.px=o[id].x+x/n;
 const D_=DSM[id];if(D_&&t>D_[0]&&t<D_[1]+1.4&&(id!=='B'||t<5)){const u=t-D_[1];if(u<0){const q=clamp((t-D_[0])/.12);b.sy*=1+.09*q;b.sx*=1-.06*q;b.rot+=7*Math.sin((t-D_[0])*13)*q}else{const w=Math.exp(-4.2*u)*Math.sin(13*u+1.2);const g=clamp(u/.066);b.sy*=lerp(1.09,1-.17*w,g);b.sx*=lerp(.94,1+.13*w,g)}}
 if(JOL(id,t)){b.rot+=2.2*Math.sin(t*1.9+id.charCodeAt(0));if(o[id])b.sy*=1+.012*Math.sin(t*4.2)}return b}}
/* gölge yalnız basılan yerde */
{const d0=drawPofi;drawPofi=function(t,p,o){show('JcapP',CUR==='PA'&&JOL('PA',t-.05));show('JcapH',CUR==='PH'&&JOL('PH',t-.05));d0(t,p,o);KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d0=drawPitir;drawPitir=function(t,q,o){show('JcapT',JOL('T',t-.05));d0(t,q,o)}}
const N_YON=t=>{const k=tkv('N','look',t,'CAM').v,x=track('N',t).x;const h=k==='PH'?400:k==='PA'?290:k==='T'?track('T',t).x:k==='C'?552:k==='CAM'?x:k==='EK'?545:k==='ROW'?560:Array.isArray(k)?k[0]:x;return clamp((h-x)/330,-1,1)*.8};
{const D0=dinoSVG,d1=DinoS;DinoS=(id,t,o)=>{let yw=0;for(let k=0;k<10;k++)yw+=N_YON(Math.max(BLKT(t)+1e-4,t-k*.02))/10;const e=tkv(id,'emo',t,'neutral').v;dinoSVG=p=>D0({...p,yaw:yw,el:[.05,LEV(t)],kas:0,mouth:e==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
const BKAS={anger:-1,focus:-.8,suspicion:-.75,effort:-1,deadpan:-.35,proud:-.3,mischief:-.55,sad:1,fear:1,nervous:.9,disappointed:.75,shock:.55,surprise:.3,relief:.45,confusion:.4,curiosity:.1},BYUK={shock:-16,surprise:-14,excited:-12,happy:-7,awe:-14,fear:-10,curiosity:-9,proud:-5,confusion:-6,deadpan:7,sleep:4,anger:4,focus:4},BAGZ={sad:'huz',disappointed:'huz',fear:'dal',nervous:'dal',anger:'duz',focus:'duz',suspicion:'duz',deadpan:'duz',effort:'dis',shock:'o',surprise:'o',awe:'o',confusion:'dal'};
const KASR=/<path d="M[-\d.]+ [-\d.]+ Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+" fill="none" stroke="#[0-9A-Fa-f]+" stroke-width="9" stroke-linecap="round"\/>/g;
let BIDT=0;
const BDY=t=>tkv('B','emo',t,'neutral').v,BORT=(M,t)=>{let s=0;const b=BLKT(t);for(let k=0;k<10;k++)s+=M[BDY(Math.max(b+1e-4,t-k/60))]||0;return s/10};
{const b0=bidikSVG;bidikSVG=function(o){const t=BIDT,kas=BORT(BKAS,t),yk=BORT(BYUK,t),ag=BAGZ[BDY(t)]||'gul';let h=b0({...o,prop:t*7,mouth:'smile',brow:0,worry:0});
 const EY=-262,kb=(x,s)=>{const d=kas*13*s,y=EY-64+yk;return `<path d="M${x-34} ${y+d} Q${x} ${y-14+Math.abs(kas)*6} ${x+34} ${y-d}" fill="none" stroke="${INK}" stroke-width="9.01" stroke-linecap="round"/>`};
 h=h.replace(KASR,'');if(!(o.amp>.1)){const m={gul:null,duz:'<path d="M-20 -178 H20"',huz:'<path d="M-26 -168 Q0 -190 26 -168"',dal:'<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0"'}[ag];if(m)h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"/,m);else if(ag==='o')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<ellipse cy="-176" rx="13" ry="16" fill="#8A2A3E" stroke="${INK}" stroke-width="7"/>`)}
 const j=h.indexOf('<path d="M-4 -98');h=h.slice(0,j)+kb(-58,1)+kb(58,-1)+h.slice(j);if(JOL('B',t-.05)){const i=h.lastIndexOf('</g>');h=h.slice(0,i)+YRS.jB+h.slice(i)}return h}}
{const b1=BS;BS=(id,t,o)=>{BIDT=t;return b1(id,t,o)}}
/* kedi: hep uyur; kazanınca taç iner */
{const c0=CSt;CSt=function(t,o){const c=c0(t,o);c.sc*=CSC;c.pose='loaf';c.tail=0;c.crown=t>=46.84;c.crownT=46.84;c.sy=1+.022*Math.sin(t*2.4);return c}}
for(const id in TL)for(const e of TL[id])if(!e.x&&!e.move)for(const q of SHOTS){const f=Math.ceil(q.t*60-1e-6)/60;if(e.t>q.t-.003&&e.t<=f+.0175){e.t=q.t-.002;break}}
for(const id in TL)TL[id].sort((a,b)=>a.t-b.t);
for(const id in TL)for(let i=1;i<SHOTS.length;i++){const c=SHOTS[i].t,gor=gorun(id,c-.03);if(!gorun(id,c+.03))continue;const A=TL[id].filter(e=>e.emo&&e.t<=c+.005);const e=A[A.length-1];if(e&&e.t>=c-(gor?.016:.3))for(const q of A)if(q.t>=c-(gor?.016:.3))q.ani=1}
{const r0=render;render=function(T){const t=T;TNOW=t;TNOW_C=t;initShots();const c=cam(t),yo=1500,L=(dy=0,dx=0)=>`translate(${540-c.x*c.z+dx} ${c.gs-1500*c.z+dy}) scale(${c.z})`;const alt=(c.gs-0)/c.z,ust=alt-1920/c.z<1100,k=COS(t);/* görünür yükseklik aralığı: alt sınır (gs-1920)/z */const taban=(c.gs-1920)/c.z;
 for(const q in SETK){const g=SETK[q],on=q==='gok'||taban<1500;g.style.display=on?'':'none';if(!on)continue;const j=q==='s0'?0:q==='s1'?1:q==='s2'?2:-1;g.setAttribute('transform',L(j<0?0:-(3+k*15)*c.z*Math.abs(Math.sin(t*(3+k*6)+j*1.1)),j<0?0:4*c.z*Math.sin(t*1.4+j)))}
 r0(T);const G=(e,ok)=>{if(e)e.style.display=ok?'':'none'};
 /* gölgeler: ayak tablanın üstündeyken tablada, havada/jölede yok */
 const z=c.z;for(const [id,e] of [['PA',$('slot_PA')&&$('slot_PA').querySelector('ellipse')],['PH',$('slot_PH')&&$('slot_PH').querySelector('ellipse')],['T',$('shT')],['B',$('slotB').querySelector('.shd')],['N',$('slotN').querySelector('.shd')],['D',$('shD')],['C',$('shC')]]){if(!e)continue;const w=track(id,t),yer={PA:620+RZ(t),PH:1190+PB(t),T:620,B:620,N:1190+PB(t),C:620+RZ(t),D:w.y}[id],ok=gorun(id,t)&&Math.abs(w.y-yer)<3&&!JOL(id,t);G(e,ok&&id!=='C');if(ok&&id!=='C'){e.setAttribute('cy',scr(0,w.y,t)[1]+5*z);e.setAttribute('rx',{PA:96,PH:118,T:92,B:78,N:62,D:62}[id]*z);e.setAttribute('ry',10*z);e.setAttribute('opacity','.28')}}}}
drawCap=function(t){let cp=null;const b=cek(t);for(const l of L)for(const c of l.caps){const n=SHOTS.find(z=>z.t>l.e-.12&&z.t<l.e+.5),e=Math.min(l.e+.3,n?n.t-1e-4:9e9,...[OL.T0,OL.P0,OL.H0].filter(z=>z>c[0]));if(t>=c[0]&&t<e&&!(b.t>l.e-.12))cp=[c[0],c[1],c[2],l.who,l.e]}const cg=$('cap');if(!cp||ICI(t,[KR(CT.q)-1e-6,KR(CT.r)-1e-6])){cg.style.display='none';return}cg.style.display='';
 if(cp[2].includes('|')&&b.tek!==0){const q=cp[2].split('|');cp[2]=t<cp[0]+(cp[4]-cp[0])*q[0].length/(q[0].length+q[1].length)?q[0]:q[1]}const [l1,l2]=cp[2].split('|'),two=!!l2,h=two?160:96,top=b.cy-h/2,yA=top+62;$('capA').textContent=l1;$('capB').textContent=l2||'';$('capA').setAttribute('y',yA);$('capB').setAttribute('y',yA+64);
 const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+70;$('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);
 const nm={P:'POFİ',T:'PITIR',B:'BIDIK',H:'HOPPO DAYI'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',B:'#C9A8FF',H:'#7FD0EE'}[cp[3]],nw=nm.length*19+34;$('capName').textContent=nm;$('capPill').setAttribute('x',540-w/2+24);$('capPill').setAttribute('y',top-22);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+24+nw/2);$('capName').setAttribute('y',top+7);
 const k=clamp((t-cp[0])/.12);cg.setAttribute('transform',`translate(540 ${top+h/2}) scale(${.88+.12*easeOut(k)}) translate(-540 ${-(top+h/2)})`);cg.setAttribute('opacity',k)};
$('zzz').setAttribute('visibility','hidden');

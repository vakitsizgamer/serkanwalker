/* 12 KAT: motor üstü bağlar (dir.js + usta.js'den sonra) */
const KST={el:{}};SPK.Z='ZR';
/* dudak: 0,1 sn'den kısa susmalar kapalı dudak (A) olur, tek başına kalan şekil silinir; Pıtır'da A gerçekten kapalı dudak çizer */
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{const a=a0(w,t);return a>0&&a<.13?.13:a}}
/* göz kırpma ya tam olur ya hiç: 6 kareden kısa kalacaksa başlamaz */
{const b0=blinkAt,b=(id,u)=>b0(id,u,emoAt(id,u));blinkAt=(id,t,e)=>{if(!b0(id,t,e))return false;let n=1;for(let k=1;k<7&&b(id,t-k/60);k++)n++;for(let k=1;k<7&&b(id,t+k/60);k++)n++;return n>=6}}
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px-(o[id]?0:0)}b.rot=r/8;b.px=x/8;return b}}
{const tr0=track,P_=(id,t)=>track(id,t);track=(id,t)=>OVR(id,t,tr0(id,t),P_)}
{const d0=drawPofi;drawPofi=function(t,p,o){if(p.lid>.88&&p.eyes==='open')p={...p,eyes:'closed'};d0(t,p,o);KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d1=drawPitir;drawPitir=function(t,q,o){if(q.lid>.88&&q.eyes==='open')q={...q,eyes:'closed'};d1(t,q,o)}}
/* zombi renkleri: Hoppo (RENKZ), Pıtır (nitelik), Dino (metin) */
const HZK=t=>t>GIR-1&&t<ILC?1:0;
const RENKZ=t=>{const k=HZK(t);return {PH:k?[['#3EC7B6','#93C46A'],['#2DA594','#6A9A48'],['#FFFFFF','#EDFFA0'],['stroke-width="13"','stroke-width="21"']]:[['#3EC7B6','#38A9C4'],['#2DA594','#2B86A3'],['stroke-width="13"','stroke-width="21"']]}};
const KMX=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
let TEL_=null;const TREN={'#FF9EC4':'#A9D66A','#F27BAA':'#78AE4A','#FF6FA3':'#8CBF55','#FF5F8F':'#7FA84A'};
const boyaT=t=>{if(!TEL_)TEL_=[...$('slotT').querySelectorAll('[fill],[stroke]')].map(e=>[e,TREN[e.getAttribute('fill')]?e.getAttribute('fill'):null,TREN[e.getAttribute('stroke')]?e.getAttribute('stroke'):null,e.getAttribute('fill')==='#FFFFFF'&&+e.getAttribute('rx')>50]).filter(q=>q[1]||q[2]||q[3]);
 const b=TBY(t)<.61&&t<DNS?0:RP(TBY(t),.6,1),k=TKL(t),g0=t>=ILC?0:Math.max(b,RP(t,sA(134),sA(146)-.4)),r0=t>=ILC?0:RP(t,t9,t10);for(const [e,f,s,g] of TEL_){const kk=/TarmL|ThandL/.test(e.id)?Math.max(k,b):/TarmR|ThandR/.test(e.id)?Math.max(r0,b):b;if(f)e.setAttribute('fill',KMX(f,TREN[f],kk));if(s)e.setAttribute('stroke',KMX(s,TREN[s],kk));if(g)e.setAttribute('fill',KMX('#FFFFFF','#E6FF8A',g0))}};
{const D0=dinoSVG;const d1=DinoS;DinoS=(id,t,o)=>{const n=d1(id,t,o);if(t<ILC&&t>=t4){n.svg=n.svg.split('#8ED67A').join('#86B58A').split('#CFEFB8').join('#C3DCB8').split('#C6EFA6').join('#A9CFA0').replace(/fill="#FFF" stroke="#1B1B1F" stroke-width="6"/g,'fill="#D4FF4A" stroke="#1B1B1F" stroke-width="6"').replace(/r="15"/g,'r="8"').replace(/r="6" fill="#FFF"/g,'r="3" fill="#FFF"')
  +(t>DON+.35?'':'')}
 if(t<DON+.35&&t>=t4){const K=INK,g='#86B58A',w=Math.abs(CS(RP(t,DON,DON+.7)*DI));n.svg=`<g stroke-linejoin="round"><path d="M10 -60 Q${90+Q(t*2)*20} -40 ${150+Q(t*2)*20} -100 Q100 -14 0 -26Z" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cx="-38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cx="38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cy="-95" rx="74" ry="84" fill="${g}" stroke="${K}" stroke-width="8"/><ellipse cy="-215" rx="92" ry="80" fill="${g}" stroke="${K}" stroke-width="8"/><path d="M-14 -304 L0 -336 L14 -304Z M-14 -262 L0 -292 L14 -262Z M-14 -214 L0 -244 L14 -214Z M-14 -160 L0 -190 L14 -160Z M-13 -110 L0 -138 L13 -110Z" fill="#A9CFA0" stroke="${K}" stroke-width="6"/></g>`;n.svg=`<g transform="scale(${Math.max(.4,w)} 1)">${n.svg}</g>`}
 else if(t<DON+.7&&t>=t4)n.svg=`<g transform="scale(${Math.max(.4,Math.abs(CS(RP(t,DON,DON+.7)*DI)))} 1)">${n.svg}</g>`;
 if(IC(t,[KOL-.2,KOL+.25])){const u=Math.sin(RP(t,KOL-.2,KOL+.25)*DI);n.x+=46*u*cam(t).z;n.svg=`<g transform="rotate(${14*u})">${n.svg}</g>`}return n}}
/* gölgeler: derinlikteki kişinin gölgesi ayağının altında; arabada/havada yok */
const golge=t=>{const c=cam(t);const S=(e,id)=>{if(!e)return;const g=GOL(id,t),w=track(id,t);if(g===null){e.style.display='none';return}e.style.display='';const yer=g==='y'?w.y:g;e.setAttribute('cy',c.gs+4-yer*c.z);e.setAttribute('opacity',.36*(1-clamp((w.y-yer)/320)))};
 for(const id of ['PA','PH']){const s=$('slot_'+id);if(s&&s.style.display!=='none')S(s.querySelector('ellipse'),id)}S($('shT'),'T');S($('shD'),'D');const n=$('slotN').querySelector('ellipse');S(n,'N')};
{const r0=render;render=T=>{r0(T);golge(TNOW);boyaT(TNOW);
 {/* Mırmır birinin başındayken önde çizilir (şapkaya gömülü ya da havada durmaz) */const C=$('slotC'),B=IC(TNOW,[KED,KED+.35])||CKA.some(q=>TNOW>=q[0]&&TNOW<q[1]),P=C.parentNode;if(B){if(P.lastElementChild!==C)P.appendChild(C)}else if(P.lastElementChild===C)P.insertBefore(C,$('slotN'))}
 /* camdan düşen/yükselen: delik kenarının arkasında kal */const cl=IC(T,[KIR,t8]);for(const [i,id] of [['slot_PH','PH'],['slotT','T']]){const e=$(i);if(cl){let c=$('dlkc');if(!c){c=el('clipPath',{id:'dlkc'},$('stage').querySelector('defs'));el('path',{id:'dlkp'},c)}const p=(x,y)=>scr(x,y,T).join(' ');$('dlkp').setAttribute('d',`M${p(-2000,2000)} L${p(3000,2000)} L${p(3000,150)} L${p(1010,150)} L${p(1010,-74)} L${p(3000,-74)} L${p(3000,-1500)} L${p(-2000,-1500)} L${p(-2000,-74)} L${p(330,-74)} L${p(330,150)} L${p(-2000,150)}Z`);e.setAttribute('clip-path','url(#dlkc)')}else e.removeAttribute('clip-path')}
 /* mutfak kapısından çıkan: sağ sövenin arkasına girer; asansördeki Dino: yalnız kapı aralığından görünür */
 {const kl=(n,e,on,X0,X1)=>{if(!e)return;if(!on){if(e.getAttribute('clip-path')==='url(#'+n+')')e.removeAttribute('clip-path');return}let r=$(n+'r');if(!r){const c=el('clipPath',{id:n},$('stage').querySelector('defs'));r=el('rect',{id:n+'r'},c)}const a=scr(X0,2600,TNOW),b=scr(X1,-900,TNOW);r.setAttribute('x',a[0]);r.setAttribute('y',a[1]);r.setAttribute('width',Math.max(0,b[0]-a[0]));r.setAttribute('height',b[1]-a[1]);e.setAttribute('clip-path','url(#'+n+')')};
  kl('kpT',$('slotT'),IC(TNOW,[eA(119)+.2,tM]),-2000,1476);kl('kpD',$('slotD'),IC(TNOW,[eA(119)+.55,tM]),-2000,1476);const ac=104*YVS(RP(TNOW,AC4,AC4+.55));kl('asN',$('slotN'),IC(TNOW,[AC4,AC4+.6]),1130-ac,1130+ac)}}}
/* çatıda Pofi'yi izleyen kamera */
{const c0=cam0;cam0=t=>{const c=c0(t);if(t>=aR(173,.03)&&t<VAR-.2&&SHN(t).fix.z===.95){const f=u=>clamp(track('PA',u).x+195,560,1955);let x=0;for(let k=0;k<10;k++)x+=f(t-k*.05);return {...c,x:x/10}}return c}}
/* Mırmır bindiği başla birlikte zıplar, ezilir ve eğilir (yüze düşmez, havada kalmaz) */{const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);for(const [p,q,h] of CKA)if(t>=p&&t<q&&o[h]){const b=bodyCommon(h,t,o,DNA.pofi),r=b.rot*PI/180,x=(c.x-o[h].x)*b.sx,y=(c.y-o[h].y)*b.sy;c.x=b.px+x*Math.cos(r)-y*Math.sin(r);c.y=b.py+x*Math.sin(r)+y*Math.cos(r);c.tilt=(c.tilt||0)+b.rot*.8}return c}}
/* kat değişimine denk gelen tutuşlar: kesmeden önceki son karede el bırakmaz, sonraki ilk karede zaten tutuyordur */
for(const p of USTA.points)for(const b of BLK){if(Math.abs(p.t0-b.t)<.035){p.t0=b.t-.0005;p.in=1e-5}if(Math.abs(p.t1-b.t)<.035){p.t1=b.t-.0004;p.out=1e-5}}
const HAZ=/#temiz/.test(location.hash);
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<Math.min(c[1],l.e+.12)&&!(t>l.e-.03&&SHN(t).t>l.e-.1))cp=[c[0],c[1],c[2],l.who];const cg=$('cap');if(!cp||HAZ){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const z=t<sA(152)-.3?'TELSİZ':t<sA(154)-.3?'???':'HIRILTI BABA',nm={P:'POFİ',T:'PITIR',H:'HOPPO DAYI',Z:z}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',H:'#7FD0EE',Z:'#C6E87A'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};

/* Mırmır Pofi'nin başındayken saç kıvrımı kedinin altında kalır (karnının önünde karalama gibi durmasın) */
{const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);if(CUR==='PA'&&CKA.some(q=>q[2]==='PA'&&t>=q[0]&&t<q[1]))$('Phair').style.display='none'}}

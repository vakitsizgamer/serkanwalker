/* NOEL BABA'NIN ÇIRAKLARI dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FRG: çekim listesi.
   a-b film zamanı · y hız · v görünenler · k [x,z,gs] ya da uçlar [[u,x,z,gs],..] · V sesler [film a, film b, çekim içi başlangıç, altyazı kelime aralığı]
   e etiket [metin '|', başlangıç, bitiş, y, boy, renk] · d karakteri yana al · emo/look o çekim için duygu/bakış · m açık mühür sayısı, mu o mührün açıldığı an · ms:0 gösterge yok */
const FRG=[
 {a:.5,b:2.55,h:16,v:['N','T'],emo:{T:'shock',N:'shock'},k:[[0,-1420,.42,1345],[.5,-760,.44,1345],[1.3,300,.48,1350],[2.05,440,.5,1350]],V:[[3.88,5.68,.1]],e:[['GÖKTEN KIZAK|DÜŞTÜ!',0,99,250,150]]},
 {a:10.4,b:12.05,v:['PN','T','N','C'],k:[[0,880,.78,1370],[1.65,880,.82,1370]],V:[[11.1,12.47,.2]],e:[['NOEL BABA MI?!',.5,99,300,120]]},
 {a:59.05,b:61.7,v:['PN','T','C'],k:[[0,985,.9,1370],[2.65,985,.94,1370]],V:[[59.1,61.62,.04]],m:0,gk:1,e:[['TEK KURAL:|DOKUNMA!',.5,99,0,145]]},
 {a:67.9,b:69.5,v:['PN'],k:[[0,655,1.3,1370],[1.6,655,1.45,1372]],V:[[68.22,69.64,.05,67.6,69.7]],m:0,e:[['HATIRLAMIYOR!',.5,99,0,125]]},
 {a:102.38,b:103.96,y:.96,sr:6,k:[[0,650,.45,1370],[.95,700,.44,1370],[1.58,1420,.44,1370]],V:[[101.32,102.9,.02,101.2,102.9]],m:0,e:[['UÇUYORLAR!',.76,99,0,140]]},
 {a:138.8,b:142.2,v:['PN','PH'],k:[[0,530,1.06,1560],[3.4,530,1.18,1570]],V:[[138.82,139.96,.03,138.5,140],[140.33,142.45,1.26]],m:0,e:[['SIKIŞTILAR!',.15,99,0,140]]},
 {a:190.3,b:192.6,v:['C'],k:[[0,-182,1.7,1800],[2.3,-182,1.85,1830]],V:[[192.72,194.88,.12,192.1,195]],m:0,mu:.34,h:22,e:[['KENDİ KENDİNE|AÇILDI!',.9,99,0,125]]},
 {a:230.1,b:232.35,sr:14,v:['B'],k:[[0,1400,.95,1370],[2.25,1400,1.02,1370]],V:[[230.14,232.32,.04,230,232.15]],m:1,e:[['UYANDI!',.05,99,0,180]]},
 {a:293.6,b:295.3,v:['PN','T'],k:[[0,825,.96,1470],[1.7,825,1.0,1480]],V:[[293.58,295.2,.03,293.55,295.2]],m:1,mu:.1,h:24},
 {a:298.0,b:299.9,k:[[0,512,.385,1210],[1.9,512,.385,1210]],V:[[295.62,297.28,.04]],m:2,e:[['TERS DÖNDÜLER!',.5,99,0,115]]},
 {a:320.85,b:322.5,v:['C'],k:[[0,540,1.66,2330],[1.65,540,1.8,2440]],V:[[320.88,322.34,.05,320.9,322.6]],m:2,e:[['HÂLÂ UYUYOR!',.5,99,0,130]]},
 {a:413.3,b:415.0,v:['T','B','C'],k:[[0,-890,1.03,1370],[1.7,-890,1.08,1370]],V:[[413.36,414.9,.05,413.35,414.95]],m:2,mu:.1,e:[['KUTU|KONUŞUYOR!',.4,99,0,140]]},
 {a:440.2,b:442.0,v:['PA','T','PN'],emo:{PA:'nervous'},k:[[0,560,.77,1440],[1.8,560,.79,1450]],V:[[441.17,442.78,.1,441.1,442.8]],m:3,e:[['SİHİR BİTİYOR!',.5,99,0,120]]},
 {a:450.75,b:452.25,v:['PN'],k:[[0,930,1.2,1740],[1.5,930,1.32,1790]],V:[[450.78,452.24,.02]],m:3},
 {a:515.05,b:518.1,v:['T','PA'],k:[[0,960,.98,1370],[3.05,960,1.06,1370]],V:[[515.1,518.1,.03,514.9,518.0]],m:3,mu:.1,e:[['AĞLIYOR?!',1.75,99,0,160]]},
 {a:518.45,b:519.65,v:['PA'],k:[[0,1250,1.08,1370],[1.2,1250,1.13,1370]],V:[[518.5,519.62,.03]],m:4},
 {a:528.85,b:530.3,v:['T'],k:[[0,800,1.2,1370],[1.45,830,1.32,1372]],V:[[528.88,530.24,.02,528.8,530.2]],m:4,e:[['DOKUNMA PITIR!',.45,99,0,112,'#FF6A5A']]},
 {a:530.46,b:531.195,y:.23,v:['T','PA'],emo:{T:'awe',PA:'nervous'},isik:1,k:[[0,975,1.0,1370],[.735,985,1.05,1372]],V:[[64.32,65.46,.75]],m:4,e:[["NOEL BABA'NIN ÇIRAKLARI",0,99,405,90],['TAM BÖLÜM KANALDA!',.15,99,520,88,'#FFF']],son:1}
];
{let z=0;for(const c of FRG){c.t0=z;z+=Math.round((c.b-c.a)/(c.y||1)*60)/60;c.t1=z}}
const FSURE=FRG[FRG.length-1].t1;let FT=0,FC=FRG[0];
/* sesler: [cekim, film a, film b, fragman başı] */
const FVO=[];FRG.forEach((c,i)=>c.V.forEach(([a,b,d,wa,we])=>FVO.push({i,a,b,wa,we,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);FVO.forEach(v=>v.who=FLINE(v.a,v.b).who);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b),w0=l.w.filter(q=>(q[0]+q[1])/2>(v.wa||v.a)&&(q[0]+q[1])/2<(v.we||v.b)),A0=w0[0][0],A1=w0[w0.length-1][1],ES=x=>v.at+.02+(x-A0)/(A1-A0)*(v.b-v.a-.07)/* kelime zamanları tahmindir: kesilen sese yayılır */,w=w0.map(q=>[ES(q[0]),ES(q[1]),q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>(FRG[v.i].h||19)||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;if(!k)f[0][2]=f[0][2][0].toLocaleUpperCase('tr')+f[0][2].slice(1);FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP.forEach((c,j)=>{const n=FCAP[j+1],q=FRG[c.i];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,q.t0);if(!n||n.i!==c.i)c.e=Math.max(c.e,q.t1);c.e=Math.min(c.e,q.t1)});
/* ağız fragmandaki sesi izler: söz başka film anından gelse de dudak tutar, sözü olmayanın ağzı oynamaz */
{const KM=w=>w==='P'&&CUR?CAST[CUR].amp:w==='T'&&CURT?CAST[CURT].amp:w,VV=w=>FVO.find(v=>v.who===w&&FT>=v.at&&FT<v.at+v.b-v.a),DL=v=>v.a+FT-v.at-Math.min(FC.b-1e-3,FC.a+(FT-FC.t0)*(FC.y||1));
 const a0=amp;const AG=w=>{const k=KM(w);return FC.ag&&FC.ag[k]||k};amp=(w,t)=>{const v=VV(AG(w));return v?a0(FC.ag?v.who:w,t+DL(v)):0};const v0=visAt;visAt=(w,t)=>{const v=VV(AG(w));return v?v0(FC.ag?v.who:w,t+DL(v)):'X'}}
/* kamera */
initShots();SH_.length=0;for(const c of [...FRG].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FKM=(c,t)=>{const k=c.k,u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
const VUR=()=>FC===FRG[0]||FC.son?1:1+.055*Math.exp(-(FT-FC.t0)*13);/* kesmede kısa kamera vuruşu */
cam0=t=>{const [x,z,gs]=FKM(FC,t);const s=(FC.sr||0)*Math.exp(-(FT-FC.t0)*2.6);return {x:x+s*Q(FT*47)/z,z:z*VUR(),gs:gs+s*.8*Q(FT*39+1),i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FKM(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
{const k0=tkv;tkv=(id,k,t,d)=>{const f=k==='look'?FC.look:k==='emo'?(typeof FC.emo==='object'?FC.emo[id]:FC.emo):0;return f?{...k0(id,k,t,d),v:f,pv:f}:k0(id,k,t,d)}}
/* yalnız bu fragmanda: karakteri arkadaki çiçekten ayırmak için yana al, zemini dikey kare için aşağı uzat, gereksiz eşyayı gizle */
{const t0=track;track=(id,t)=>{const p=t0(id,t),d=FC.d&&FC.d[id];return d?{...p,x:p.x+(d[0]===undefined?d:d[0]),y:p.y+(d[1]||0)}:p}}
for(const k in SETC)delete SETC[k];_set=null;
SCENE.overlay=()=>'';drawCap=()=>{$('cap').style.display='none'};
/* üst yazı */
const INKF='#17102E';
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="${INKF}" stroke-width="${fs*.24}" stroke-linejoin="round" fill="${INKF}" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,INKF),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
el('g',{id:'fragU'},$('stage'));
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],B:['BIDIK','#C9A8FF'],N:['NOEL BABA','#FF9A94']};
let FMS=null;const OLC=s=>{if(!FMS)FMS=el('text',{x:0,y:-500,'font-size':60},$('stage'));FMS.textContent=s;return FMS.getComputedTextLength()};
const OLCF=(s,fs)=>{if(!FMS)OLC('a');FMS.setAttribute('font-size',fs);FMS.style.fontFamily='LG';FMS.textContent=s.replace(/İ/g,'I');const w=FMS.getComputedTextLength();FMS.style.fontFamily='';FMS.setAttribute('font-size',60);return w};
function altyazi(T){const c=FCAP.find(q=>T>=q.s-1e-6&&T<q.e-1e-4)/* kesmede önceki altyazı bir kare kalmasın */;if(!c||FRG[c.i].s===0||T<.42/* kamera açılırken yüzün üstüne gelmesin */)return '';
 const sp=OLC('a a')-OLC('aa'),W=c.r.map(r=>r.map(q=>OLC(q[2]))),w=W.map(r=>r.reduce((a,b)=>a+b+sp,-sp)),mw=Math.max(...w)+72,h=c.r.length*78+34,y=FC.sy||1412;let s='';
 c.r.forEach((r,j)=>{let x=540-w[j]/2;r.forEach((q,m)=>{const on=T>=q[0]-.03&&T<(r[m+1]?r[m+1][0]-.03:q[1]+.3);s+=`<text x="${x}" y="${y+72+j*78}" font-size="60" fill="${on?'#FFE23D':'#FFF'}">${q[2]}</text>`;x+=W[j][m]+sp})});
 const [nm,cl]=FCOL[c.who],nw=nm.length*23+44,x0=540-mw/2,k=Math.min(1,.9+.1*clamp((T-c.s)/.1));
 return `<g transform="translate(540 ${y+h/2}) scale(${k}) translate(-540 ${-(y+h/2)})"><rect x="${x0}" y="${y}" width="${mw}" height="${h}" rx="30" fill="#14121E" fill-opacity=".86"/><rect x="${x0+24}" y="${y-34}" width="${nw}" height="50" rx="22" fill="${cl}"/><text x="${x0+24+nw/2}" y="${y+2}" font-size="32" text-anchor="middle" fill="#1B1B1F">${nm}</text>${s}</g>`}
/* omurga: altın kutunun beş mührü; çekimden çekime yalnız açılır. mu anında bir mühür daha kırılır */
const MGOS=(T,u)=>{const c=FC,n=c.m,ac=c.mu===undefined?0:clamp((u-c.mu)/.55),i0=FRG.indexOf(c);let x=540,y=150,s=1;if(c.gk){const k=easeIO(clamp((u-1.5)/.4));y=lerp(560,150,k);s=lerp(1.5,1,k)*Math.max(.01,back(clamp((u-.02)/.25)));if(u>.5&&u<1.5)y=560;y=150;s=Math.max(.01,back(clamp((u-.05)/.28)))}
 const vur=c.mu!==undefined&&u>c.mu?1+.12*Math.exp(-(u-c.mu)*6):1,tit=n>=4&&c.mu===undefined?(c.son?5:2.4)*Q(T*47):0;
 let h=`<path d="M-330 -62 H330 Q356 -62 356 -36 V36 Q356 62 330 62 H-330 Q-356 62 -356 36 V-36 Q-356 -62 -330 -62Z" fill="#26235C" stroke="#1B1B1F" stroke-width="22"/><path d="M-330 -62 H330 Q356 -62 356 -36 V36 Q356 62 330 62 H-330 Q-356 62 -356 36 V-36 Q-356 -62 -330 -62Z" fill="#26235C" stroke="#FFD65A" stroke-width="10"/>`,ust='';
 for(let i=0;i<5;i++){const X=-264+i*132,acik=i<n,simdi=i===n&&ac>0,k=acik?1:simdi?ac:0;
  h+=`<circle cx="${X}" r="44" fill="#15123F" stroke="#FFD65A" stroke-width="6"/>`;
  if(k>0){const p=Math.min(1,k*2.2);h+=`<circle cx="${X}" r="${f2(38*p)}" fill="#FFE27A"/><circle cx="${X}" r="${f2(26*p)}" fill="#FFF6C8"/><path transform="translate(${X} 0) scale(${f2(p*(1+.06*Q(T*5+i)))})" d="M0 -24 Q4 -4 24 0 Q4 4 0 24 Q-4 4 -24 0 Q-4 -4 0 -24Z" fill="#FF9A3D"/>`}
  if(k<1){const q=`<g transform="translate(${X+(i===4?tit:0)} 0) scale(1.36)">${CZR.muhur(0,0,k)}</g>`;ust+=q}}
 return `<g transform="translate(${x} ${y}) scale(${f2(s*vur)})">${h}${ust}</g>`};
const f2=v=>(+v).toFixed(3);
el('linearGradient',{id:'fIsk',x1:0,y1:1,x2:0,y2:0},$('stage').querySelector('defs')).innerHTML='<stop offset="0" stop-color="#FFF6C0" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD84A" stop-opacity=".55"/><stop offset="1" stop-color="#FFC21F" stop-opacity="0"/>';
const KISIK=(T,t)=>{const k=easeIO(clamp((t-530.56)/.6));if(k<=0)return '';const [x,z,gs]=FKM(FC,t),X=540+(960-x)*z,Y0=gs-150*z,H=560*k;let h='';
 for(let i=0;i<5;i++){const a=(i-2)*.2+.035*Q(T*1.7+i*2),w=26+14*Q(T*2.3+i*1.9),x0=X+(i-2)*46*z;h+=`<path d="M${f2(x0-20)} ${f2(Y0)} L${f2(x0+H*Math.sin(a)-w-22*k)} ${f2(Y0-H*Math.cos(a))} L${f2(x0+H*Math.sin(a)+w+22*k)} ${f2(Y0-H*Math.cos(a))} L${f2(x0+20)} ${f2(Y0)}Z" fill="url(#fIsk)" opacity="${f2(.5+.2*Q(T*3+i*2.1))}"/>`}
 for(let i=0;i<14;i++){const p=(T*.42+i*.618)%1,q=i*2.399,xx=X+Q(q)*110*z*(.5+p*.7),yy=Y0-p*H*.95,r=(9+5*Q(q*3))*Math.sin(Math.PI*p)*k;if(r>1)h+=`<path transform="translate(${f2(xx)} ${f2(yy)}) scale(${f2(r/24)})" d="M0 -24 Q4 -4 24 0 Q4 4 0 24 Q-4 4 -24 0 Q-4 -4 0 -24Z" fill="#FFF3B0" stroke="#F0A91E" stroke-width="5"/>`}
 return h};
function ust(T,t){const c=FC,u=T-c.t0;let h=c.isik?KISIK(T,t):'';
 if(c.m!==undefined)h+=MGOS(T,u);
 for(const [tx,a,b0,y0,fs,rk,cx] of c.e||[]){const y=y0?y0+fs*.5:250+fs*.9;const b=b0===99?c.t1-c.t0:b0;if(u<a||u>=b-1e-4)continue;const k=u-a<.2&&c!==FRG[0]?Math.max(.01,back(clamp((u-a+.03)/.2))):1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const g=OLCF(s,fs),f=fs*(g>950?950/g:1);h+=buyuk(s,cx||540,y+j*fs*1.02,f,k*z,-3+(c===FRG[0]?1.2*Q(T*47)*Math.exp(-u*1.2):0),rk||(j?'#FF6A5A':'#FFE23D'))})}
 if(c.iz){const p=cam(t),q=track(c.iz,t),k=back(clamp((u-.5)/.22)),x=540+(q.x-p.x)*p.z,y=p.gs+6;if(k>0)h+=`<g transform="translate(${x} ${y}) scale(${k*(1+.04*Q(T*12))})"><ellipse rx="215" ry="46" fill="none" stroke="${INKF}" stroke-width="22" stroke-dasharray="52 26"/><ellipse rx="215" ry="46" fill="none" stroke="#FF3B4E" stroke-width="12" stroke-dasharray="52 26"/></g>`}
 if(c.son){const y=1500+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="${INKF}" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
function rf(T){FT=T;let c=FRG[0];for(const q of FRG)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0)*(c.y||1));render(t);$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

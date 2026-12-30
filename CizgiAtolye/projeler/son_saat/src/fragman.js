/* DÜNYANIN SON SAATİ dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FR: çekim listesi.
   a-b film zamanı · y hız · v görünenler · k [x,z,gs] ya da uçlar [[u,x,z,gs],..] · V sesler [film a, film b, çekim içi başlangıç, altyazı kelime başı]
   e etiket [metin '|', başlangıç, bitiş, y, boy, renk] · d karakteri yana al · emo/look o çekim için duygu/bakış · m sayaç [[u,kalan sn],..] (yalnız azalır) */
const FR=[
 {a:75.2,b:77.55,v:['PA','B'],emo:{PA:'nervous',B:'fear'},dm:0,em:'telas',kd:[[0,-60,-135],[2.35,-130,-135]],k:[[0,1475,.84,1370],[2.35,1485,.92,1372]],V:[[75.56,77.82,.05]],e:[['SAKIN|BAKMA!',0,99,195,145]]},
 {a:19.9,b:22.3,v:['PA','B'],emo:{PA:'fear',B:'fear'},look:[1030,1500],k:[[0,1005,1.03,1370],[2.4,1005,1.09,1370]],V:[[15.8,18.13,.04,15.3,18.0]],m:[[0,3599]],gk:1},
 {a:27.75,b:29.3,v:['PA','T'],emo:{PA:'shock',T:'fear'},dl:[[11,4,.02],[8,5,.3],[12,6,.62],[10,5,.95],[9,6,1.25]],k:[[0,705,.82,1370],[1.55,705,.88,1370]],V:[[29.58,31.11,.02]],m:[[0,3592]],e:[['GÖKYÜZÜ|KIRILIYOR!',.45,99,0,125]]},
 {a:85.62,sr:12,b:87.56,v:[],my:0,k:[[0,2068,.95,1960],[1.94,2068,1.08,2040]],V:[[85.68,87.56,.05]],m:[[0,3535]],e:[['ADLARINI|BİLİYOR!',.75,99,0,130]]},
 {a:89.1,b:90.3,v:['T','D','N'],d:{D:541,N:1304},kz:0,my:0,emo:{T:'fear',D:'fear',N:'fear'},k:[[0,655,1.12,1370],[1.2,655,1.26,1372]],V:[[89.1,90.28,.02]],m:[[0,3532]]},
 {a:96.0,b:98.85,v:['T'],emo:{T:'fear'},kd:[[0,60,0]],k:[[0,1010,.8,1370],[2.85,1060,.86,1370]],V:[[96.0,98.84,.02]],m:[[0,3525]],e:[['KAÇ PITIR!',1.5,99,0,100,'',745]]},
 {a:137.0,b:138.65,v:[],h:26,k:[[0,540,1.0,1380],[1.65,540,1.1,1390]],V:[[141.68,143.26,.03]],m:[[0,2719]]},
 {a:181.05,b:182.9,v:['T'],emo:{T:'fear'},goz:1,look:[807,140],k:[[0,650,1.35,1370],[1.85,670,1.5,1372]],V:[[181.08,182.87,.03]],m:[[0,2313]],e:[['KİM BU|EL?!',.9,99,0,150]]},
 {a:242.44,sr:12,b:243.55,v:['PA','T'],emo:{PA:'fear',T:'fear'},k:[[0,230,.95,1255],[1.11,230,1.02,1255]],V:[[242.44,243.54,0]],m:[[0,1537]],e:[['KOPUYOR!',.35,99,0,170]]},
 {a:259.86,b:261.78,v:['PA','T'],k:[[0,850,1.0,900],[1.92,850,1.08,900]],V:[[259.86,261.77,0]],m:[[0,1519]],e:[['BIRAKMA!',1.0,99,0,170]]},
 {a:324.35,b:325.88,v:['T','O'],emo:{T:'nervous'},k:[[0,-45,.98,1370],[1.53,-80,1.04,1370]],V:[[326.02,327.53,0]],m:[[0,1027]],look:[-330,200]},
 {a:346.8,b:348.28,v:['O'],ag:{O:'P'},k:[[0,-330,1.5,1370],[1.48,-330,1.75,1372]],V:[[346.82,348.27,.02]],m:[[0,1006]],e:[['KİME?!',.75,99,0,180]]},
 {a:429.9,b:432.6,v:['PA','T'],emo:{PA:'nervous',T:'fear'},k:[[0,540,.85,1370],[2.7,540,.92,1370]],V:[[430.0,432.68,.02]],m:[[0,368]],e:[['BİRİ|KALACAK!',1.2,99,0,140]]},
 {a:455.78,sr:12,b:457.05,v:['T'],emo:{T:'fear'},look:[250,900],k:[[0,230,1.0,1370],[1.27,200,1.12,1370]],V:[[455.8,457.04,.02]],m:[[0,143]]},
 {a:461.72,b:462.95,v:['PA','T'],emo:{PA:'shock',T:'awe'},k:[[0,455,.88,1370],[1.23,480,.95,1370]],V:[[461.74,462.92,.02]],m:[[0,137]],e:[['BU GÜÇ NE?!',.3,99,0,125]]},
 {a:489.95,b:491.45,sr:8,v:['PA'],emo:{PA:'focus'},k:[[0,1060,.95,1370],[1.5,1160,1.1,1370]],V:[[488.7,490.18,0]],m:[[0,110]],e:[['DOKUNMA!',.55,99,0,165]]},
 {a:495.1,b:497.02,sr:8,v:['B'],k:[[0,330,.85,1370],[1.92,330,.92,1370]],V:[[495.1,497.01,0]],m:[[0,71],[1.92,45]],e:[['SAYAÇ|HIZLANDI!',.65,99,0,140]]},
 {a:618.7,b:619.72,v:['PH','C'],d:{C:[600,-118]},emo:{PH:'fear'},look:[1100,320],hx:[[0,-330],[1.02,-640]],k:[[0,560,.85,1370],[1.02,560,.9,1370]],V:[[621.4,622.13,.06]],m:[[0,20]],e:[['HER ŞEY|SİLİNİYOR!',.1,99,0,135]]},
 {a:634.1,b:635.45,v:['B'],k:[[0,320,.86,1370],[1.35,320,.92,1370]],V:[[634.12,635.43,.02]],m:[[0,10]],e:[['SON 10|SANİYE!',.1,99,0,145,'#FF6A5A']]},
 {a:636.5,b:638.68,v:['PA'],kz:0,emo:{PA:'nervous'},k:[[0,362,1.3,1370],[2.18,372,1.5,1372]],V:[[636.52,638.67,.02]],m:[[0,9],[1.1,8],[2.1,7]],e:[['YETİŞECEK Mİ?!',1.0,99,0,118]]},
 {a:73.9,b:75.2,y:.48,v:['PA','B'],emo:{PA:'nervous',B:'fear'},dm:0,em:'telas',kd:[[0,0,-135],[1.3,-60,-135]],k:[[0,1475,.84,1370],[1.3,1475,.84,1370]],V:[[642.0,644.6,.05]],m:[[0,5],[.83,4],[1.49,3],[2.13,2]],e:[['DÜNYANIN SON SAATİ',0,99,405,105],['TAM BÖLÜM KANALDA!',.15,99,520,88,'#FFF']],son:1}
];
{let z=0;for(const c of FR){c.t0=z;z+=Math.round((c.b-c.a)/(c.y||1)*60)/60;c.t1=z}}
const FSURE=FR[FR.length-1].t1;let FT=0,FC=FR[0];
/* sesler: [cekim, film a, film b, fragman başı] */
const FVO=[];FR.forEach((c,i)=>c.V.forEach(([a,b,d,wa,we])=>FVO.push({i,a,b,wa,we,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);FVO.forEach(v=>v.who=FLINE(v.a,v.b).who);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b),w=l.w.filter(q=>(q[0]+q[1])/2>(v.wa||v.a)&&(q[0]+q[1])/2<(v.we||v.b)).map((q,k)=>[v.wa&&!k?v.at:q[0]-v.a+v.at,q[1]-v.a+v.at,q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>(FR[v.i].h||19)||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;if(!k)f[0][2]=f[0][2][0].toLocaleUpperCase('tr')+f[0][2].slice(1);FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP.forEach((c,j)=>{const n=FCAP[j+1],q=FR[c.i];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,q.t0);if(!n||n.i!==c.i)c.e=Math.max(c.e,q.t1);c.e=Math.min(c.e,q.t1)});
/* ağız fragmandaki sesi izler: söz başka film anından gelse de dudak tutar, sözü olmayanın ağzı oynamaz */
{const KM=w=>w==='P'&&CUR?CAST[CUR].amp:w==='T'&&CURT?CAST[CURT].amp:w,VV=w=>FVO.find(v=>v.who===w&&FT>=v.at&&FT<v.at+v.b-v.a),DL=v=>v.a+FT-v.at-Math.min(FC.b-1e-3,FC.a+(FT-FC.t0)*(FC.y||1));
 const a0=amp;const AG=w=>{const k=KM(w);return FC.ag&&FC.ag[k]||k};amp=(w,t)=>{const v=VV(AG(w));return v?a0(FC.ag?v.who:w,t+DL(v)):0};const v0=visAt;visAt=(w,t)=>{const v=VV(AG(w));return v?v0(FC.ag?v.who:w,t+DL(v)):'X'}}
/* kamera */
initShots();SH_.length=0;for(const c of [...FR].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FKM=(c,t)=>{const k=c.k,u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
const VUR=()=>FC===FR[0]||FC.son?1:1+.055*Math.exp(-(FT-FC.t0)*13);/* kesmede kısa kamera vuruşu */
cam0=t=>{const [x,z,gs]=FKM(FC,t);const s=(FC.sr||0)*Math.exp(-(FT-FC.t0)*2.6);return {x:x+s*Q(FT*47)/z,z:z*VUR(),gs:gs+s*.8*Q(FT*39+1),i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FKM(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
{const k0=tkv;tkv=(id,k,t,d)=>{const f=k==='look'?FC.look:k==='emo'?(typeof FC.emo==='object'?FC.emo[id]:FC.emo):0;return f?{...k0(id,k,t,d),v:f,pv:f}:k0(id,k,t,d)}}
/* yalnız bu fragmanda: karakteri arkadaki çiçekten ayırmak için yana al, zemini dikey kare için aşağı uzat, gereksiz eşyayı gizle */
{const t0=track;track=(id,t)=>{const p=t0(id,t),d=FC.d&&FC.d[id];return d?{...p,x:p.x+(d[0]===undefined?d:d[0]),y:p.y+(d[1]||0)}:p}}
/* kd: devi yukarı/aşağı kaydır [[film sn, dy]..] · dl: gökte ek delikler + düşen parçalar [i,j,an] · my:0 meydandaki küçükler yok · kz:0 dev çizilmez */
const ARA=(m,u,n)=>{const q=m[1];return q?lerp(m[0][n],q[n],easeIO(clamp((u-m[0][0])/(q[0]-m[0][0])))):m[0][n]},KDY=(c,t)=>[ARA(c.kd,t-c.a,2),ARA(c.kd,t-c.a,1)].map(v=>v.toFixed(2)).join(' ');
{const h0=CZ.hiclik;CZ.hiclik=(x,t,...o)=>h0(x+(FC.hx?ARA(FC.hx,t-FC.a,1):0),t,...o)}/* hx: silinme duvarını öne getir */
const DLE=t=>{const u=t-FC.a;let h=CZ.delikler(FC.dl.filter(q=>u>=q[2]).map(q=>[q[0],q[1],1]),t).replace(/dlkc/g,'dlkx');for(const [i,j,a] of FC.dl){const T=u-a;if(T<0||T>1.5)continue;const p=HK(i,j);h+=G2(p[0]+T*50*(i%2?1:-1),p[1]+40*T+700*T*T,1-.12*T,CZ.parca(i,j),T*(i%2?130:-100))}return h};
const UZAT=h=>h;
for(const n of ['meydan','dukkan','harita','tunel','kopru','cati','ayna','kapi','sinav1','sinav2','sinav3','kalp','ani','goky']){const f=SN[n];SN[n]=(...a)=>f(...a).map(l=>{const src=l.dyn?l.dyn.toString():'',KD=src.includes('KRVA'),GK=n==='meydan'&&src.includes('GOKC'),MY=src.includes('MEYD');return {...l,...(l.dyn?{dyn:t=>{let h=l.dyn(t);if(MY&&FC.my===0)return '';if(KD&&FC.kd)h=`<g transform="translate(${KDY(FC,t)})">${h}</g>`;if(GK&&FC.dl)h+=DLE(t);return FC.sil&&typeof h==='string'?h.replace(FC.sil,''):h}}:{}),s:l.s?()=>{const h=l.s();return typeof h==='string'?UZAT(h):h}:l.s}})}
{const k0=KRVN.krv;KRVN.krv=(t,o,...a)=>FC.kz===0?'':k0(t,FC.em?{...o,em:FC.em}:o,...a)}
for(const k in SETC)delete SETC[k];_set=null;/* önceden çizilen setler yamalı hâliyle yeniden kurulur */
/* gökteki sayaç gösterge olarak üstte durur, sahnede ikinci kez çizilmez */
const SAYAC0=CZ.sayac;CZ.sayac=()=>'';
for(const n of ['room','props','fx'])if(SCENE[n]){const f0=SCENE[n];SCENE[n]=t=>{if(n==='fx'&&FC.dm===0)return `<g transform="${LTf(t)}">${KARG(t)}</g>`;const h=f0(t);return FC.sil&&typeof h==='string'?h.replace(FC.sil,''):h}}
SCENE.overlay=()=>'';drawCap=()=>{$('cap').style.display='none'};
/* üst yazı */
const INKF='#17102E';
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="${INKF}" stroke-width="${fs*.24}" stroke-linejoin="round" fill="${INKF}" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,INKF),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
el('g',{id:'fragU'},$('stage'));
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],B:['BIDIK','#C9A8FF'],K:['???','#FFD27A']};
let FMS=null;const OLC=s=>{if(!FMS)FMS=el('text',{x:0,y:-500,'font-size':60},$('stage'));FMS.textContent=s;return FMS.getComputedTextLength()};
const OLCF=(s,fs)=>{if(!FMS)OLC('a');FMS.setAttribute('font-size',fs);FMS.style.fontFamily='LG';FMS.textContent=s.replace(/İ/g,'I');const w=FMS.getComputedTextLength();FMS.style.fontFamily='';FMS.setAttribute('font-size',60);return w};
function altyazi(T){const c=FCAP.find(q=>T>=q.s-1e-6&&T<q.e-1e-4)/* kesmede önceki altyazı bir kare kalmasın */;if(!c||FR[c.i].s===0||T<.42/* kamera açılırken yüzün üstüne gelmesin */)return '';
 const sp=OLC('a a')-OLC('aa'),W=c.r.map(r=>r.map(q=>OLC(q[2]))),w=W.map(r=>r.reduce((a,b)=>a+b+sp,-sp)),mw=Math.max(...w)+72,h=c.r.length*78+34,y=FC.sy||1412;let s='';
 c.r.forEach((r,j)=>{let x=540-w[j]/2;r.forEach((q,m)=>{const on=T>=q[0]-.03&&T<(r[m+1]?r[m+1][0]-.03:q[1]+.3);s+=`<text x="${x}" y="${y+72+j*78}" font-size="60" fill="${on?'#FFE23D':'#FFF'}">${q[2]}</text>`;x+=W[j][m]+sp})});
 const [nm,cl]=FCOL[c.who],nw=nm.length*23+44,x0=540-mw/2,k=Math.min(1,.9+.1*clamp((T-c.s)/.1));
 return `<g transform="translate(540 ${y+h/2}) scale(${k}) translate(-540 ${-(y+h/2)})"><rect x="${x0}" y="${y}" width="${mw}" height="${h}" rx="30" fill="#14121E" fill-opacity=".86"/><rect x="${x0+24}" y="${y-34}" width="${nw}" height="50" rx="22" fill="${cl}"/><text x="${x0+24+nw/2}" y="${y+2}" font-size="32" text-anchor="middle" fill="#1B1B1F">${nm}</text>${s}</g>`}
/* omurga: gökteki sayaç üstte, çekimden çekime yalnız azalır (kesmede rakamlar hızla akar) */
const SAY3=(c,u)=>{const m=c.m;let i=0;while(i<m.length-1&&u>=m[i+1][0])i++;const p=m[i],q=m[i+1];if(q&&p[1]-q[1]>3)return lerp(p[1],q[1],clamp((u-p[0])/(q[0]-p[0])));return q||c.son||p[1]<=10?p[1]:p[1]-(u-p[0])};
const GOSTER=(T,u)=>{const i=FR.indexOf(FC),on=i&&FR[i-1].m?FR[i-1]:null;let v=SAY3(FC,u);if(on&&!FC.son){const e=SAY3(on,on.t1-on.t0);if(e-v>3)v=lerp(e,v,easeIO(clamp(u/.3)))}
 const n=Math.floor(v+1e-6),kr=n<=120,f=v-Math.floor(v),v_=FC.son||n<=10?Math.exp(-(u-([...FC.m].reverse().find(q=>u>=q[0])||[0])[0])*6)*1.5:Math.exp(-(1-f)*6);
 let x=540,y=150,s=.72;if(FC.gk){const k=easeIO(clamp((u-1.95)/.4));y=lerp(760,150,k);s=lerp(.98,.72,k)*back(clamp((u+.05)/.25))}
 return SAYAC0(x,y,s,n,T,{kir:kr?1:0,vur:v_})};
/* karanlıktan bakan gözler (elini tutan kim?) */
const GOZLER=(T,t)=>{const p=cam(t),u=T-FC.t0,x=540+(812-p.x)*p.z,y=p.gs-150*p.z,o=clamp((u-.25)/.25),k=u>1.05&&u<1.17?.08:1;return `<defs><linearGradient id="kgG"><stop offset="0" stop-color="#070B1E" stop-opacity="0"/><stop offset=".42" stop-color="#070B1E" stop-opacity=".93"/><stop offset="1" stop-color="#070B1E"/></linearGradient></defs><rect x="${540+(655-p.x)*p.z}" y="0" width="900" height="1920" fill="url(#kgG)"/><g opacity="${o}">${[-1,1].map(q=>`<g transform="translate(${x+q*40*p.z} ${y}) scale(${p.z} ${p.z*k})"><ellipse rx="30" ry="36" fill="#FFF6C8"/><circle cx="-9" cy="2" r="15" fill="#12182E"/><circle cx="-14" cy="-6" r="5" fill="#FFF"/></g>`).join('')}</g>`};
function ust(T,t){const c=FC,u=T-c.t0;let h=c.goz?GOZLER(T,t):'';
 if(c.m)h+=GOSTER(T,u);
 for(const [tx,a,b0,y0,fs,rk,cx] of c.e||[]){const y=y0||298+fs*.86;const b=b0===99?c.t1-c.t0:b0;if(u<a||u>=b-1e-4)continue;const k=u-a<.2&&c!==FR[0]?Math.max(.01,back(clamp((u-a+.03)/.2))):1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const g=OLCF(s,fs),f=fs*(g>950?950/g:1);h+=buyuk(s,cx||540,y+j*fs*1.02,f,k*z,-3+(c===FR[0]?1.2*Q(T*47)*Math.exp(-u*1.2):0),rk||(j?'#FF6A5A':'#FFE23D'))})}
 if(c.iz){const p=cam(t),q=track(c.iz,t),k=back(clamp((u-.5)/.22)),x=540+(q.x-p.x)*p.z,y=p.gs+6;if(k>0)h+=`<g transform="translate(${x} ${y}) scale(${k*(1+.04*Q(T*12))})"><ellipse rx="215" ry="46" fill="none" stroke="${INKF}" stroke-width="22" stroke-dasharray="52 26"/><ellipse rx="215" ry="46" fill="none" stroke="#FF3B4E" stroke-width="12" stroke-dasharray="52 26"/></g>`}
 if(c.son){const y=1500+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="${INKF}" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
function rf(T){FT=T;let c=FR[0];for(const q of FR)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0)*(c.y||1));render(t);$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

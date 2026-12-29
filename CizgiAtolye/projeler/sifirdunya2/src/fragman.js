/* SIFIR DÜNYASI 2 dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FR: çekim listesi.
   a-b film zamanı · v görünenler (null: hepsi) · k [x,z,gs] ya da uçlar [[u,x,z,gs],..] · V sesler [film a, film b, çekim içi başlangıç, altyazı kelime başı]
   e etiket [metin satırları '|', başlangıç, bitiş, y, boy, renk] · w pencere · s:0 altyazı yok */
const FR=[
 {a:.72,b:3.3,emo:'fear',v:['PA','T','D','N'],k:[[0,470,.72,1370],[2.58,470,.77,1370]],V:[[1.9,4.2,.26]],e:[['KİM|KURTARACAK?',0,99,200,140]]},
 {a:29.86,b:32.78,emo:{PA:'fear',B:'anger'},v:['PA','B'],k:[[0,745,.86,1370],[2.92,760,.9,1370]],V:[[31.57,33.78,.7]],e:[['BU KİM?!',.62,99,240,170]]},
 {a:34.6,b:36.22,emo:{B:'anger'},v:['B'],k:[[0,1015,1.7,1370],[1.62,1015,1.9,1372]],V:[[36.0,37.42,.13]],win:'sv'},
 {a:64.2,b:66.1,v:['B','D'],k:[[0,960,1.6,1370],[1.9,975,1.8,1370]],V:[[65.28,66.06]],e:[['BIDIK|GERİ DÖNDÜ!',1.08,99,210,130]]},
 {a:101.9,b:103.7,v:null,k:[[0,760,1.0,1370],[1.8,740,1.1,1370]],V:[[72.13,73.88,.03]],e:[['5 DAKİKA|GEÇ KALDI',0,99,200,130]]},
 {a:184.2,b:186.0,v:['B'],k:[[0,1500,1.0,1370],[1.8,1490,1.07,1370]],V:[[74.22,75.95,.02]],e:[['1000 GECE|BEKLEDİ!',0,99,200,140]]},
 {a:347.75,b:349.25,emo:{T:'fear'},v:['T'],k:[[0,560,1.9,1370],[1.5,580,2.2,1372]],V:[[349.25,349.95,.76]],e:[['TAŞIN GÖZÜ|AÇILDI!',.25,99,220,130]]},
 {a:352.0,b:353.15,emo:{T:'fear'},v:['T','B'],k:[[0,860,1.12,1370],[1.15,850,1.18,1370]],V:[[353.41,353.88,.58]]},
 {a:356.35,b:357.95,v:['T','B'],k:[[0,1130,1.62,1370],[.6,1130,1.66,1370],[1.25,590,1.75,1370],[1.6,590,1.8,1370]],V:[[356.41,357.85]],e:[['HANGİ PITIR?!',.75,99,240,150]]},
 {a:366.55,b:369.72,v:null,k:[[0,530,1.05,1370],[3.17,520,1.1,1370]],V:[[366.57,369.72]],e:[['700. GECE|KAPI ÇALDI',.05,99,200,130]]},
 {a:396.9,b:398.02,v:['T'],k:[[0,550,2.1,1370],[1.12,550,2.3,1372]],V:[[396.96,397.93]]},
 {a:568.5,b:569.91,v:['B'],k:[[0,470,1.15,1370],[1.43,480,1.25,1370]],V:[[568.51,569.9]],e:[['EN GÜÇLÜMÜZ|UYUYOR!',.1,99,200,130]]},
 {a:569.91,b:571.35,emo:{T:'fear',PA:'fear'},v:['PA','T'],k:[[0,-50,1.18,1370],[1.44,-45,1.24,1370]],V:[[569.91,571.3,0]]},
 {a:592.9,b:594.12,v:['PH','N'],k:[[0,1245,.9,1370],[1.22,1245,.94,1370]],V:[[591.58,592.3,.02]]},
 {a:610.25,b:611.79,v:['C'],k:[[0,1625,1.45,1370],[1.54,1605,1.6,1370]],V:[[614.06,615.5,.06]],e:[['O DÜĞME NE?!',.7,99,240,150]]},
 {a:645.3,b:647.15,emo:{T:'fear',PA:'fear'},v:['PA','T','D'],k:[[0,-190,.88,1370],[1.85,-190,1.0,1400]],V:[[645.47,647.14]]},
 {a:663.95,b:665.0,v:['B'],k:[[0,540,1.7,1370],[1.05,540,1.9,1370]],V:[[664.06,664.92]]},
 {a:667.28,b:669.42,emo:{T:'fear',PA:'fear'},v:['PA','T','B'],k:[[0,890,.98,1370],[2.14,890,1.02,1370]],V:[[667.3,669.4]],e:[['VURURSA EVE|DÖNEMEZ!',.5,99,190,130]]},
 {a:681.55,b:683.36,v:['B'],k:[[0,610,1.7,1370],[1.81,620,1.95,1372]],V:[[681.6,683.2]]},
 {a:683.36,b:684.18,y:.6,emo:{T:'fear',PA:'fear'},v:['PA','T','B'],k:[[0,960,.68,1370],[.82,970,.72,1370]],V:[],e:[['VURACAK MI?!',.12,99,230,160]]},
 {a:765.1,b:767.6,emo:{T:'fear',PA:'fear',B:'fear'},v:['PA','T','B'],k:[[0,522,.75,1370],[2.5,522,.77,1370]],V:[[765.96,768.0,.3]],e:[['SIFIR DÜNYASI 2',0,99,215,135],['TAM BÖLÜM KANALDA!',.15,99,345,90,'#FFF']],son:1}
];
{let z=0;for(const c of FR){c.t0=z;z+=Math.round((c.b-c.a)/(c.y||1)*60)/60;c.t1=z}}
const FSURE=FR[FR.length-1].t1;let FT=0,FC=FR[0];
/* sesler: [cekim, film a, film b, fragman başı] */
const FVO=[];FR.forEach((c,i)=>c.V.forEach(([a,b,d,wa])=>FVO.push({i,a,b,wa,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);FVO.forEach(v=>v.who=FLINE(v.a,v.b).who);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b),w=l.w.filter(q=>(q[0]+q[1])/2>(v.wa||v.a)&&(q[0]+q[1])/2<v.b).map((q,k)=>[v.wa&&!k?v.at:q[0]-v.a+v.at,q[1]-v.a+v.at,q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>19||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;if(!k)f[0][2]=f[0][2][0].toLocaleUpperCase('tr')+f[0][2].slice(1);FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP.forEach((c,j)=>{const n=FCAP[j+1],q=FR[c.i];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,q.t0);if(!n||n.i!==c.i)c.e=Math.max(c.e,q.t1);c.e=Math.min(c.e,q.t1)});
/* ağız fragmandaki sesi izler: söz başka film anından gelse de dudak tutar, sözü olmayanın ağzı oynamaz */
{const KM=w=>w==='P'&&CUR?CAST[CUR].amp:w,VV=w=>FVO.find(v=>v.who===w&&FT>=v.at&&FT<v.at+v.b-v.a),DL=v=>v.a+FT-v.at-Math.min(FC.b-1e-3,FC.a+(FT-FC.t0)*(FC.y||1));
 const a0=amp;amp=(w,t)=>{const v=VV(KM(w));return v?a0(w,t+DL(v)):0};const v0=visAt;visAt=(w,t)=>{const v=VV(KM(w));return v?v0(w,t+DL(v)):'X'}}
/* kamera */
initShots();SH_.length=0;for(const c of [...FR].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FKM=(c,t)=>{const k=c.k,u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
cam0=t=>{const [x,z,gs]=FKM(FC,t);return {x,z,gs,i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FKM(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
{const k0=tkv;tkv=(id,k,t,d)=>{const f=k==='look'?FC.look:k==='emo'?(typeof FC.emo==='object'?FC.emo[id]:FC.emo):0;return f?{...k0(id,k,t,d),v:f,pv:f}:k0(id,k,t,d)}}
/* yalnız bu fragmanda: karakteri arkadaki çiçekten ayırmak için yana al, zemini dikey kare için aşağı uzat, gereksiz eşyayı gizle */
{const t0=track;track=(id,t)=>{const p=t0(id,t),d=FC.d&&FC.d[id];return d?{...p,x:p.x+d}:p}}
for(const n in FS)if(typeof FS[n]==='function'&&!/^(bagac|kat)$/.test(n)){const f=FS[n];FS[n]=(...a)=>{const r=f(...a);return Array.isArray(r)?r.map(l=>({...l,s:()=>{const h=l.s();return typeof h==='string'?h.replace(/V1[57]00 ?H/g,'V2600 H').replace(/V1400Z/g,'V2400Z').replace(/V1300Z/g,'V2300Z').replace('L930 1300 H-1200Z','L900 2400 H-1200Z').replace('L900 1500 H','L860 2500 H'):h}})):r}}
for(const k in SETC)delete SETC[k];_set=null;/* önceden çizilen setler yamalı hâliyle yeniden kurulur */
/* film pencereleri dikey kadraja göre yeniden çizilir (küçük pencere yok) */
{const f0=SCENE.fx;SCENE.fx=t=>{const w=WIN.splice(0),h=f0(t);WIN.push(...w);return h}}
SCENE.overlay=()=>'';drawCap=()=>{$('cap').style.display='none'};
/* üst yazı */
const INKF='#17102E';
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="${INKF}" stroke-width="${fs*.24}" stroke-linejoin="round" fill="${INKF}" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,INKF),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
el('g',{id:'fragU'},$('stage'));
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],S:['SİSTEM','#8FE8FF'],A:['ANLATICI','#FFE2A0'],B:['BIDIK','#8FB4FF']};
let FMS=null;const OLC=s=>{if(!FMS)FMS=el('text',{x:0,y:-500,'font-size':60},$('stage'));FMS.textContent=s;return FMS.getComputedTextLength()};
const OLCF=(s,fs)=>{if(!FMS)OLC('a');FMS.setAttribute('font-size',fs);FMS.style.fontFamily='LG';FMS.textContent=s.replace(/İ/g,'I');const w=FMS.getComputedTextLength();FMS.style.fontFamily='';FMS.setAttribute('font-size',60);return w};
function altyazi(T){const c=FCAP.find(q=>T>=q.s-1e-6&&T<q.e-1e-4)/* kesmede önceki altyazı bir kare kalmasın */;if(!c||FR[c.i].s===0||T<.42/* kamera açılırken yüzün üstüne gelmesin */)return '';
 const sp=OLC('a a')-OLC('aa'),W=c.r.map(r=>r.map(q=>OLC(q[2]))),w=W.map(r=>r.reduce((a,b)=>a+b+sp,-sp)),mw=Math.max(...w)+72,h=c.r.length*78+34,y=FC.sy||1412;let s='';
 c.r.forEach((r,j)=>{let x=540-w[j]/2;r.forEach((q,m)=>{const on=T>=q[0]-.03&&T<(r[m+1]?r[m+1][0]-.03:q[1]+.3);s+=`<text x="${x}" y="${y+72+j*78}" font-size="60" fill="${on?'#FFE23D':'#FFF'}">${q[2]}</text>`;x+=W[j][m]+sp})});
 const [nm,cl]=FCOL[c.who],nw=nm.length*23+44,x0=540-mw/2,k=Math.min(1,.9+.1*clamp((T-c.s)/.1));
 return `<g transform="translate(540 ${y+h/2}) scale(${k}) translate(-540 ${-(y+h/2)})"><rect x="${x0}" y="${y}" width="${mw}" height="${h}" rx="30" fill="#14121E" fill-opacity=".86"/><rect x="${x0+24}" y="${y-34}" width="${nw}" height="50" rx="22" fill="${cl}"/><text x="${x0+24+nw/2}" y="${y+2}" font-size="32" text-anchor="middle" fill="#1B1B1F">${nm}</text>${s}</g>`}
/* büyük sistem pencereleri: PEN aynı çizim, dikey kare için */
const PW=(x,y,w,h,s,k,ti,ic,o)=>`<g transform="translate(${x} ${y}) scale(${s*k}) translate(${-w/2} ${-h/2})">${PEN(0,0,w,h,ti,ic,o)}</g>`;
const FWIN={
 sv:(u,t)=>{const k=back(clamp((u+.02)/.22)),n=Math.round(lerp(1,99,easeIO(RP(u,.12,.75)))),z=u>.75?1+.06*Math.max(0,Q((u-.75)*14))*Math.exp(-(u-.75)*3):1;return PW(540,365,540,300,1.7,k,'YENİ VARLIK',`${TX_(270,130,40,'İSİM: ???','#FFFFFF','middle')}<g transform="translate(270 218) scale(${z})">${TX_(0,18,84,'SEVİYE '+n,'#FFE27A','middle')}</g>`,{kr:1})}};
function ust(T,t){const c=FC,u=T-c.t0;let h='';
 if(c.win)h+=FWIN[c.win](u,t);
 for(const [tx,a,b0,y,fs,rk] of c.e||[]){const b=b0===99?c.t1-c.t0:b0;if(u<a||u>=b-1e-4)continue;const k=u-a<.2&&c!==FR[0]?Math.max(.01,back(clamp((u-a+.03)/.2))):1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const g=OLCF(s,fs),f=fs*(g>950?950/g:1);h+=buyuk(s,540,y+j*fs*1.02,f,k*z,-3+(c===FR[0]?1.2*Q(T*47)*Math.exp(-u*1.2):0),rk||(j?'#FF6A5A':'#FFE23D'))})}
 if(c.son){/* camdan bakan göz: "tam arkanızda" */const p=cam(t),gx=540+(470-p.x)*p.z,gy=p.gs-630*p.z,a=clamp((u-1.02)/.16)*(u>1.95&&u<2.07?.1:1),r=150;if(a>0)h+=`<g transform="translate(${gx} ${gy})"><circle r="${r*1.9}" fill="url(#kKr)" opacity="${.75*Math.min(1,a+.3)}"/><g transform="scale(1 ${Math.max(.04,a)})"><ellipse rx="${r}" ry="${r*.97}" fill="#FFF0FA" stroke="#2A0E4A" stroke-width="14"/><circle r="80" cy="14" fill="#A02AD8" stroke="#5A1290" stroke-width="9"/><circle r="42" cy="14" fill="#12041E"/><circle cx="-32" cy="-22" r="20" fill="#FFF"/></g></g>`;const y=1180+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="${INKF}" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
function rf(T){FT=T;let c=FR[0];for(const q of FR)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0)*(c.y||1));render(t);$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

/* SIFIR DÜNYASI 3 dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FR: çekim listesi.
   a-b film zamanı · y hız · v görünenler · k [x,z,gs] ya da uçlar [[u,x,z,gs],..] · V sesler [film a, film b, çekim içi başlangıç, altyazı kelime başı]
   e etiket [metin '|', başlangıç, bitiş, y, boy, renk] · d karakteri yana al · emo/look o çekim için duygu/bakış · m Bıdık'ın gölge göstergesi [[u,yüzde],..] */
const FR=[
 {a:10.47,b:12.3,emo:{T:'fear'},v:['T','O'],k:[[0,466,1.3,1370],[1.83,466,1.37,1372]],V:[[14.64,16.42,.14]],e:[['İKİ PITIR?!',.5,99,340,170]]},
 {a:16.9,b:19.48,v:['O'],k:[[0,655,1.85,1370],[2.58,655,2.1,1374]],V:[[16.97,19.44,.07]],e:[['HER ŞEYİ|BİLİYOR!',.1,99,300,140]]},
 {a:19.9,b:21.3,v:['PA','T'],k:[[0,85,1.26,1370],[1.4,85,1.32,1370]],V:[[19.98,21.26,.08]],e:[['BİLDİ!',.95,99,360,190]]},
 {a:359.95,b:361.42,v:['T','O'],d:{T:1330},k:[[0,1640,1.3,1370],[1.47,1640,1.4,1340]],V:[[359.97,361.33,.03]],e:[['GÖLGESİ|YOK!',.55,99,300,150]],iz:'O'},
 {a:363.15,b:364.1,v:['B'],k:[[0,1210,1.65,1370],[.95,1210,1.85,1372]],V:[[363.2,363.95,.05]],e:[['NESİN SEN?!',.1,99,330,150]]},
 {a:84.85,b:86.9,v:['O'],d:{O:-640},k:[[0,130,.95,1370],[2.05,130,1.0,1370]],V:[[84.87,86.8,.03,84.7]],e:[['GÜNEŞ|ÇİVİLİ!',.3,99,790,130]]},
 {gz:1,a:219.1,b:221.2,v:['B'],h:23,k:[[0,763,1.56,1370],[2.1,763,1.68,1360]],V:[[219.13,221.2,.03]],m:[[0,100],[.4,100],[1.6,80]],e:[['GÖLGESİ|SİLİNİYOR!',.35,99,374,130]]},
 {gz:1,a:222.4,b:224.4,v:['B'],k:[[0,763,1.9,1370],[2.0,763,2.2,1374]],V:[[222.44,224.38,.04]],m:[[0,80],[2,76]],e:[['SIFIR|OLURSA?!',.35,99,374,140]]},
 {gz:1,a:225.9,b:227.72,v:['O','B'],k:[[0,606,1.47,1370],[1.82,606,1.52,1370]],V:[[225.9,227.68,.0,225.7]],m:[[0,76],[1.82,72]],e:[['BİR ŞEY|SAKLIYOR!',.7,99,374,130]]},
 {gz:1,a:228.15,b:229.3,emo:{O:'anger'},v:['O'],k:[[0,450,2.05,1370],[1.15,450,2.25,1372]],V:[[228.18,229.25,.03]],m:[[0,72],[1.15,69]]},
 {a:480.1,b:482.15,v:['PA','T','O'],k:[[0,540,.8,1370],[2.05,540,.83,1370]],V:[[480.13,482.12,.03,479.85]],m:[[0,60],[2.05,50]],e:[['BİZİ DİNLİYOR!',.9,99,365,118]],sil:/<text x="960" y="412"[^]*?<\/text>/g},
 {a:500.0,b:501.4,v:['T'],k:[[0,835,.94,1370],[1.4,835,.98,1370]],V:[[500.16,501.36,.12,500.0]],m:[[0,50],[1.4,42]],e:[['KİLİTLENDİ!',.1,99,385,150]]},
 {a:548.7,b:550.5,y:1.2,v:[],k:[[0,700,.75,1370],[1.8,1000,.75,1370]],V:[[547.04,547.99,.12]],m:[[0,42],[1.5,34]],e:[['GÜNEŞ|DÜŞTÜ!',.5,99,374,140]]},
 {a:560.95,b:562.55,v:['PA'],k:[[0,800,.8,1370],[1.6,800,.86,1370]],V:[[561.1,562.54,.15]],m:[[0,34],[1.6,26]],e:[["NEDEN PITIR'I|ARIYOR?",.6,99,374,115]]},
 {a:582.6,b:584.0,v:['B','PA'],k:[[0,480,.78,1370],[1.4,860,.86,1370]],V:[[603.46,604.86,0]],m:[[0,26],[1.4,14]]},
 {a:606.5,b:608.5,v:['B'],h:23,k:[[0,27,1.6,1370],[2,27,1.95,1372]],V:[[606.56,608.46,.05]],m:[[0,14],[1.45,10]],e:[['%10 KALDI!',1.2,99,388,155,'#FF6A5A']]},
 {a:612.5,b:614.12,v:['PH','N','D','C'],h:23,k:[[0,-997,.96,1370],[1.62,-997,1.0,1370]],V:[[612.56,614.1,.03]],m:[[0,10]]},
 {a:614.6,b:615.85,v:['PA'],k:[[0,425,1.58,1370],[1.25,425,1.7,1372]],V:[[614.65,615.78,.05]],m:[[0,10]],e:[['TEK ATIŞ!',.1,99,390,160]]},
 {a:617.3,b:617.84,y:.5,v:['PA'],fl:1,k:[[0,640,.74,1370],[.54,760,.86,1370]],V:[],m:[[0,10]],e:[['TUTACAK MI?!',.3,99,985,120]]},
 {a:640.7,b:642.0,v:['T'],d:{T:122},emo:{T:'fear'},look:[1150,980],ant:1,k:[[0,800,.86,1370],[1.3,790,.92,1370]],V:[[640.84,641.92,.12]],m:[[0,10]],e:[['KAÇ PITIR!',.1,99,388,150]],sil:/<path[^>]*fill="#9BDCFF"[^>]*\/>/g},
 {a:9.42,b:10.47,y:.33,emo:{T:'fear'},v:['T','O'],k:[[0,466,1.12,1370],[1.05,466,1.3,1370]],V:[[1.36,4.36,.1]],e:[['SIFIR DÜNYASI 3',0,99,215,125],['TAM BÖLÜM KANALDA!',.15,99,345,90,'#FFF']],son:1}
];
{let z=0;for(const c of FR){c.t0=z;z+=Math.round((c.b-c.a)/(c.y||1)*60)/60;c.t1=z}}
const FSURE=FR[FR.length-1].t1;let FT=0,FC=FR[0];
/* sesler: [cekim, film a, film b, fragman başı] */
const FVO=[];FR.forEach((c,i)=>c.V.forEach(([a,b,d,wa])=>FVO.push({i,a,b,wa,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);FVO.forEach(v=>v.who=FLINE(v.a,v.b).who);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b),w=l.w.filter(q=>(q[0]+q[1])/2>(v.wa||v.a)&&(q[0]+q[1])/2<v.b).map((q,k)=>[v.wa&&!k?v.at:q[0]-v.a+v.at,q[1]-v.a+v.at,q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>(FR[v.i].h||19)||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;if(!k)f[0][2]=f[0][2][0].toLocaleUpperCase('tr')+f[0][2].slice(1);FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP.forEach((c,j)=>{const n=FCAP[j+1],q=FR[c.i];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,q.t0);if(!n||n.i!==c.i)c.e=Math.max(c.e,q.t1);c.e=Math.min(c.e,q.t1)});
/* ağız fragmandaki sesi izler: söz başka film anından gelse de dudak tutar, sözü olmayanın ağzı oynamaz */
{const KM=w=>w==='P'&&CUR?CAST[CUR].amp:w==='T'&&CURT?CAST[CURT].amp:w,VV=w=>FVO.find(v=>v.who===w&&FT>=v.at&&FT<v.at+v.b-v.a),DL=v=>v.a+FT-v.at-Math.min(FC.b-1e-3,FC.a+(FT-FC.t0)*(FC.y||1));
 const a0=amp;amp=(w,t)=>{const v=VV(KM(w));return v?a0(w,t+DL(v)):0};const v0=visAt;visAt=(w,t)=>{const v=VV(KM(w));return v?v0(w,t+DL(v)):'X'}}
/* kamera */
initShots();SH_.length=0;for(const c of [...FR].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FKM=(c,t)=>{const k=c.k,u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
const VUR=()=>FC===FR[0]||FC.son?1:1+.055*Math.exp(-(FT-FC.t0)*13);/* kesmede kısa kamera vuruşu */
cam0=t=>{const [x,z,gs]=FKM(FC,t);return {x,z:z*VUR(),gs,i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FKM(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
{const k0=tkv;tkv=(id,k,t,d)=>{const f=k==='look'?(FC.fl?UCUS(UCU()).slice(0,2):FC.look):k==='emo'?(typeof FC.emo==='object'?FC.emo[id]:FC.emo):0;return f?{...k0(id,k,t,d),v:f,pv:f}:k0(id,k,t,d)}}
/* fl: terlik fragmana özel yolla uçar (filmdeki tur dikey kareye sığmıyor): Pofi'nin elinden devin gözüne, elin önünden; dünya koordinatı, [x,h,ölçek,açı] */
const UCU=()=>{const u=clamp((FT-FC.t0)/(FC.t1-FC.t0));return .8*(1-Math.pow(1-u,2.4))+.2*u};
const UCUS=q=>{const P=[[269,329],[215,1010],[560,1330],[905,1075]],a=1-q,b=[a*a*a,3*a*a*q,3*a*q*q,q*q*q];return [P.reduce((s,p,i)=>s+p[0]*b[i],0),P.reduce((s,p,i)=>s+p[1]*b[i],0),lerp(.95,1.45,q),-60+q*765]};
const TERLIK=t=>{const p=cam(t),E=w=>[540+(w[0]-p.x)*p.z,p.gs-w[1]*p.z],q=UCU();let h='';for(let k=9;k>0;k--){const e=q-k*.035;if(e<0)continue;const [x,y]=E(UCUS(e));h+=`<circle cx="${x}" cy="${y}" r="${46*(1-k/11)}" fill="${k%2?'#FFB0CC':'#FFF'}" opacity="${.62*(1-k/11)}"/>`}
 const w=UCUS(q),[x,y]=E(w);return h+`<g transform="translate(${x} ${y}) rotate(${w[3]}) scale(${w[2]*p.z})">${TRLG()}</g>`};
/* yalnız bu fragmanda: karakteri arkadaki çiçekten ayırmak için yana al, zemini dikey kare için aşağı uzat, gereksiz eşyayı gizle */
{const t0=track;track=(id,t)=>{const p=t0(id,t),d=FC.d&&FC.d[id];return d?{...p,x:p.x+d}:p}}
for(const n in FS)if(typeof FS[n]==='function'&&!/^(bagac|kat)$/.test(n)){const f=FS[n];FS[n]=(...a)=>{const r=f(...a);return Array.isArray(r)?r.map(l=>({...l,...(l.dyn?{dyn:t=>{const h=l.dyn(t);return FC.sil&&typeof h==='string'?h.replace(FC.sil,''):h}}:{}),s:()=>{const h=l.s();return typeof h==='string'?h.replace(/V1[57]00 ?H/g,'V2600 H').replace(/V1400Z/g,'V2400Z').replace(/V1300Z/g,'V2300Z'):h}})):r}}
{const g0=OG.gunes;OG.gunes=(...a)=>FC.gz?'':g0(...a)}/* gz: güneş gölge göstergesinin arkasından taşmasın */
for(const k in SETC)delete SETC[k];_set=null;/* önceden çizilen setler yamalı hâliyle yeniden kurulur */
/* film pencereleri dikey kadraja göre yeniden çizilir (küçük pencere yok) */
for(const n of ['room','props','fx'])if(SCENE[n]){const f0=SCENE[n];SCENE[n]=t=>{const w=WIN.splice(0),h=f0(t);WIN.push(...w);return FC.sil&&typeof h==='string'?h.replace(FC.sil,''):h}}
SCENE.overlay=()=>'';drawCap=()=>{$('cap').style.display='none'};
/* üst yazı */
const INKF='#17102E';
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="${INKF}" stroke-width="${fs*.24}" stroke-linejoin="round" fill="${INKF}" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,INKF),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
el('g',{id:'fragU'},$('stage'));
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],S:['SİSTEM','#8FE8FF'],A:['ANLATICI','#FFE2A0'],B:['BIDIK','#8FB4FF'],O:['ÖTEKİ PITIR','#E79BD0'],G:['KARANLIK','#A98BE8']};
let FMS=null;const OLC=s=>{if(!FMS)FMS=el('text',{x:0,y:-500,'font-size':60},$('stage'));FMS.textContent=s;return FMS.getComputedTextLength()};
const OLCF=(s,fs)=>{if(!FMS)OLC('a');FMS.setAttribute('font-size',fs);FMS.style.fontFamily='LG';FMS.textContent=s.replace(/İ/g,'I');const w=FMS.getComputedTextLength();FMS.style.fontFamily='';FMS.setAttribute('font-size',60);return w};
function altyazi(T){const c=FCAP.find(q=>T>=q.s-1e-6&&T<q.e-1e-4)/* kesmede önceki altyazı bir kare kalmasın */;if(!c||FR[c.i].s===0||T<.42/* kamera açılırken yüzün üstüne gelmesin */)return '';
 const sp=OLC('a a')-OLC('aa'),W=c.r.map(r=>r.map(q=>OLC(q[2]))),w=W.map(r=>r.reduce((a,b)=>a+b+sp,-sp)),mw=Math.max(...w)+72,h=c.r.length*78+34,y=FC.sy||1412;let s='';
 c.r.forEach((r,j)=>{let x=540-w[j]/2;r.forEach((q,m)=>{const on=T>=q[0]-.03&&T<(r[m+1]?r[m+1][0]-.03:q[1]+.3);s+=`<text x="${x}" y="${y+72+j*78}" font-size="60" fill="${on?'#FFE23D':'#FFF'}">${q[2]}</text>`;x+=W[j][m]+sp})});
 const [nm,cl]=FCOL[c.who],nw=nm.length*23+44,x0=540-mw/2,k=Math.min(1,.9+.1*clamp((T-c.s)/.1));
 return `<g transform="translate(540 ${y+h/2}) scale(${k}) translate(-540 ${-(y+h/2)})"><rect x="${x0}" y="${y}" width="${mw}" height="${h}" rx="30" fill="#14121E" fill-opacity=".86"/><rect x="${x0+24}" y="${y-34}" width="${nw}" height="50" rx="22" fill="${cl}"/><text x="${x0+24+nw/2}" y="${y+2}" font-size="32" text-anchor="middle" fill="#1B1B1F">${nm}</text>${s}</g>`}
/* Bıdık'ın gölge göstergesi: 80 -> 10 */
const GOL3=(c,u)=>{const m=c.m;let i=0;while(i<m.length-1&&u>=m[i+1][0])i++;const p=m[i],q=m[i+1];return q?lerp(p[1],q[1],clamp((u-p[0])/(q[0]-p[0]))):p[1]};
const GOSTER=(T,u)=>{const v=GOL3(FC,u),f0=FR.find(c=>c.m).t0,k=Math.max(.01,back(clamp((T-f0+.02)/.22))),kr=v<=34,at=kr?1+.035*Math.max(0,Q(T*(v<=12?17:11))):1,cl=kr?'#FF4D6A':'#B68CF2';
 return `<g transform="translate(540 158) scale(${k*at}) translate(-540 -158)"><rect x="110" y="92" width="860" height="132" rx="34" fill="#17102E" fill-opacity=".9" stroke="${cl}" stroke-width="7"/><text x="146" y="146" font-size="40" fill="#FFF">BIDIK'IN GÖLGESİ</text><text x="934" y="150" font-size="56" text-anchor="end" fill="${kr?'#FF8AA0':'#FFE23D'}">%${Math.round(v)}</text><rect x="146" y="170" width="788" height="32" rx="16" fill="#3A2C5E"/><rect x="146" y="170" width="${Math.max(32,7.88*v)}" height="32" rx="16" fill="${cl}"/></g>`};
function ust(T,t){const c=FC,u=T-c.t0;let h=c.fl?TERLIK(t):'';
 if(c.m)h+=GOSTER(T,u);
 for(const [tx,a,b0,y,fs,rk] of c.e||[]){const b=b0===99?c.t1-c.t0:b0;if(u<a||u>=b-1e-4)continue;const k=u-a<.2&&c!==FR[0]?Math.max(.01,back(clamp((u-a+.03)/.2))):1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const g=OLCF(s,fs),f=fs*(g>950?950/g:1);h+=buyuk(s,540,y+j*fs*1.02,f,k*z,-3+(c===FR[0]?1.2*Q(T*47)*Math.exp(-u*1.2):0),rk||(j?'#FF6A5A':'#FFE23D'))})}
 if(c.iz){const p=cam(t),q=track(c.iz,t),k=back(clamp((u-.5)/.22)),x=540+(q.x-p.x)*p.z,y=p.gs+6;if(k>0)h+=`<g transform="translate(${x} ${y}) scale(${k*(1+.04*Q(T*12))})"><ellipse rx="215" ry="46" fill="none" stroke="${INKF}" stroke-width="22" stroke-dasharray="52 26"/><ellipse rx="215" ry="46" fill="none" stroke="#FF3B4E" stroke-width="12" stroke-dasharray="52 26"/></g>`}
 if(c.son){const y=1500+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="${INKF}" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
/* koyu devin önünde Pıtır'ın anten sapı görünsün: altına açık çizgi */
const ANTEN=()=>{document.querySelectorAll('.antU').forEach(e=>e.remove());if(!FC.ant)return;for(const i of ['TantL','TantR']){const l=[...$(i).children].find(e=>e.tagName==='line'),c=l.cloneNode();c.setAttribute('class','antU');c.setAttribute('stroke','#A88BD8');c.setAttribute('stroke-width',+l.getAttribute('stroke-width')*1.85);l.before(c)}};
function rf(T){FT=T;let c=FR[0];for(const q of FR)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0)*(c.y||1));render(t);ANTEN();$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

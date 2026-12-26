/* 12 KAT dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FR: çekim listesi.
   a-b film zamanı · v görünenler (null: hepsi) · k [x,z,gs] ya da iki uç [[..],[..]] · V sesler [film a, film b, çekim içi başlangıç]
   e etiket (üstte büyük yazı) [metin satırları '|', başlangıç, bitiş, y, boy] · h:0 sayaç yok · s:0 altyazı yok */
const FR=[
 {a:40.72,b:43.1,v:['T'],k:[[0,1180,2.42,1790],[1.5,1184,2.6,1826],[1.72,1186,2.2,1755],[2.38,1190,2.25,1764]],V:[[39.93,41.6,.02],[42.72,43.74]],e:[['SAKIN|BASMA!',0,1.56,300,186]],h:0,alarm:1.5},
 {a:44.47,b:47.17,v:null,k:[[0,826,1.02,1392],[2.6,830,1.05,1392]],V:[[45.17,47.3]]},
 {a:29.26,b:31.13,v:['PA'],k:[[0,-105,1.6,1365],[1.87,-105,1.74,1372]],V:[[29.26,31.13]],e:[['12 KAT',0,99,430,170],['12 DAKİKA',.85,99,610,150]],h:0},
 {a:624.1,b:625.8,v:[],k:[[0,760,.93,1445],[1.7,780,.98,1440]],V:[[31.13,32.86,0]],h:0,sy:1480},
 {a:79.95,b:81.4,v:['T'],k:[[0,365,1.42,1372],[1.45,365,1.46,1374]],V:[[80.8,81.5]],e:[['SES ÇIKARMA!',0,.98,490,132]]},
 {a:83.6,b:84.95,v:['T','D'],k:[[0,622,1.06,1372],[1.35,562,1.08,1372]],V:[[82.72,83.7,.2]]},
 {a:124.1,b:125.84,v:null,k:[[0,600,1.42,1370],[1.74,600,1.45,1370]],V:[[124.1,125.84]],e:[['KIPIRDAMA!',0,99,470,130]]},
 {a:133.05,b:134.05,v:null,k:[[0,588,1.42,1370],[.43,588,1.42,1370],[.55,588,1.46,1372],[1,588,1.47,1372]],V:[[134.05,134.6,.45]]},
 {a:205.75,b:207.2,v:['T','N'],k:[[0,1055,1.2,1370],[.5,1085,1.21,1370],[1.45,1090,1.23,1370]],V:[[206.33,207.4]],e:[['ISIRILDI MI?',.75,99,490,140]]},
 {a:256.5,b:257.86,v:[],k:[[0,342,1.6,2200],[1.36,342,1.85,2410]],V:[[256.58,257.86]]},
 {a:293.14,b:296.58,v:['T'],k:[[0,885,1.9,1368],[3.44,895,2.2,1375]],V:[[293.1,296.62]],e:[["PITIR'IN SIRRI",0,99,480,132]]},
 {a:348.9,b:350.85,v:null,k:[[0,840,.9,1455],[.35,840,.9,1455],[1.05,840,.9,800],[1.95,840,.92,790]],V:[[350.72,352.1,.55]],e:[['YER ÇÖKÜYOR!',1.08,99,480,128]]},
 {a:362.74,b:364.16,v:['PA'],k:[[0,1170,1.85,1370],[1.4,1170,1.9,1370]],V:[[362.74,364.16]],e:[['KİM BU SES?',0,98,480,140]]},
 {a:364.56,b:366.46,v:['PA'],k:[[0,1170,1.95,1370],[1.9,1170,2.2,1374]],V:[[364.56,366.46]]},
 {a:406.9,b:408.0,v:[],kn:1,s:0,k:[[0,-470,.93,1440],[1.1,-470,1,1455]],V:[[405.08,405.95,.05]],e:[['DEV ZOMBİ!',0,99,1610,160]]},
 {a:413.55,b:415.5,v:['PH','C','F'],kn:1,k:[[0,-60,.95,1440],[1.95,-60,.97,1440]],V:[[413.7,415.55]],sy:1500},
 {a:470.75,b:471.7,v:['T'],s:0,k:[[0,400,1.18,1370],[.95,400,1.24,1370]],V:[],e:[['GÖLGEYE BAK!',0,99,1580,140]]},
 {a:540.1,b:542.68,v:['PA','T'],k:[[0,718,1.36,1370],[2.58,712,1.4,1370]],V:[[540.06,542.72]]},
 {a:549.75,b:552.15,v:['T'],k:[[0,458,2.2,1370],[2.4,440,2.38,1375]],V:[[547.34,548.22,.0],[457.2,458.6,.95]],e:[['PITIR|KURTULACAK MI?',.95,99,472,146]]},
 {a:37.52,b:39.93,v:['T'],k:[[0,1142,1.74,1674],[2.41,1150,1.84,1690]],V:[[37.52,39.93]],e:[['12 KAT',0,99,400,190],['TAM BÖLÜM KANALDA!',.15,99,570,96]],h:0,son:1}
];
{let z=0;for(const c of FR){c.t0=z;z+=Math.round((c.b-c.a)*60)/60;c.t1=z}}
const FSURE=FR[FR.length-1].t1;let FT=0,FC=FR[0];
/* sesler: [cekim, kim, film a, film b, fragman başı] */
const FVO=[];FR.forEach((c,i)=>c.V.forEach(([a,b,d])=>FVO.push({i,a,b,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b);if(!l)continue;const w=l.w.filter(q=>(q[0]+q[1])/2>v.a&&(q[0]+q[1])/2<v.b).map(q=>[q[0]-v.a+v.at,q[1]-v.a+v.at,q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>19||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,n:l,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP[FCAP.length-1].e=99;FCAP.forEach((c,j)=>{const n=FCAP[j+1];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,FR[c.i].t0);if(c.i!==0&&c.i!==4)c.e=Math.min(c.e,FR[c.i].t1)});
/* kamera */
initShots();SH_.length=0;for(const c of [...FR].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FK=(c,t)=>{const k=c.k;if(!Array.isArray(k[0]))return k;const u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
cam0=t=>{window.KN0=FC.kn?1:0;const [x,z,gs]=FK(FC,t);return {x,z,gs,i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FK(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
/* yukarı uzayan duvarda gölge çizgisi görünmesin; laboratuvar tahtası finali ele vermesin */
{const r0=SCENE.room;SCENE.room=t=>r0(t).replace(/<rect x="-1500" y="[-\d.]+" width="4100" height="4[23]0" fill="url\(#gTv\)"[^>]*\/>/g,'').replace(/<text[^>]*>(ZOMBİLER KORKUNUN|KOKUSUNU ALIR|KORKMAYANI|FARK ETMEZLER)<\/text>/g,'')}
/* üst yazı */
const FNT='LG',FCL=[['#FFF27A'],['#FFFFFF']];
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="#17102E" stroke-width="${fs*.24}" stroke-linejoin="round" fill="#17102E" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,'#17102E'),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
SCENE.overlay=(T,t)=>'';
drawCap=()=>{$('cap').style.display='none'};
{const F=el('g',{id:'fragU'},$('stage'));$('stage').querySelector('style')||0}
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],Z:['TELSİZ','#C6E87A']};
let FMS=null;const OLC=s=>{if(!FMS)FMS=el('text',{x:0,y:-500,'font-size':60},$('stage'));FMS.textContent=s;return FMS.getComputedTextLength()};
function altyazi(T){const c=FCAP.find(q=>T>=q.s&&T<q.e);if(!c||FR[c.i].s===0)return '';if(c.i===0&&T<1.6)return '';
 const sp=OLC('a a')-OLC('aa'),W=c.r.map(r=>r.map(q=>OLC(q[2]))),w=W.map(r=>r.reduce((a,b)=>a+b+sp,-sp)),mw=Math.max(...w)+72,h=c.r.length*78+34,y=FC.sy||1412;let s='';
 c.r.forEach((r,j)=>{let x=540-w[j]/2;r.forEach((q,m)=>{const on=T>=q[0]-.03&&T<(r[m+1]?r[m+1][0]-.03:q[1]+.3);s+=`<text x="${x}" y="${y+72+j*78}" font-size="60" fill="${on?'#FFE23D':'#FFF'}">${q[2]}</text>`;x+=W[j][m]+sp})});
 const [nm,cl]=FCOL[c.who],nw=nm.length*23+44,x0=540-mw/2,k=Math.min(1,.9+.1*clamp((T-c.s)/.1));
 return `<g transform="translate(540 ${y+h/2}) scale(${k}) translate(-540 ${-(y+h/2)})"><rect x="${x0}" y="${y}" width="${mw}" height="${h}" rx="30" fill="#14121E" fill-opacity=".86"/><rect x="${x0+24}" y="${y-34}" width="${nw}" height="50" rx="22" fill="${cl}"/><text x="${x0+24+nw/2}" y="${y+2}" font-size="32" text-anchor="middle" fill="#1B1B1F">${nm}</text>${s}</g>`}
function ust(T,t){const c=FC,u=T-c.t0;let h='';
 if(c.h!==0){const k=blkAt(c.a).k,d0=FR.find(q=>q.h!==0&&blkAt(q.a).k===k),v=T-d0.t0,p=1.26*(1+.34*Math.exp(-v*7)*Math.abs(Math.cos(v*9)));h+=BN.sayac(t,k,SN(t)).replace('translate(-398 862)',`translate(${54+140} 256) scale(${p}) translate(-111 -52)`).replace('translate(1364 914)','translate(872 256) scale(1.26)')}
 if(c.alarm&&u<c.alarm+.05){const q=scr(1290,452,t),w=c.k.length?FK(c,t)[1]:1;for(const f of [0,.5]){const r=(u*1.7+f)%1;h+=`<circle cx="${q[0]}" cy="${q[1]}" r="${(62+62*r)*w}" fill="none" stroke="#FF3B4E" stroke-width="${16*(1-r)+3}" opacity="${1-r}"/>`}}
 /* etiket, ardışık çekimlerde sürer */
 for(const d of FR)for(const [tx,a,b0,y,fs] of d.e||[]){const b=b0===99?d.t1-d.t0:b0===98?FR[FR.indexOf(d)+1].t1-d.t0:b0,v=T-d.t0;if(v<a||v>=b-1e-4)continue;const son=d.son,k=(v-a<.2&&!(d===FR[0]))?Math.max(.01,back(clamp((v-a)/.2))):1,ek=1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const f=d===FR[0]?1:j===0&&/^\d+\. KAT$/.test(s)?.8:1;h+=buyuk(s,540,y+j*fs*1.02,fs*f*(OLCF(s,fs*f)>940?940/OLCF(s,fs*f):1),k*ek*z,-3+(d===FR[0]?1.2*Q(T*47)*Math.exp(-v*1.2):0),/KURTULACAK|SAKIN|BASMA/.test(s)?(/BASMA|KURTULACAK/.test(s)?'#FF5A4A':'#FFF'):/^\d+\. KAT$/.test(s)?'#FFF':'#FFE23D')})}
 if(c.son){const y=1190+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="#17102E" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
const OLCF=(s,fs)=>{if(!FMS)OLC('a');FMS.setAttribute('font-size',fs);FMS.style.fontFamily='LG';FMS.textContent=s.replace(/İ/g,'I');const w=FMS.getComputedTextLength();FMS.style.fontFamily='';FMS.setAttribute('font-size',60);return w};
function rf(T){FT=T;let c=FR[0];for(const q of FR)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0));render(t);$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

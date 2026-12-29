/* SIFIR DÜNYASI dikey fragman (Shorts): film sahneleri dikey kadrajla yeniden çizilir. FR: çekim listesi.
   a-b film zamanı · v görünenler (null: hepsi) · k [x,z,gs] ya da uçlar [[u,x,z,gs],..] · V sesler [film a, film b, çekim içi başlangıç]
   e etiket [metin satırları '|', başlangıç, bitiş, y, boy, renk] · w pencere [y, ölçek, (t,u)=>çizim] · s:0 altyazı yok */
const FR=[
 {a:31.93,b:34.25,v:['PA','T'],k:[[0,985,2.3,2500],[.5,800,1.08,1400],[2.32,815,1.12,1400]],V:[[31.93,34.24]],e:[['GÖKYÜZÜ|AÇILDI!',0,99,182,120]]},
 {a:35.62,b:37.12,v:['PH'],k:[[0,1150,1.1,1370],[1.5,1165,1.16,1380]],V:[[35.62,37.1,0]]},
 {a:54.08,b:55.7,v:['PA','T'],k:[[0,672,1.15,1500],[1.62,672,1.2,1520]],V:[[54.1,54.95,.1]],e:[['OYUNUN İÇİNE|DÜŞTÜLER!',0,99,270,120]]},
 {a:97.2,b:99.95,v:['PA','PH','D','N','C'],k:[[0,-640,1.22,1370],[.25,-640,1.22,1370],[2.5,30,1.3,1370],[2.75,30,1.3,1370]],V:[[97.22,99.9]],tag:1},
 {a:100.0,b:101.15,v:['T'],k:[[0,440,1.9,1370],[1.15,440,2.15,1372]],V:[[100.02,101.15]],tag:1},
 {a:117.72,b:120.8,v:['PA'],d:{PA:-280},k:[[0,-370,1.6,1370],[3.04,-370,1.85,1375]],V:[[117.72,120.82]],win:'sil'},
 {a:166.58,b:168.33,v:['T'],emo:'fear',d:{T:-160},k:[[0,990,1.75,1370],[1.75,990,1.85,1370]],V:[[166.6,168.32]],win:'ad'},
 {a:168.8,b:170.7,v:['T'],d:{T:-160},k:[[0,990,2.1,1372],[1.83,990,2.45,1378]],V:[[168.8,170.7]],e:[['PITIR KİM?',0,99,430,176]]},
 {a:408.1,b:409.55,v:['PA'],sil:[494.6,40,150],k:[[0,470,1.35,1370],[1.45,470,1.45,1370]],V:[[408.12,409.3]],e:[['DÜNYA|SİLİNİYOR!',0,99,300,150]]},
 {a:447.9,b:449.65,v:[],k:[[0,1150,1.1,1390],[1.75,1140,.95,1390]],V:[[455.44,456.74,.38]]},
 {a:492.2,b:493.17,v:['PA'],emo:'fear',k:[[0,850,1.05,1370],[.27,850,1.05,1370],[.97,80,1.15,1370]],V:[]},
 {a:494.54,b:495.68,v:['PA'],tp:0,k:[[0,-440,1.7,1370],[1.14,-440,1.8,1370]],V:[[494.56,495.55]],win:'can'},
 {a:498.28,b:500.45,v:['PA'],emo:'fear',tp:0,sol:t=>lerp(.7,2,RP(t,498.7,499.9))*(.9+.1*Q(t*40)),k:[[0,-470,1.6,1370],[2.17,-470,1.76,1370]],V:[[498.28,500.44,0,498.5]],e:[['POFİ|SİLİNİYOR!',0,99,300,140]]},
 {a:504.78,b:507.2,v:['T'],bk:0,k:[[0,690,1.95,1370],[2.31,690,2.35,1376]],V:[[504.8,507.18]]},
 {a:509.04,b:511.2,v:['T'],k:[[0,860,1.1,1370],[2.16,860,1.16,1370]],V:[[509.05,511.2]]},
 {a:624.5,b:626.85,v:['T'],k:[[0,615,2.0,1370],[2.35,620,2.25,1392]],V:[[626.86,628.76,.45]],e:[['TAŞIN GÖZÜ VAR!',.45,99,430,130]]},
 {a:739.4,b:741.85,v:['PA'],look:'DEVF',k:[[0,760,.92,1375],[2.45,770,.98,1375]],V:[[744.25,746.5,.04,744.1]],e:[['O NE?!',0,99,300,180]]},
 {a:1.55,b:3.85,v:['T'],look:'SAN',k:[[0,665,1.4,1370],[2.3,665,1.43,1370]],V:[[1.55,3.4]],e:[['SIFIR DÜNYASI',0,99,215,150],['TAM BÖLÜM KANALDA!',.15,99,345,90,'#FFF']],son:1}
];
{let z=0;for(const c of FR){c.t0=z;z+=Math.round((c.b-c.a)*60)/60;c.t1=z}}
const FSURE=FR[FR.length-1].t1;let FT=0,FC=FR[0];
/* sesler: [cekim, film a, film b, fragman başı] */
const FVO=[];FR.forEach((c,i)=>c.V.forEach(([a,b,d,wa])=>FVO.push({i,a,b,wa,at:c.t0+(d===undefined?a-c.a:d)})));
const FLINE=(a,b)=>L.find(l=>l.s<b-.1&&l.e>a+.1);FVO.forEach(v=>v.who=FLINE(v.a,v.b).who);
/* altyazı: kelimeler tek tek yanar */
const FCAP=[];for(const v of FVO){const l=FLINE(v.a,v.b),w=l.w.filter(q=>(q[0]+q[1])/2>(v.wa||v.a)&&(q[0]+q[1])/2<v.b).map((q,k)=>[v.wa&&!k?v.at:q[0]-v.a+v.at,q[1]-v.a+v.at,q[2]]);const uz=w.reduce((a,q)=>a+q[2].length+1,0)>38;let row=[[]],n=0,son=0;for(const q of w){const r=row[row.length-1];if(r.length&&(n+q[2].length>19||(uz&&son))){if(uz&&son&&row.length%2)row.push([]);row.push([]);n=0}row[row.length-1].push(q);n+=q[2].length+1;son=/[.!?]$/.test(q[2])}
 for(let k=0;k<row.length;k+=2){const r=row.slice(k,k+2).filter(q=>q.length),f=r.flat();if(!f.length)continue;if(!k)f[0][2]=f[0][2][0].toLocaleUpperCase('tr')+f[0][2].slice(1);FCAP.push({s:f[0][0]-.06,e:f[f.length-1][1]+.14,r,who:l.who,i:v.i})}}
FCAP.sort((a,b)=>a.s-b.s);FCAP.forEach((c,j)=>{const n=FCAP[j+1],q=FR[c.i];if(n)c.e=Math.min(c.e,n.s);c.s=Math.max(c.s,q.t0);if(!n||n.i!==c.i)c.e=Math.max(c.e,q.t1);c.e=Math.min(c.e,q.t1)});
/* ağız fragmandaki sesi izler: söz başka film anından gelse de dudak tutar, sözü olmayanın ağzı oynamaz */
{const KM=w=>w==='P'&&CUR?CAST[CUR].amp:w,VV=w=>FVO.find(v=>v.who===w&&FT>=v.at&&FT<v.at+v.b-v.a),DL=v=>v.a+FT-v.at-Math.min(FC.b-1e-3,FC.a+FT-FC.t0);
 const a0=amp;amp=(w,t)=>{const v=VV(KM(w));return v?a0(w,t+DL(v)):0};const v0=visAt;visAt=(w,t)=>{const v=VV(KM(w));return v?v0(w,t+DL(v)):'X'}}
/* kamera */
initShots();SH_.length=0;for(const c of [...FR].sort((p,q)=>p.a-q.a))SH_.push({t:c.a,t1:c.b,tr:'cut',x:540,z:1,c});
const FK=(c,t)=>{const k=c.k,u=t-c.a;let i=0;while(i<k.length-2&&u>=k[i+1][0])i++;const p=k[i],q=k[i+1],r=clamp((u-p[0])/(q[0]-p[0])),e=k.length>2?r*r*(3-2*r):r;return [1,2,3].map(j=>lerp(p[j],q[j],e))};
cam0=t=>{const [x,z,gs]=FK(FC,t);return {x,z,gs,i:shotIdx(t)}};
SHN=t=>{const c=FC,[x,z,gs]=FK(c,t);return {t:c.a,fix:{x,z:z*1920/1080,gs,push:0},show:c.v,shot:'two',on:['PA'],tr:'cut',k:'F'}};
OBJ.DEVF=[1000,620];{const k0=tkv;tkv=(id,k,t,d)=>{const f=k==='look'?FC.look:k==='emo'?FC.emo:0;return f?{...k0(id,k,t,d),v:f,pv:f}:k0(id,k,t,d)}}
/* yalnız bu fragmanda: karakteri arkadaki çiçekten ayırmak için yana al, zemini dikey kare için aşağı uzat, gereksiz eşyayı gizle */
{const t0=track;track=(id,t)=>{const p=t0(id,t),d=FC.d&&FC.d[id];return d?{...p,x:p.x+d}:p}}
for(const n in FS)if(typeof FS[n]==='function'&&!/^(bagac|kat)$/.test(n)){const f=FS[n];FS[n]=(...a)=>{const r=f(...a);return Array.isArray(r)?r.map(l=>({...l,s:()=>{const h=l.s();return typeof h==='string'?h.replace(/V1500H/g,'V2600H').replace(/V1400Z/g,'V2400Z').replace(/V1300Z/g,'V2300Z').replace('L930 1300 H-1200Z','L900 2400 H-1200Z').replace('L900 1500 H','L860 2500 H'):h}})):r}}
{const r0=SCENE.room;SCENE.room=t=>{let h=r0(t);if(FC.bk===0){const b=BKG(t);if(b)h=h.replace(b,'')}if(FC.sil){const [q,x0,x1]=FC.sil,u=t-FC.a,k=u/(FC.b-FC.a);h=`<g transform="translate(${(lerp(x0,x1,k)-SILX(q+u)).toFixed(1)} 0)">${SILD(q+u)}</g>`+h}return h}}
{const p0_=SCENE.props;SCENE.props=(t,o)=>{const h=p0_(t,o);return FC.tp===0?h.replace(`<g transform="translate(-235 ${Yw(-52)})`,`<g display="none" transform="translate(-235 ${Yw(-52)})`):h}}
/* dağ fragmanda büyük ve ortada yükselir; yalnız gölgesi görünür (kim olduğu filmde) */
{const f=FS.kiyi;FS.kiyi=()=>f().map((l,i)=>i===1?{...l,dyn:t=>{const u=t-739.4,y=KF([[0,215],[.75,150,easeIO],[1.05,145],[1.9,-60,easeIO],[2.45,-90]],u)+Q(t*60)*3;return `<g transform="translate(-${270} ${y})"><path d="M880 1500 Q900 420 1080 300 Q1180 236 1330 240 Q1500 244 1600 330 Q1770 460 1790 1500Z" fill="#54407E"/><path d="M912 760 Q930 440 1090 326 Q1190 262 1330 262" fill="none" ${STR(10,'#B48AC8')} opacity=".6"/></g>`}}:i===4?{...l,dyn:t=>l.dyn(t).split('<ellipse cx="1560" cy="800')[0]}:l)}
SCENE.shakes.push([739.7,9],[740.55,14]);
/* film pencereleri dikey kadraja göre yeniden çizilir (küçük pencere yok) */
{const f0=SCENE.fx;SCENE.fx=t=>{if(FC.tag)return '';const w=WIN.splice(0),h=f0(t);WIN.push(...w);return h}}
SCENE.overlay=()=>'';drawCap=()=>{$('cap').style.display='none'};
/* üst yazı */
const INKF='#17102E';
function buyuk(txt,x,y,fs,k,rot=-3,fill='#FFE23D'){return `<g class="fy" transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" font-family="LG" font-size="${fs}" text-anchor="middle"><text stroke="${INKF}" stroke-width="${fs*.24}" stroke-linejoin="round" fill="${INKF}" style="font-family:LG">${txt}</text><text fill="${fill}" style="font-family:LG">${txt}</text></g>`}
const NOKTA=()=>{for(const g of $('fragU').querySelectorAll('.fy')){const t=g.querySelectorAll('text');const s=t[1].textContent;if(!s.includes('İ'))continue;const fs=+g.getAttribute('font-size');for(const q of t)q.textContent=s.replace(/İ/g,'I');[...s].forEach((c,i)=>{if(c!=='İ')return;const b=t[1].getExtentOfChar(i),cx=b.x+b.width/2,cy=-fs*.84;const mk=(r,f)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.setAttribute('fill',f);return e};g.insertBefore(mk(fs*.2,INKF),t[1]);g.appendChild(mk(fs*.09,t[1].getAttribute('fill')))})}};
el('g',{id:'fragU'},$('stage'));
const FCOL={P:['POFİ','#5FE3CF'],T:['PITIR','#FF9EC4'],H:['HOPPO DAYI','#7FD0EE'],S:['SİSTEM','#8FE8FF'],A:['ANLATICI','#FFE2A0']};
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
 sil:(u,t)=>{const k=back(clamp((u+.12)/.22)),b=RP(u,.35,1.15),z=u>1.2;return PW(540,500,560,290,1.62,k,'KURAL 1',`${TX_(28,122,38,'CAN','#FFF')}${TX_(532,122,40,Math.round(100*(1-b))+'','#FFE27A','end')}${BAR(28,140,504,1-b,b>.5?'#FF3A5E':'#58E06A',34)}${z?`<rect x="24" y="196" width="512" height="70" rx="10" fill="#FF4D6D"/>${TX_(280,247,46,'SİLİNİRSİNİZ','#FFF','middle')}`:''}`,{kr:z?1:0})},
 ad:(u,t)=>{const k=u<.12?back(clamp((u+.1)/.22)):1,j=R_(Math.floor(t*11))>.6?(R_(Math.floor(t*23))-.5)*18:0;return PW(540+j,500,540,300,1.7,k,'HATA',`${TX_(270,134,66,'PITIR','#FFB0CF','middle')}${TX_(270,188,32,'Bu isim daha önce','#FFF','middle')}${u>.95?`<g transform="translate(270 238) scale(${back(clamp((u-.95)/.18))})"><rect x="-190" y="-34" width="380" height="68" rx="10" fill="#FF4D6D"/>${TX_(0,18,50,'ALINMIŞ!','#FFF','middle')}</g>`:''}${GLC(540,300,t,5)}`,{kr:1})},
 can:(u,t)=>{const v=lerp(20,8,RP(u,.05,.45)),p=1+.05*Math.max(0,Q(u*17));return PW(540,480,520,220,1.75*p,1,'POFİ',`${TX_(28,128,42,'CAN','#FFD0D8')}${TX_(492,128,58,Math.round(v)+'/100','#FF9AAA','end')}${BAR(28,150,464,v/100,'#FF3A5E',40)}`,{kr:1})}};
function ust(T,t){const c=FC,u=T-c.t0;let h='';
 if(c.win)h+=FWIN[c.win](u,t);
 if(c.tag){const kp=(k)=>k<=0?.001:back(clamp(k));for(const [id,yk,s,q,b] of c.v.includes('T')?[['T',345,'?',1,.02]]:[['N',300,'Sv 1',0,.1],['PH',470,'Sv 1',0,.35],['D',290,'Sv 1',0,.8],['PA',430,'Sv 1',0,1.15]]){const p=track(id,t),w=cam(t),x=540+(p.x-w.x)*w.z,y=w.gs-(p.y+yk)*w.z,k=kp((u-b)/.22)*(q?1+.1*Q(T*9):1);h+=`<g transform="translate(${x} ${y}) scale(${k*(q?3:1.9)})"><rect x="-62" y="-30" width="124" height="54" rx="15" fill="#101A3F" fill-opacity=".94" stroke="${q?'#FF5A8A':'#58E4FF'}" stroke-width="5"/>${TX_(0,q?12:9,q?44:33,s,q?'#FFB0CF':'#FFE27A','middle')}</g>`}}
 for(const [tx,a,b0,y,fs,rk] of c.e||[]){const b=b0===99?c.t1-c.t0:b0;if(u<a||u>=b-1e-4)continue;const k=u-a<.2&&c!==FR[0]?Math.max(.01,back(clamp((u-a+.03)/.2))):1,z=1+.02*Q(T*9);
  tx.split('|').forEach((s,j)=>{const g=OLCF(s,fs),f=fs*(g>950?950/g:1);h+=buyuk(s,540,y+j*fs*1.02,f,k*z,-3+(c===FR[0]?1.2*Q(T*47)*Math.exp(-u*1.2):0),rk||(j?'#FF6A5A':'#FFE23D'))})}
 if(c.son){const y=1180+14*Q(T*7);h+=`<g transform="translate(118 ${y}) scale(${.84*Math.max(.01,back(clamp((u-.3)/.25)))})"><path d="M-34 -150 H34 V-20 H86 L0 82 L-86 -20 H-34Z" fill="#FF3B4E" stroke="${INKF}" stroke-width="16" stroke-linejoin="round"/></g>`}
 return h}
function rf(T){FT=T;let c=FR[0];for(const q of FR)if(T>=q.t0-1e-6)c=q;FC=c;const t=Math.min(c.b-1e-3,c.a+(T-c.t0));render(t);$('fragU').innerHTML=ust(T,t)+altyazi(T);NOKTA();$('stage').appendChild($('fragU'))}

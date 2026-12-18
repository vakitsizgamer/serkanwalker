/* KLİMA SAVAŞI — motor2d + yaz salonu seti */
const XP=680,XT=1220,XB=1600,STORM=22.5,THAW=27.95;
const CAST={P:{rig:'pofi',x:XP,amp:'P'},T:{rig:'pitir',x:XT,amp:'T'},B:{rig:'bidik',x:2400,amp:'B',hidden:t=>t<12.2},
 D:{rig:'dog',x:110},N:{rig:'dino',x:300},C:{rig:'cat',x:900,y:1160,emo:'sleep'}};
const OBJ={AC:[1100,1070],REM:[420,20]};
const TL={
 P:[{t:0,emo:'nervous',look:'AC'},{t:1.1,look:'T'},{t:2.9,emo:'suspicion',H:'reach'},{t:3.25,emo:'happy',H:{m:'point',tg:'AC'}},{t:3.7,H:'rest',look:'SPK'},
  {t:5.9,emo:'happy'},{t:7.45,emo:'surprise',act:'flinch'},{t:8.3,emo:'nervous',look:'AC'},{t:8.9,look:'T',emo:'anger'},{t:10.2,H:'up',look:'D'},{t:11.0,H:'rest',look:'T',emo:'suspicion'},
  {t:11.6,emo:'nervous',look:'T'},{t:13.4,look:'B',emo:'curiosity'},{t:16.3,emo:'relief'},{t:17.6,emo:'surprise'},{t:19.95,emo:'fear',look:'T'},
  {t:STORM+.3,emo:'surprise',look:'AC'},{t:23.4,emo:'happy',look:'T'},{t:25.0,emo:'suspicion'},{t:27.4,x:850,dur:.35,move:'walk',H:'reach'},{t:27.8,x:XP,dur:.4,move:'walk',H:{m:'point',tg:'AC'}},{t:28.3,H:'rest',emo:'relief',look:'SPK'},
  {t:30.5,emo:'happy',look:'T',H:'reach'},{t:31.3,H:'rest'},{t:32.9,look:'N',emo:'surprise'},{t:33.4,emo:'nervous',look:'AC'}],
 T:[{t:0,emo:'happy',look:'P'},{t:2.95,emo:'surprise',act:'flinch'},{t:3.5,emo:'sad',act:'shiver',look:'SPK'},{t:5.2,act:'shiver'},{t:6.1,emo:'suspicion',look:'P'},
  {t:7.3,emo:'excited',H:'reach'},{t:7.8,H:{m:'point',tg:'AC'}},{t:8.4,H:'rest',emo:'happy',look:'SPK'},{t:10.2,emo:'surprise',look:'P'},{t:11.4,emo:'excited',H:'up'},{t:12.2,H:'rest',emo:'happy'},
  {t:13.4,look:'B',emo:'suspicion'},{t:16.3,emo:'disappointed'},{t:17.8,emo:'curiosity'},{t:19.0,emo:'excited'},{t:19.85,H:'reach',act:'hop'},{t:20.3,H:'rest',look:'CAM'},{t:20.7,look:'SPK'},
  {t:STORM+.2,emo:'surprise',look:'AC'},{t:23.2,emo:'fear',act:'shiver'},{t:24.0,look:'CAM'},{t:24.7,look:'P'},{t:28.3,emo:'relief',look:'P'},{t:30.9,emo:'sad',act:'shiver'},{t:32.9,emo:'curiosity',look:'N'},{t:33.4,emo:'happy',look:'P'}],
 B:[{t:12.2,x:XB,dur:.9,move:'walk',emo:'happy',look:'T'},{t:14.0,H:'gesture',look:'SPK'},{t:16.1,H:'pointL'},{t:16.6,H:'rest'},{t:17.25,emo:'nervous',H:'gesture'},{t:19.0,emo:'surprise',act:'flinch',look:'T'},{t:19.9,H:'rest',emo:'fear'},
  {t:STORM+.3,act:'shiver'},{t:23.2,emo:'fear'},{t:28.3,emo:'relief',look:'SPK'},{t:32.9,look:'N',emo:'surprise'}],
 D:[{t:0,emo:'happy',look:'SPK'},{t:10.3,emo:'surprise',act:'shiver'},{t:11.2,emo:'happy'},{t:STORM+.3,emo:'surprise',act:'jump'},{t:23.4,emo:'happy',act:'bounce'},{t:24.6,look:'T'},{t:28.6,emo:'happy',look:'SPK'}],
 N:[{t:0,emo:'happy',look:'SPK'},{t:10.3,emo:'surprise'},{t:11.0,emo:'happy'},{t:STORM+.3,emo:'excited',act:'hop'},{t:23.5,act:'hop'},{t:24.1,act:'hop'},{t:24.6,emo:'happy',look:'T'},
  {t:31.4,look:'REM',emo:'curiosity'},{t:32.3,x:400,dur:.45,move:'walk',emo:'excited'},{t:32.85,act:'jump'},{t:33.4,emo:'happy',look:'P'}],
 C:[{t:0,emo:'sleep'},{t:STORM+.3,emo:'surprise',act:'jump',look:'AC'},{t:23.6,emo:'anger',look:'T'},{t:28.6,emo:'sleep'}]};
const SHOTS=[{t:0,shot:'two',on:['P','T']},{t:5.9,shot:'two',on:['N','P'],tr:'cut'},{t:7.3,shot:'two',on:['P','T'],tr:'cut'},
 {t:10.2,shot:'wide',on:['D','N','P','T'],tr:'ease'},{t:11.5,shot:'two',on:['P','T'],tr:'cut'},{t:13.15,shot:'wide',on:['P','T','B'],tr:'ease'},
 {t:16.9,shot:'two',on:['T','B'],tr:'cut'},{t:STORM,shot:'wide',on:['N','P','T','B'],tr:'ease'},{t:24.6,shot:'reaction',on:'T',tr:'cut'},
 {t:27.4,shot:'two',on:['P','T'],tr:'cut'},{t:32.2,shot:'wide',on:['N','P','T'],tr:'ease'}];
/* ---- yardımcılar ---- */
function handPt(o,id,dir){const s=o[id].s;const d=DNA[CAST[id].rig];return [o[id].x+dir*d.hw*.85*s,o[id].y-d.h*.38*s]}
const sideTo=(o,a,b)=>Math.sign(o[b].x-o[a].x)||1;
function remote(x,y,s,rot){const K=INK;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${K}" stroke-linejoin="round"><rect x="-22" y="-60" width="44" height="120" rx="14" fill="#3A3F4E" stroke-width="6"/><circle cx="0" cy="-36" r="9" fill="#FF4B5C" stroke-width="3"/>${[0,1,2].map(i=>`<rect x="-12" y="${-14+i*20}" width="24" height="12" rx="4" fill="#9AA4B8" stroke-width="2"/>`).join('')}</g>`}
function tablet(x,y,s,rot){const K=INK;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${K}" stroke-linejoin="round"><rect x="-55" y="-75" width="110" height="150" rx="14" fill="#2A2F3C" stroke-width="6"/><rect x="-44" y="-62" width="88" height="118" rx="6" fill="#7FD3FF" stroke-width="3"/><circle cx="0" cy="-5" r="22" fill="#FFF" stroke-width="3"/><text x="0" y="5" font-size="26" text-anchor="middle" fill="${K}" stroke="none">°</text></g>`}
const REMK=[[0,'T'],[3.1,'P',3.3],[7.4,'T',7.7],[10.0,null],[31.35,'FLOOR',31.9]];
function holderPos(o,who,t){if(who==='FLOOR')return scr(OBJ.REM[0],OBJ.REM[1]+(t>=32.95&&t<33.25?-8:0),t);const dir=who==='P'?1:-1;return handPt(o,who,dir)}
function remoteFX(o,t){let cur=null,prev=null,t0=0,t1=0;for(const k of REMK){if(t>=k[0]){prev=cur;cur=k[1];t0=k[0];t1=k[2]||k[0]}}if(!cur)return '';
 let p=holderPos(o,cur,t);const s=o.P.s;if(t<t1&&prev){const a=holderPos(o,prev,t);const u=(t-t0)/(t1-t0);p=arc(a,p,easeIO(u),160*s)}
 let h=remote(p[0],p[1],s*.9,cur==='FLOOR'?80:(cur==='P'?20:-20));
 for(const [tp,who] of [[3.4,'P'],[8.2,'T'],[33.2,'FLOOR']]){if(inR(t,tp-.15,tp+.35)){const ac=scr(OBJ.AC[0]-200,OBJ.AC[1],t);const q=holderPos(o,who,t);const u=clamp((t-tp+.15)/.3);
  h+=`<path d="M${q[0]} ${q[1]-40*s} L${lerp(q[0],ac[0],u)} ${lerp(q[1]-40*s,ac[1],u)}" stroke="#FF4B5C" stroke-width="7" stroke-dasharray="14 12" opacity="${1-ramp(t,tp+.2,tp+.35)}"/>`+word(ac[0]+120,ac[1]-90,'BİP!'.replace('İ','I'),(t-tp)/.6,'#FFF',-6,60)}}
 return h}
const TABK=[[12.2,'B'],[19.9,'T',20.25],[27.5,'P',27.85],[29.0,null]];
function tabletFX(o,t){let cur=null,prev=null,t0=0,t1=0;for(const k of TABK){if(t>=k[0]){prev=cur;cur=k[1];t0=k[0];t1=k[2]||k[0]}}if(!cur||!o[cur].vis)return '';
 const pos=w=>handPt(o,w,w==='B'?-1:(w==='P'?1:-1));let p=pos(cur);const s=o[cur].s;if(t<t1&&prev){p=arc(pos(prev),p,easeIO((t-t0)/(t1-t0)),140*s)}
 return tablet(p[0],p[1]-10*s,s*.8,cur==='B'?-12:12)}
/* battaniye */
function blanket(o,id,s,k){if(k<=0)return '';const f=o[id];const w=(id==='P'?195:165)*s,h=(id==='P'?118:84)*s;const x=f.x,y=f.y;const K=INK;const fl=Math.sin(o.__t*9)*6*s;
 return `<g opacity="${k}" stroke="${K}" stroke-linejoin="round"><path d="M${x-w} ${y-8*s} Q${x-w-20*s} ${y-h*.6} ${x-w*.6} ${y-h+fl} Q${x} ${y-h*1.08} ${x+w*.6} ${y-h-fl} Q${x+w+20*s} ${y-h*.6} ${x+w} ${y-8*s} Q${x} ${y+12*s} ${x-w} ${y-8*s}Z" fill="#FFB23F" stroke-width="${7*s}"/>
 ${[-.5,0,.5].map(u=>`<path d="M${x+u*w*1.6} ${y-h*1.02} L${x+u*w*1.5} ${y}" stroke="#E8574A" stroke-width="${14*s}" opacity=".7"/>`).join('')}<path d="M${x-w*.95} ${y-h*.45} Q${x} ${y-h*.55} ${x+w*.95} ${y-h*.45}" stroke="#E8574A" stroke-width="${14*s}" fill="none" opacity=".7"/>
 <path d="M${x-w*.2} ${y-h} Q${x} ${y-h*.7} ${x+w*.25} ${y-h*1.01}" fill="none" stroke-width="${5*s}"/></g>`}
function blankets(o,t){const bt=1-ramp(t,30.9,31.3),bp=ramp(t,31.0,31.35);let h='';
 if(bt>0)h+=blanket(o,'T',o.T.s,1);
 if(inR(t,30.9,31.35)){const u=easeIO(ramp(t,30.9,31.35));const a=[o.T.x,o.T.y-200*o.T.s],b=[o.P.x,o.P.y-200*o.P.s];const p=arc(a,b,u,180*o.P.s);
  h+=`<path transform="translate(${p[0]} ${p[1]}) rotate(${u*360})" d="M-120 -40 Q0 -90 120 -40 L100 60 Q0 20 -100 60Z" fill="#FFB23F" stroke="${INK}" stroke-width="7"/>`}
 if(t>=31.35)h+=blanket(o,'P',o.P.s,1);return h}
/* buz kalıbı */
function ice(o,t){const k=easeOut(ramp(t,23.3,23.9))*(1-ramp(t,28.0,29.0));if(k<=0)return '';const s=o.T.s;const x=o.T.x,y=o.T.y,w=200*s,h=360*s*k;const K=INK;
 return `<g stroke="${K}" stroke-linejoin="round"><rect x="${x-w}" y="${y-h}" width="${2*w}" height="${h}" rx="${18*s}" fill="#BFEFFF" opacity=".45" stroke-width="${8*s}"/><path d="M${x-w+20*s} ${y-h+20*s} L${x-w+60*s} ${y-h+20*s} L${x-w+20*s} ${y-h+90*s}Z" fill="#FFF" opacity=".7" stroke="none"/>
 <path d="M${x+w-40*s} ${y-h+40*s} l-30 ${50*s} M${x-w*.3} ${y-30*s} l${40*s} -${40*s}" stroke="#FFF" stroke-width="${5*s}" opacity=".8"/>${[0,1,2,3].map(i=>`<path d="M${x-w+i*w*.6+20*s} ${y-h} l${14*s} ${(30+i%2*20)*s} l${14*s} -${(30+i%2*20)*s}Z" fill="#DFF4FF" stroke-width="${3*s}"/>`).join('')}</g>`
  +(t>27.95?`<ellipse cx="${x}" cy="${y+6}" rx="${w*1.3*ramp(t,28.0,29.0)}" ry="${24*s}" fill="#7FD3FF" opacity=".55"/>`:'')}
/* sıcak: ter + sıcak dalga */
function heat(o,t){let h='';const tp=SAL_CFG.temp(t);if(tp<28||!o.P.vis)return '';const f=faceOf(o,'P');const s=o.P.s;
 for(let i=0;i<3;i++){const q=((t*.9+i*.33)%1);h+=`<path d="M${f[0]+(-90+i*80)*s} ${f[1]-170*s-q*120*s} q${12*s} ${-18*s} 0 ${-36*s} q${-12*s} ${-18*s} 0 ${-36*s}" stroke="#FF9466" stroke-width="${6*s}" fill="none" stroke-linecap="round" opacity="${.8*Math.sin(q*PI)}"/>`}
 return h}
/* vantilatör + ısıtıcı (dünya katmanı, karakterlerin arkası) */
function fanW(t){if(t<10.25)return '';const K=INK;const x=20,y=GY;const k=easeOut(ramp(t,10.25,10.6));const on=t<STORM;const a=t*(on?1400:200);let h=`<g transform="translate(${x} ${y}) scale(${k})" stroke="${K}" stroke-linejoin="round"><ellipse cx="0" cy="-8" rx="90" ry="22" fill="#5A6070" stroke-width="7"/><path d="M0 -10 L0 -380" stroke-width="16"/>
 <circle cx="0" cy="-470" r="130" fill="#DFF4FF" stroke-width="9"/>`;for(let i=0;i<3;i++)h+=`<ellipse cx="0" cy="-530" rx="30" ry="62" fill="#5AA8FF" stroke-width="5" transform="rotate(${a+i*120} 0 -470)"/>`;
 h+=`<circle cx="0" cy="-470" r="20" fill="#FFC83D" stroke-width="5"/>${[0,1,2,3].map(i=>`<path d="M-120 ${-470+i*-30+60} L120 ${-470+i*-30+60}" stroke-width="3" opacity=".5"/>`).join('')}</g>`;
 if(on&&t>10.5)for(let i=0;i<6;i++){const u=((t*1.6+i*.17)%1);const yy=GY-560+i*45;h+=`<path d="M${140+u*1300} ${yy} q60 -20 120 0" stroke="#BFEFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity="${.85*Math.sin(u*PI)}"/>`}
 return h}
function heaterW(t){if(t<11.5)return '';const K=INK;const x=1450,y=GY;const k=easeOut(ramp(t,11.5,11.85));const on=t<STORM;const g=on?.75+.25*Math.sin(t*8):0;
 return `<g transform="translate(${x} ${y}) scale(${k})" stroke="${K}" stroke-linejoin="round"><rect x="-80" y="-240" width="160" height="230" rx="22" fill="#E8574A" stroke-width="8"/><rect x="-60" y="-215" width="120" height="150" rx="10" fill="#3A1E1E" stroke-width="5"/>
 ${[0,1,2].map(i=>`<rect x="-48" y="${-200+i*46}" width="96" height="22" rx="10" fill="#FF8A3D" opacity="${g}" stroke="none"/>`).join('')}<circle cx="-40" cy="-38" r="12" fill="#FFC83D" stroke-width="4"/><path d="M-60 -10 L-60 6 M60 -10 L60 6" stroke-width="12"/></g>`
 +(on?[0,1,2].map(i=>{const q=((t*.8+i*.33)%1);return `<path d="M${x-40+i*40} ${y-260-q*200} q14 -20 0 -40 q-14 -20 0 -40" stroke="#FF9466" stroke-width="8" fill="none" opacity="${.7*Math.sin(q*PI)}"/>`}).join(''):'')}
/* kar fırtınası (ekran) */
function snow(t){const k=SAL_CFG.cold(t);if(k<=0)return '';let h='';for(let i=0;i<90;i++){const sp=.6+RND2(i)*.8;const x=((RND2(i*3)*1300+t*sp*520)%1300)-110;const y=((RND2(i*7)*2000+t*sp*700)%2000)-40;const r=4+RND2(i*5)*9;
 h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF" stroke="#BFD8EA" stroke-width="2" opacity="${k}"/>`}
 for(let i=0;i<8;i++){const u=((t*2.2+i*.13)%1);h+=`<path d="M${-100+u*1300} ${300+i*190} q80 -30 160 0" stroke="#FFF" stroke-width="9" fill="none" stroke-linecap="round" opacity="${.6*k*Math.sin(u*PI)}"/>`}return h}
/* tablet ekranı (ekran içi) */
function phoneUI(T){if(!inR(T,20.3,23.0))return '';const K=INK;const k=easeOut(ramp(T,20.3,20.55))*(1-ramp(T,22.75,23.0));const n=Math.min(4,Math.floor((T-20.6)/.2)+1);
 let h=`<g transform="translate(540 760) scale(${k})" stroke="${K}" stroke-linejoin="round"><rect x="-250" y="-330" width="500" height="560" rx="44" fill="#2A2F3C" stroke-width="10"/><rect x="-220" y="-298" width="440" height="496" rx="22" fill="#EAF6FF" stroke-width="5"/>`;
 h+=`<g>${[0,1,2,3].map(i=>`<circle cx="${-90+i*60}" cy="-230" r="18" fill="${i<n&&T>20.6?K:'#FFF'}" stroke-width="5"/>`).join('')}</g>`;
 if(T<21.6)for(let r=0;r<3;r++)for(let c=0;c<3;c++){const d=r*3+c+1;const pr=d<=4&&inR(T,20.6+(d-1)*.2,20.6+(d-1)*.2+.15);h+=`<g transform="translate(${-110+c*110} ${-120+r*100}) scale(${pr?.85:1})"><circle r="40" fill="${pr?'#5AA8FF':'#FFF'}" stroke-width="5"/><text y="16" font-size="44" text-anchor="middle" fill="${K}" stroke="none">${d}</text></g>`}
 else{const pr=inR(T,22.3,22.6);h+=`<g transform="translate(0 0) scale(${pr?.9:1+.04*Math.sin(T*10)})"><rect x="-190" y="-100" width="380" height="200" rx="34" fill="#4FC3F7" stroke-width="8"/><text y="-10" font-size="50" text-anchor="middle" fill="#FFF" stroke="${K}" stroke-width="7" paint-order="stroke">KUZEY</text><text y="58" font-size="50" text-anchor="middle" fill="#FFF" stroke="${K}" stroke-width="7" paint-order="stroke">KUTBU</text></g><text y="170" font-size="60" text-anchor="middle" stroke="none">❄️</text>`}
 return h+'</g>'}
function endCard(T){if(T<33.6)return '';const k=easeOut(ramp(T,33.6,33.95));const a=ramp(T,34.2,34.5);const K=INK;
 return `<g transform="translate(540 600) scale(${k})"><rect x="-440" y="-66" width="880" height="132" rx="66" fill="#FFF" stroke="${K}" stroke-width="9"/><text y="22" font-size="56" text-anchor="middle" fill="${K}">🔥 Sıcak mı, soğuk mu? ❄️</text></g>`+
 `<g transform="translate(540 750) scale(${easeOut(a)})" opacity="${a}"><rect x="-170" y="-44" width="340" height="88" rx="44" fill="#FF2D2D" stroke="${K}" stroke-width="7"/><text y="16" font-size="46" text-anchor="middle" fill="#FFF">ABONE OL</text></g>`}
function copier(t){return ''}
const SCENE={room:t=>room(t),back:t=>sideProps(t)+fanW(t)+heaterW(t),lights:t=>lights(t),front:t=>front(t),
 shakes:[[STORM+.1,8],[23.4,5],[33.2,4]],
 qaAllow:(t,id,k)=>(k==='small'&&id!=='P'&&id!=='T'),
 props:(t,o)=>{o.__t=t;return blankets(o,t)+ice(o,t)+heat(o,t)+remoteFX(o,t)+tabletFX(o,t)},
 fx:(t,o)=>snow(t)+(inR(t,STORM,STORM+.35)?`<rect x="0" y="0" width="1080" height="1920" fill="#FFF" opacity="${.7*(1-ramp(t,STORM,STORM+.35))}"/>`:''),
 overlay:(T,t,o)=>phoneUI(T)+endCard(T)+(T<1?word(300,900,'30°',T/1.0,'#FF6B5A',-8,0):'')};

/* ===== BAHÇE ŞENLİĞİ seti (motor2d) — açık hava, gündüz, balon/şenlik teması =====
   Kulübe setiyle aynı arayüz: room(t), sideProps(t), copier(t) (burada balon makinesi), lights(t), front(t).
   Sahne isterse önce SEN_CFG={MACH:[x0,x1],MACHH,BONK} tanımlar. */
const SEN=Object.assign({MACH:[1740,2020],MACHH:330,BONK:-1e9,HZ:1180},typeof SEN_CFG!=='undefined'?SEN_CFG:{});
const senDefs=`<defs><linearGradient id="senSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FA0F5"/><stop offset=".6" stop-color="#8ED3FF"/><stop offset="1" stop-color="#DDF4FF"/></linearGradient>
<linearGradient id="senGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EDB6A"/><stop offset=".5" stop-color="#6CC655"/><stop offset="1" stop-color="#4DAA44"/></linearGradient>
<linearGradient id="senHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A6E07A"/><stop offset="1" stop-color="#6FBF55"/></linearGradient>
<linearGradient id="senDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C98A"/><stop offset="1" stop-color="#D89B57"/></linearGradient>
<linearGradient id="senTank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E84A5F"/><stop offset=".45" stop-color="#FF7A8A"/><stop offset="1" stop-color="#B8283E"/></linearGradient>
<radialGradient id="senSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF7C2"/><stop offset=".6" stop-color="#FFE36B" stop-opacity=".55"/><stop offset="1" stop-color="#FFE36B" stop-opacity="0"/></radialGradient></defs>`;
function senCloud(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">${blobC(0,0,70,'#FFFFFF',INK)}</g>`}
function senHotAir(x,y,s,c1,c2,t){const K=INK;const sw=Math.sin(t*.9+x)*4;return `<g transform="translate(${x} ${y+sw}) scale(${s})" stroke="${K}" stroke-linejoin="round">
 <path d="M0 -120 C90 -120 110 -20 60 40 L28 80 L-28 80 L-60 40 C-110 -20 -90 -120 0 -120Z" fill="${c1}" stroke-width="7"/>
 <path d="M0 -120 C35 -110 40 -20 22 40 L12 80 L-12 80 L-22 40 C-40 -20 -35 -110 0 -120Z" fill="${c2}" stroke-width="5"/>
 <path d="M-26 80 L-20 112 M26 80 L20 112" stroke-width="4"/><rect x="-24" y="110" width="48" height="34" rx="6" fill="#B8783E" stroke-width="6"/>
 <ellipse cx="-38" cy="-70" rx="12" ry="26" fill="#FFF" opacity=".45" stroke="none"/></g>`}
function senTent(x,s,c,t){const K=INK;const y=SEN.HZ+60;let st='';for(let i=0;i<6;i++)st+=`<path d="M0 -230 L${-150+i*50} -60 L${-100+i*50} -60Z" fill="${i%2?'#FFF':c}" stroke="none"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${K}" stroke-linejoin="round"><rect x="-140" y="-60" width="280" height="140" fill="#FFF3D6" stroke-width="7"/><path d="M-60 80 L-60 0 Q0 -30 60 0 L60 80Z" fill="#7A4A2A" stroke-width="6"/>
 <path d="M0 -230 L-150 -60 L150 -60Z" fill="${c}" stroke-width="7"/>${st}<path d="M0 -230 L-150 -60 L150 -60Z" fill="none" stroke-width="7"/>
 ${[-150,-100,-50,0,50,100].map(dx=>`<path d="M${dx} -60 Q${dx+25} -30 ${dx+50} -60Z" fill="${c}" stroke-width="5"/>`).join('')}
 <path d="M0 -230 L0 -290" stroke-width="6"/><path d="M0 -290 L50 ${-276+Math.sin(t*4+x)*6} L0 -262Z" fill="#FFE14D" stroke-width="5"/></g>`}
function senTree(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 L-14 -170 L14 -170 L22 0Z" fill="#8A5530" stroke="${INK}" stroke-width="7"/>${blobC(0,-250,120,c,INK)}<circle cx="-50" cy="-290" r="16" fill="#FF5A6E" stroke="${INK}" stroke-width="4"/><circle cx="40" cy="-220" r="16" fill="#FF5A6E" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="-300" r="14" fill="#FF5A6E" stroke="${INK}" stroke-width="4"/></g>`}
function senBunting(x0,x1,y,sag,t,ph){const K=INK;const cols=['#FF5A6E','#FFC83D','#5AA8FF','#7BE07B','#B68CF2','#FF9EC4'];let h=`<path d="M${x0} ${y} Q${(x0+x1)/2} ${y+sag*2} ${x1} ${y}" stroke="${K}" stroke-width="5" fill="none"/>`;
 const n=Math.round((x1-x0)/70);for(let i=1;i<n;i++){const u=i/n;const x=lerp(x0,x1,u);const yy=y+sag*4*u*(1-u)*1;const w=Math.sin(t*3+i+ph)*5;h+=`<path d="M${x-26} ${yy} L${x+26} ${yy} L${x+w} ${yy+56}Z" fill="${cols[(i+ph)%6]}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}return h}
function senFlower(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L0 -60" stroke="#3E9A55" stroke-width="7"/>${[0,1,2,3,4].map(i=>`<circle cx="${Math.cos(i*1.256)*16}" cy="${-60+Math.sin(i*1.256)*16}" r="13" fill="${c}" stroke="${INK}" stroke-width="4"/>`).join('')}<circle cx="0" cy="-60" r="10" fill="#FFE14D" stroke="${INK}" stroke-width="4"/></g>`}
function room(t){const K=INK;const HZ=SEN.HZ;let h=senDefs;
 h+=`<rect x="-1400" y="-1600" width="5000" height="${HZ+1700}" fill="url(#senSky)"/>`;
 h+=`<circle cx="1650" cy="-150" r="330" fill="url(#senSun)"/><circle cx="1650" cy="-150" r="110" fill="#FFE36B" stroke="#FFB23F" stroke-width="8"/>`;
 for(let i=0;i<12;i++){const a=i/12*2*PI+t*.15;h+=`<path d="M${1650+Math.cos(a)*140} ${-150+Math.sin(a)*140} L${1650+Math.cos(a)*190} ${-150+Math.sin(a)*190}" stroke="#FFD23F" stroke-width="14" stroke-linecap="round"/>`}
 [[-300,-300,1.3],[500,-520,1.0],[1150,-120,.8],[2300,-420,1.2],[150,250,.7],[2050,180,.75]].forEach(([x,y,s],i)=>{h+=senCloud(((x+t*(14+i*4)+1600)%4200)-1200,y,s)});
 h+=senHotAir(((-100+t*10)%3800)-300,-380,1.0,'#FF5A6E','#FFC83D',t)+senHotAir(900,40+Math.sin(t*.5)*20,.7,'#5AA8FF','#FFF',t)+senHotAir(((2500-t*8)+4000)%4000-800,-80,.85,'#7BE07B','#FF9EC4',t);
 /* uzak tepeler */
 h+=`<path d="M-1400 ${HZ-20} Q-900 ${HZ-330} -300 ${HZ-80} Q300 ${HZ-380} 900 ${HZ-90} Q1500 ${HZ-340} 2100 ${HZ-70} Q2700 ${HZ-300} 3600 ${HZ-40} L3600 ${HZ+80} L-1400 ${HZ+80}Z" fill="url(#senHill)" stroke="${K}" stroke-width="7"/>`;
 for(const [x,s] of [[-500,.8],[-250,.6],[350,.7],[1350,.65],[1550,.85],[2600,.8],[2850,.6]])h+=pine(x,HZ-60,s,'#4FAF6A');
 /* çadırlar */
 h+=senTent(80,.95,'#FF5A6E',t)+senTent(1450,.85,'#5AA8FF',t)+senTent(2450,.95,'#B68CF2',t);
 /* çim */
 h+=`<rect x="-1400" y="${HZ+40}" width="5000" height="1600" fill="url(#senGrass)"/>`;
 /* çit */
 {let f='';for(let x=-1300;x<3500;x+=70)f+=`<path d="M${x} ${HZ+190} L${x} ${HZ+90} L${x+22} ${HZ+66} L${x+44} ${HZ+90} L${x+44} ${HZ+190}Z" fill="#FFF8EC" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  h+=`<rect x="-1300" y="${HZ+110}" width="4800" height="20" fill="#FFF8EC" stroke="${K}" stroke-width="5"/>`+f+`<rect x="-1300" y="${HZ+156}" width="4800" height="20" fill="#FFF8EC" stroke="${K}" stroke-width="5"/>`}
 for(let i=0;i<26;i++){const x=-900+i*170+(i%3)*30;h+=senFlower(x,HZ+235,.7,['#FF5A6E','#FFC83D','#5AA8FF','#FF9EC4','#B68CF2'][i%5])}
 /* süslemeler: bayrak ipleri */
 h+=senBunting(-900,500,-60,90,t,0)+senBunting(500,1900,-80,110,t,2)+senBunting(1900,3300,-60,90,t,4);
 h+=senBunting(-600,1000,260,60,t,1)+senBunting(1000,2700,250,70,t,3);
 /* yarış pankartı */
 {const x=1150,y=470,w=820;h+=`<path d="M${x-w/2-40} ${y+10} L${x-w/2} ${y-50} L${x-w/2} ${y+90}Z M${x+w/2+40} ${y+10} L${x+w/2} ${y-50} L${x+w/2} ${y+90}Z" fill="#E84A5F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="${x-w/2}" y="${y-60}" width="${w}" height="150" rx="24" fill="#FFF3D6" stroke="${K}" stroke-width="8"/><text x="${x}" y="${y+42}" font-size="96" text-anchor="middle" fill="#FF5A6E" stroke="${K}" stroke-width="10" paint-order="stroke">BALON YARIŞI</text>
  <path d="M${x-w/2+60} ${y-60} L${x-w/2+60} ${y-260} M${x+w/2-60} ${y-60} L${x+w/2-60} ${y-260}" stroke="${K}" stroke-width="5"/>`}
 /* sahne zemini: ahşap yuvarlak platform */
 h+=`<ellipse cx="1150" cy="${GY+40}" rx="1250" ry="210" fill="#C88A4A" stroke="${K}" stroke-width="9"/><ellipse cx="1150" cy="${GY+10}" rx="1220" ry="190" fill="url(#senDeck)" stroke="${K}" stroke-width="7"/>`;
 for(let i=-5;i<=5;i++)h+=`<path d="M${1150+i*200} ${GY-170} Q${1150+i*230} ${GY+20} ${1150+i*260} ${GY+190}" stroke="#B8783E" stroke-width="5" fill="none" opacity=".6"/>`;
 return h}
function sideProps(t){const K=INK;let h='';
 /* sol: büyük ağaç + hediye masası */
 h+=senTree(-260,GY-60,1.6,'#5CC16A');
 h+=`<g stroke="${K}" stroke-linejoin="round"><rect x="-520" y="${GY-210}" width="420" height="28" rx="8" fill="#FF9EC4" stroke-width="7"/><path d="M-500 ${GY-182} L-490 ${GY-40} M-120 ${GY-182} L-130 ${GY-40}" stroke-width="12"/>
  <rect x="-470" y="${GY-300}" width="110" height="90" rx="8" fill="#5AA8FF" stroke-width="6"/><path d="M-415 ${GY-300} L-415 ${GY-210} M-470 ${GY-255} L-360 ${GY-255}" stroke="#FFE14D" stroke-width="12"/>
  <path d="M-330 ${GY-210} L-320 ${GY-330} Q-260 ${GY-370} -200 ${GY-330} L-190 ${GY-210}Z" fill="#FFF3D6" stroke-width="6"/><path d="M-325 ${GY-300} Q-260 ${GY-280} -195 ${GY-300}" stroke="#FF5A6E" stroke-width="12" fill="none"/><path d="M-262 ${GY-352} L-262 ${GY-392}" stroke-width="6"/><path d="M-262 ${GY-392} q-10 -16 0 -30 q10 14 0 30Z" fill="#FFB23F" stroke-width="4"/></g>`;
 /* sağ: balon demeti direği */
 {const x=2330;h+=`<path d="M${x} ${GY} L${x} ${GY-520}" stroke="${K}" stroke-width="14"/><path d="M${x} ${GY} L${x} ${GY-520}" stroke="#FFF3D6" stroke-width="7"/>`;
  [['#FF5A6E',-80,-760],['#FFC83D',40,-800],['#5AA8FF',120,-700],['#7BE07B',-20,-660],['#B68CF2',-130,-640]].forEach(([c,dx,dy],i)=>{const sw=Math.sin(t*1.3+i)*10;
   h+=`<path d="M${x} ${GY-520} Q${x+dx/2} ${GY+dy/2-200} ${x+dx+sw} ${GY+dy+70}" stroke="${K}" stroke-width="3" fill="none"/><ellipse cx="${x+dx+sw}" cy="${GY+dy}" rx="62" ry="72" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="${x+dx+sw-20}" cy="${GY+dy-26}" rx="12" ry="20" fill="#FFF" opacity=".5"/>`})}
 return h}
/* balon makinesi (kulübedeki fotokopinin yerine) */
function copier(t){const K=INK;const [x0,x1]=SEN.MACH;const top=GY-SEN.MACHH;const on=t>=SEN.BONK;const w=x1-x0;let h=`<g stroke="${K}" stroke-linejoin="round">`;
 const jig=on&&t<SEN.BONK+6?Math.sin(t*50)*3:0;
 h+=`<g transform="translate(${jig} 0)"><rect x="${x0}" y="${top+60}" width="${w}" height="${SEN.MACHH-60}" rx="26" fill="url(#senTank)" stroke-width="9"/><rect x="${x0+20}" y="${top+80}" width="${w*.18}" height="${SEN.MACHH-110}" rx="12" fill="#FFF" opacity=".35" stroke="none"/>
 <rect x="${x0-14}" y="${top+40}" width="${w+28}" height="40" rx="14" fill="#FFC83D" stroke-width="8"/>
 <circle cx="${x0+w*.5}" cy="${top+170}" r="58" fill="#FFF8EC" stroke-width="8"/>`;
 const ang=on?lerp(-120,95,easeOut(ramp(t,SEN.BONK,SEN.BONK+.5)))+Math.sin(t*30)*4:-120;
 h+=`<path d="M${x0+w*.5} ${top+170} L${x0+w*.5+Math.cos(ang*PI/180-PI/2)*44} ${top+170+Math.sin(ang*PI/180-PI/2)*44}" stroke="#E84A5F" stroke-width="8" stroke-linecap="round"/><circle cx="${x0+w*.5}" cy="${top+170}" r="9" fill="${K}"/>
 <rect x="${x0+w*.5-70}" y="${top+250}" width="140" height="44" rx="10" fill="#1F2A30" stroke-width="6"/><text x="${x0+w*.5}" y="${top+284}" font-size="32" text-anchor="middle" fill="${on?'#7BFF8F':'#3E6A48'}" stroke="none">${on?'x99':'x1'}</text>
 <path d="M${x0+30} ${GY} L${x0+30} ${GY+16} M${x1-30} ${GY} L${x1-30} ${GY+16}" stroke-width="14"/>
 <rect x="${x0-30}" y="${top+120}" width="44" height="60" rx="10" fill="#5A6070" stroke-width="6"/></g></g>`;
 if(on&&t<SEN.BONK+.4){const k=1-ramp(t,SEN.BONK,SEN.BONK+.4);h+=`<circle cx="${x0+w*.5}" cy="${top+170}" r="${80+200*(1-k)}" fill="none" stroke="#FFF6B0" stroke-width="${18*k}"/>`}
 return h}
function front(t){const K=INK;let h='';
 const tuft=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-40 0 Q-30 -60 -14 -70 Q-10 -30 0 0 Q6 -80 20 -90 Q20 -30 28 0 Q40 -50 56 -60 Q46 -20 50 0Z" fill="#4DAA44" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 for(const [x,y,s] of [[-200,1760,1.2],[260,1790,1],[620,1800,1.1],[1050,1810,1],[1500,1795,1.2],[1900,1780,1],[2300,1760,1.2]])h+=tuft(x,y,s);
 for(const [x,y,c] of [[60,1780,'#FF5A6E'],[480,1810,'#FFC83D'],[880,1820,'#B68CF2'],[1300,1815,'#5AA8FF'],[1720,1805,'#FF9EC4'],[2100,1790,'#FFC83D']])h+=senFlower(x,y,1.1,c);
 /* yerde sönük balon ve hediye kutusu */
 h+=`<g stroke="${K}" stroke-linejoin="round"><path d="M-80 1800 q30 -40 70 -20 q30 20 -10 40 q-40 10 -60 -20Z" fill="#5AA8FF" stroke-width="5"/><rect x="2440" y="1700" width="110" height="90" rx="8" fill="#FF5A6E" stroke-width="6"/><path d="M2495 1700 L2495 1790 M2440 1745 L2550 1745" stroke="#FFE14D" stroke-width="12"/></g>`;
 return h}
function lights(t){let h='';/* yalnız gökyüzünde ışık: güneş hüzmeleri (karakterlerin üstüne düşmez) */
 for(let i=0;i<5;i++){const a=-2.4+i*.18;h+=`<path d="M1650 -150 L${1650+Math.cos(a)*1400} ${-150+Math.sin(a)*1400+900} L${1650+Math.cos(a+.06)*1400} ${-150+Math.sin(a+.06)*1400+900}Z" fill="#FFF8D6" opacity="${.12+.04*Math.sin(t+i)}"/>`}
 return h}
function blobC(cx,cy,r,fill,K){return `<g stroke="${K}" stroke-width="6"><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8}" fill="${fill}"/></g><g><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6-3}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55-3}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8-3}" fill="${fill}"/></g>`}
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-10" width="16" height="30" fill="#7A4A2A"/><path d="M0 -150 L45 -60 L22 -60 L55 0 L-55 0 L-22 -60 L-45 -60Z" fill="${c}" stroke="#2E5A34" stroke-width="5" stroke-linejoin="round"/></g>`}
function miniPofi(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="38" fill="#3EC7B6" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-8" r="10" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="-11" cy="-5" r="4" fill="${INK}"/><circle cx="13" cy="-7" r="4" fill="${INK}"/><path d="M-10 14 Q0 22 10 14" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function miniPitir(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -34 L-20 -58 M12 -34 L20 -58" stroke="${INK}" stroke-width="4"/><circle cx="-20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="0" rx="40" ry="36" fill="#FF9EC4" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-6" r="15" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-5" r="7" fill="${INK}"/><path d="M-10 16 Q0 24 10 16" fill="none" stroke="${INK}" stroke-width="4"/></g>`}

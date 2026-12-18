/* ===== YAZ SALONU seti (motor2d) — gündüz, sıcak yaz günü; duvarda klima =====
   Arayüz: room(t), sideProps(t), lights(t), front(t). Sahne önce SAL_CFG={temp:t=>derece, cold:t=>0..1 (kar/buz), hot:t=>0..1} tanımlar. */
const SAL=Object.assign({temp:()=>24,cold:()=>0,hot:()=>1,AC:[1100,430]},typeof SAL_CFG!=='undefined'?SAL_CFG:{});
const salDefs=`<defs><linearGradient id="salWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9B0"/><stop offset="1" stop-color="#FFC48F"/></linearGradient>
<linearGradient id="salFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99A5E"/><stop offset="1" stop-color="#B07440"/></linearGradient>
<linearGradient id="salSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FA0F5"/><stop offset="1" stop-color="#BFE8FF"/></linearGradient>
<linearGradient id="salSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2EB5D8"/><stop offset="1" stop-color="#1C86C0"/></linearGradient>
<linearGradient id="salSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BC8C0"/><stop offset="1" stop-color="#2F9A98"/></linearGradient>
<linearGradient id="salAC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D5DEE8"/></linearGradient>
<radialGradient id="salSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF7C2"/><stop offset=".6" stop-color="#FFE36B" stop-opacity=".6"/><stop offset="1" stop-color="#FFE36B" stop-opacity="0"/></radialGradient></defs>`;
function salPlant(x,y,s,t,ph){const K=INK;let h=`<g transform="translate(${x} ${y}) scale(${s})" stroke="${K}" stroke-linejoin="round">`;
 for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.36+Math.sin(t*1.1+i+ph)*.04;const L=160+(i%3)*40;const ex=Math.cos(a)*L,ey=-130+Math.sin(a)*L;
  h+=`<path d="M0 -130 Q${ex*.5+(i-3)*12} ${(-130+ey)/2} ${ex} ${ey} Q${ex*.5+(i-3)*28} ${(-130+ey)/2+20} 0 -130Z" fill="${i%2?'#4FAF6A':'#62C27A'}" stroke-width="5"/>`}
 return h+`<path d="M-60 -130 L60 -130 L44 0 L-44 0Z" fill="#E8744A" stroke-width="7"/><rect x="-70" y="-150" width="140" height="28" rx="8" fill="#FF9466" stroke-width="7"/></g>`}
function salFrame(x,y,w,h,inner,col){return `<g stroke="${INK}"><rect x="${x-12}" y="${y-12}" width="${w+24}" height="${h+24}" rx="8" fill="${col}" stroke-width="7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFF8EC" stroke-width="4"/></g>${inner}`}
function room(t){const K=INK;const c=SAL.cold(t);let h=salDefs;
 /* duvar + desen */
 h+=`<rect x="-1400" y="-1400" width="5000" height="${GY+1400}" fill="url(#salWall)"/>`;
 for(let x=-1400;x<3600;x+=160)h+=`<rect x="${x}" y="-1400" width="70" height="${GY+1240}" fill="#FFE8CC" opacity=".55"/>`;
 for(let x=-1350,i=0;x<3600;x+=160,i++)for(let y=-1300;y<GY-260;y+=220)h+=`<circle cx="${x+115}" cy="${y+(i%2)*110}" r="9" fill="#FF9EB0" opacity=".6"/>`;
 /* lambri */
 h+=`<rect x="-1400" y="${GY-260}" width="5000" height="260" fill="#7FC8B8" stroke="${K}" stroke-width="7"/><rect x="-1400" y="${GY-276}" width="5000" height="22" fill="#FFF8EC" stroke="${K}" stroke-width="6"/>`;
 for(let x=-1380;x<3600;x+=190)h+=`<rect x="${x}" y="${GY-220}" width="150" height="180" rx="10" fill="none" stroke="#5EA898" stroke-width="6"/>`;
 /* büyük pencere: yaz manzarası (deniz, güneş, martı) */
 {const x=330,y=520,w=520,hh=560;h+=`<rect x="${x-36}" y="${y-36}" width="${w+72}" height="${hh+72}" rx="14" fill="#FFF8EC" stroke="${K}" stroke-width="9"/>`;
  h+=`<defs><clipPath id="salWin"><rect x="${x}" y="${y}" width="${w}" height="${hh}"/></clipPath></defs><g clip-path="url(#salWin)"><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#salSky)"/>
  <circle cx="${x+380}" cy="${y+130}" r="150" fill="url(#salSun)"/><circle cx="${x+380}" cy="${y+130}" r="62" fill="#FFE36B" stroke="#FFB23F" stroke-width="6"/>
  <rect x="${x}" y="${y+330}" width="${w}" height="${hh-330}" fill="url(#salSea)"/>${[0,1,2,3].map(i=>`<path d="M${x-40+((t*30+i*140)%(w+80))} ${y+370+i*45} q20 -12 40 0" stroke="#FFF" stroke-width="5" fill="none" opacity=".8"/>`).join('')}
  <path d="M${x} ${y+hh} L${x} ${y+470} Q${x+150} ${y+430} ${x+300} ${y+480} L${x+w} ${y+460} L${x+w} ${y+hh}Z" fill="#F9E3A8" stroke="${K}" stroke-width="5"/>
  <g transform="translate(${x+110} ${y+470})"><path d="M0 0 L10 -170" stroke="#8A5530" stroke-width="16"/>${[0,1,2,3,4].map(i=>`<path d="M10 -170 q${-80+i*40} ${-40+Math.abs(i-2)*15} ${-120+i*60} ${20+Math.abs(i-2)*20}" stroke="#3E9A55" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}</g>
  ${[0,1].map(i=>{const mx=x+((t*60+i*260)%(w+100))-50,my=y+90+i*60+Math.sin(t*3+i)*10;return `<path d="M${mx-18} ${my} q9 -10 18 0 q9 -10 18 0" stroke="${K}" stroke-width="4" fill="none"/>`}).join('')}
  ${c>0?`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#E8F6FF" opacity="${.75*c}"/>`:''}</g>`;
  h+=`<path d="M${x+w/2} ${y} L${x+w/2} ${y+hh} M${x} ${y+hh/2} L${x+w} ${y+hh/2}" stroke="#FFF8EC" stroke-width="16"/><path d="M${x+w/2} ${y} L${x+w/2} ${y+hh} M${x} ${y+hh/2} L${x+w} ${y+hh/2}" stroke="${K}" stroke-width="4" opacity=".5"/>`;
  if(c>0)for(let i=0;i<9;i++)h+=`<path d="M${x-30+i*70} ${y-36} l14 ${40+(i%3)*24} l14 ${-40-(i%3)*24}Z" fill="#DFF4FF" stroke="${K}" stroke-width="4" opacity="${c}"/>`;
  /* perdeler */
  const sw=Math.sin(t*1.4)*8*(1+3*c);h+=`<path d="M${x-90} ${y-70} L${x+40} ${y-70} Q${x+20+sw} ${y+300} ${x+60+sw} ${y+hh+60} L${x-90} ${y+hh+60}Z" fill="#FF7A8A" stroke="${K}" stroke-width="7"/><path d="M${x+w+90} ${y-70} L${x+w-40} ${y-70} Q${x+w-20+sw} ${y+300} ${x+w-60+sw} ${y+hh+60} L${x+w+90} ${y+hh+60}Z" fill="#FF7A8A" stroke="${K}" stroke-width="7"/>
  <rect x="${x-120}" y="${y-90}" width="${w+240}" height="24" rx="12" fill="#B8783E" stroke="${K}" stroke-width="6"/>`}
 /* klima */
 {const [ax,ay]=SAL.AC;const tp=Math.round(SAL.temp(t));const col=tp<=10?'#7FD3FF':(tp>=28?'#FF6B5A':'#7BFF8F');
  h+=`<g stroke="${K}" stroke-linejoin="round"><rect x="${ax-260}" y="${ay-90}" width="520" height="180" rx="30" fill="url(#salAC)" stroke-width="9"/><rect x="${ax-240}" y="${ay+40}" width="480" height="30" rx="12" fill="#C3CDD8" stroke-width="5"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${ax-220} ${ay+48+i*5} L${ax+220} ${ay+48+i*5}" stroke-width="2" opacity=".4"/>`).join('')}
  <rect x="${ax+60}" y="${ay-62}" width="160" height="80" rx="14" fill="#1F2A30" stroke-width="6"/><text x="${ax+140}" y="${ay+2}" font-size="62" text-anchor="middle" fill="${col}" stroke="none">${tp}°</text>
  <circle cx="${ax-200}" cy="${ay-40}" r="10" fill="${col}" stroke-width="4"/></g>`;
  /* hava akışı */
  const k=tp<=20?1:(tp>=28?-1:0);if(k)for(let i=0;i<5;i++){const u=((t*1.4+i*.2)%1);const yy=ay+90+u*260;h+=`<path d="M${ax-200+i*100} ${yy} q20 30 0 60" stroke="${k>0?'#BFEFFF':'#FFB08A'}" stroke-width="8" fill="none" stroke-linecap="round" opacity="${.8*(1-u)}"/>`}}
 /* tablolar + saat */
 h+=salFrame(1460,600,190,150,miniPofi(1555,680,1.3),'#FFB23F')+salFrame(1700,640,150,120,miniPitir(1775,705,1.0),'#5AA8FF');
 h+=salFrame(880,700,120,160,`<path d="M890 850 L940 760 L990 850Z" fill="#7BE07B" stroke="${K}" stroke-width="4"/><circle cx="960" cy="740" r="16" fill="#FFE36B" stroke="${K}" stroke-width="4"/>`,'#B68CF2');
 {const cx=2000,cy=520,a=t*.6;h+=`<circle cx="${cx}" cy="${cy}" r="80" fill="#FFF8EC" stroke="${K}" stroke-width="9"/><circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="#FF9466" stroke-width="5"/><path d="M${cx} ${cy} L${cx+Math.cos(a)*48} ${cy+Math.sin(a)*48} M${cx} ${cy} L${cx} ${cy-34}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`}
 /* raf + kitaplar */
 h+=`<rect x="1950" y="820" width="380" height="24" rx="6" fill="#8A5530" stroke="${K}" stroke-width="7"/>`;for(let i=0;i<8;i++)h+=`<rect x="${1965+i*44}" y="${820-(70+(i*37)%40)}" width="38" height="${70+(i*37)%40}" rx="4" fill="${['#FF5A6E','#FFC83D','#5AA8FF','#7BE07B','#B68CF2'][i%5]}" stroke="${K}" stroke-width="5"/>`;
 /* zemin */
 h+=`<rect x="-1400" y="${GY}" width="5000" height="1400" fill="url(#salFloor)"/>`;for(let i=-12;i<30;i++)h+=`<path d="M${i*130} ${GY} L${i*190-500} ${GY+900}" stroke="#A86E3C" stroke-width="4" opacity=".5"/>`;
 /* halı */
 h+=`<ellipse cx="1050" cy="${GY+70}" rx="1000" ry="150" fill="#FF9EB0" stroke="${K}" stroke-width="8"/><ellipse cx="1050" cy="${GY+70}" rx="840" ry="112" fill="none" stroke="#FFF" stroke-width="10" stroke-dasharray="40 26"/><ellipse cx="1050" cy="${GY+70}" rx="600" ry="72" fill="#FFC6D0"/>`;
 if(c>0)h+=`<ellipse cx="1050" cy="${GY+60}" rx="${1300*c}" ry="${190*c}" fill="#FFFFFF" opacity="${.85*c}"/>`;
 return h}
function sideProps(t){const K=INK;const c=SAL.cold(t);let h='';
 /* kanepe (orta-arka) */
 {const x0=900,x1=1560;h+=`<g stroke="${K}" stroke-linejoin="round"><rect x="${x0}" y="${GY-330}" width="${x1-x0}" height="200" rx="50" fill="url(#salSofa)" stroke-width="9"/>
  <rect x="${x0-50}" y="${GY-250}" width="110" height="230" rx="40" fill="#3FB0AA" stroke-width="9"/><rect x="${x1-60}" y="${GY-250}" width="110" height="230" rx="40" fill="#3FB0AA" stroke-width="9"/>
  <rect x="${x0+40}" y="${GY-160}" width="${x1-x0-80}" height="110" rx="30" fill="#4CC0B8" stroke-width="8"/>
  <rect x="${x0+80}" y="${GY-300}" width="150" height="120" rx="30" fill="#FFC83D" stroke-width="7" transform="rotate(-8 ${x0+155} ${GY-240})"/><rect x="${x1-230}" y="${GY-300}" width="150" height="120" rx="30" fill="#FF7A8A" stroke-width="7" transform="rotate(8 ${x1-155} ${GY-240})"/>
  <path d="M${x0+20} ${GY-40} L${x0+10} ${GY} M${x1-20} ${GY-40} L${x1-10} ${GY}" stroke-width="14"/></g>`;
  if(c>0)h+=`<path d="M${x0-50} ${GY-330} Q${(x0+x1)/2} ${GY-380} ${x1+50} ${GY-330} L${x1+50} ${GY-300} L${x0-50} ${GY-300}Z" fill="#FFF" stroke="${K}" stroke-width="5" opacity="${c}"/>`}
 /* sol bitki, sağ lambader + bitki */
 h+=salPlant(200,GY,1.3,t,0)+salPlant(2250,GY,1.2,t,2);
 {const x=1800;h+=`<g stroke="${K}" stroke-linejoin="round"><ellipse cx="${x}" cy="${GY-6}" rx="70" ry="16" fill="#5A6070" stroke-width="6"/><path d="M${x} ${GY} L${x} ${GY-560}" stroke-width="12"/><path d="M${x-110} ${GY-540} L${x+110} ${GY-540} L${x+70} ${GY-700} L${x-70} ${GY-700}Z" fill="#FFE36B" stroke-width="8"/></g>`}
 /* sehpa (sol önde) */
 h+=`<g stroke="${K}" stroke-linejoin="round"><ellipse cx="-120" cy="${GY-120}" rx="170" ry="34" fill="#B8783E" stroke-width="8"/><path d="M-220 ${GY-110} L-230 ${GY} M-20 ${GY-110} L-10 ${GY}" stroke-width="12"/><path d="M-160 ${GY-130} L-150 ${GY-210} L-90 ${GY-210} L-80 ${GY-130}Z" fill="#FFF" stroke-width="6"/><path d="M-120 ${GY-210} L-100 ${GY-280}" stroke="#FF5A6E" stroke-width="8"/><circle cx="-120" cy="${GY-180}" r="14" fill="#FFC83D" stroke-width="4"/></g>`;
 return h}
function lights(t){/* yalnız duvarda pencere ışığı (karakterlere düşmez) */return `<path d="M850 520 L1000 520 L1300 1180 L1060 1180Z" fill="#FFF8D6" opacity="${.18*(1-SAL.cold(t))}"/>`}
function front(t){const K=INK;const c=SAL.cold(t);let h='';
 const sl=(x,y,r,col)=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="${K}" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="70" ry="30" fill="${col}" stroke-width="6"/><path d="M-30 -20 Q0 -46 30 -20" fill="#FFF" stroke-width="5"/></g>`;
 h+=sl(150,1770,-12,'#FF7A8A')+sl(300,1790,10,'#FF7A8A');
 h+=`<g stroke="${K}" stroke-linejoin="round"><path d="M1450 1790 L1530 1690 L1610 1790Z" fill="#F4D6A6" stroke-width="6"/><circle cx="1505" cy="1680" r="34" fill="#FF9EC4" stroke-width="6"/><circle cx="1555" cy="1690" r="30" fill="#7BE07B" stroke-width="6"/><circle cx="1530" cy="1650" r="30" fill="#FFF3D6" stroke-width="6"/></g>`;
 h+=`<g stroke="${K}" stroke-linejoin="round" transform="rotate(-8 800 1790)"><rect x="700" y="1760" width="200" height="50" rx="6" fill="#5AA8FF" stroke-width="6"/><rect x="720" y="1740" width="170" height="40" rx="6" fill="#FFC83D" stroke-width="6"/></g>`;
 h+=salPlant(2150,1900,1.0,t,1)+salPlant(-250,1900,1.1,t,3);
 if(c>0)for(let i=0;i<14;i++)h+=`<ellipse cx="${-300+i*200}" cy="${1800+(i%3)*30}" rx="${90*c}" ry="${24*c}" fill="#FFF" stroke="${K}" stroke-width="4" opacity="${c}"/>`;
 return h}
function miniPofi(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="38" fill="#3EC7B6" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-8" r="10" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="-11" cy="-5" r="4" fill="${INK}"/><circle cx="13" cy="-7" r="4" fill="${INK}"/><path d="M-10 14 Q0 22 10 14" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function miniPitir(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -34 L-20 -58 M12 -34 L20 -58" stroke="${INK}" stroke-width="4"/><circle cx="-20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="0" rx="40" ry="36" fill="#FF9EC4" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-6" r="15" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-5" r="7" fill="${INK}"/><path d="M-10 16 Q0 24 10 16" fill="none" stroke="${INK}" stroke-width="4"/></g>`}

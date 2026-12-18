function blobC(cx,cy,r,fill,K){return `<g stroke="${K}" stroke-width="6"><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8}" fill="${fill}"/></g><g><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6-3}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55-3}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8-3}" fill="${fill}"/></g>`}
function room(t){const K=INK;let h='';
 /* duvar kâğıdı */
 h+=`<rect x="-1400" y="-3200" width="5200" height="${GY+3200}" fill="url(#wallDay)"/>`;
 for(let x=-1380;x<3800;x+=120)for(let y=-3160;y<GY-560;y+=120){const o=(Math.round(y/120)%2)?60:0;h+=`<g transform="translate(${x+o} ${y})" opacity=".55"><circle r="9" fill="#FFC3A0"/><circle cx="0" cy="-14" r="6" fill="#FFB0B8"/><circle cx="13" cy="0" r="6" fill="#FFB0B8"/><circle cx="0" cy="14" r="6" fill="#FFB0B8"/><circle cx="-13" cy="0" r="6" fill="#FFB0B8"/></g>`}
 h+=`<rect x="-900" y="${GY-580}" width="4200" height="22" fill="#E59A6A" stroke="${K}" stroke-width="5"/>`;
 /* süs bayrakları */
 for(let s=0;s<3;s++){const x0=-300+s*900,x1=x0+900;h+=`<path d="M${x0} 300 Q${(x0+x1)/2} 420 ${x1} 300" fill="none" stroke="${K}" stroke-width="5"/>`;
  for(let i=1;i<9;i++){const u=i/9;const x=lerp(x0,x1,u),y=300+Math.sin(u*Math.PI)*120*.83;const c=['#FF6B6B','#FFD23F','#5BC0FF','#9BE15D','#C9A8FF'][(i+s)%5];const sw=Math.sin(t*2+i+s)*4;h+=`<path d="M${x-28} ${y-4} L${x+28} ${y-4} L${x+sw} ${y+56}Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}}
 /* fayans (tezgâh arkası) */
 h+=`<rect x="-900" y="${GY-560}" width="4200" height="560" fill="#E8F6F2"/>`;
 for(let y=GY-556,r=0;y<GY;y+=44,r++)for(let x=-900+(r%2)*45;x<3300;x+=90)h+=`<rect x="${x+3}" y="${y+3}" width="84" height="38" rx="7" fill="${(r+Math.floor(x/90))%5===0?'#BFE8DE':'#F7FFFC'}" stroke="#B8D8D0" stroke-width="3"/>`;
 /* pencere: gündüz */
 const W0=WIN[0],W1=WIN[1],wy0=470,wy1=960;
 h+=`<rect x="${W0}" y="${wy0}" width="${W1-W0}" height="${wy1-wy0}" fill="url(#daySky)"/>`;
 h+=`<circle cx="${W1-90}" cy="${wy0+90}" r="48" fill="#FFE14D" stroke="#FFB52E" stroke-width="6"/>`;
 for(let i=0;i<3;i++){const cx=W0+((i*170+t*18)%(W1-W0+200))-100;h+=`<g clip-path="url(#winClip)">${blobC(cx,wy0+80+i*70,34+i*6,'#FFFFFF','#9CC9E8')}</g>`}
 h+=`<path d="M${W0} ${wy1-120} Q${W0+120} ${wy1-210} ${W0+240} ${wy1-140} Q${W0+320} ${wy1-200} ${W1} ${wy1-150} L${W1} ${wy1} L${W0} ${wy1}Z" fill="#7CCF6B"/><path d="M${W0} ${wy1-70} Q${W0+200} ${wy1-130} ${W1} ${wy1-80} L${W1} ${wy1} L${W0} ${wy1}Z" fill="#5DB85A"/>`;
 for(const [tx,ts] of [[W0+80,1],[W0+300,.8]])h+=`<rect x="${tx-8}" y="${wy1-150*ts}" width="16" height="${80*ts}" fill="#8A5A3C"/><circle cx="${tx}" cy="${wy1-170*ts}" r="${50*ts}" fill="#4FAF4A" stroke="#2E7D32" stroke-width="5"/><circle cx="${tx-14}" cy="${wy1-182*ts}" r="${12*ts}" fill="#FF6B6B"/>`;
 {const bx=W0+((t*60)%(W1-W0+100))-50;h+=`<path d="M${bx} ${wy0+180} q12 -12 24 0 q12 -12 24 0" fill="none" stroke="#2A2F45" stroke-width="5"/>`}
 h+=`<rect x="${W0}" y="${wy0}" width="${W1-W0}" height="${wy1-wy0}" fill="none" stroke="#FFFFFF" stroke-width="22"/><rect x="${W0-11}" y="${wy0-11}" width="${W1-W0+22}" height="${wy1-wy0+22}" fill="none" stroke="${K}" stroke-width="6"/>`;
 h+=`<line x1="${(W0+W1)/2}" y1="${wy0}" x2="${(W0+W1)/2}" y2="${wy1}" stroke="#FFFFFF" stroke-width="14"/><line x1="${W0}" y1="${(wy0+wy1)/2}" x2="${W1}" y2="${(wy0+wy1)/2}" stroke="#FFFFFF" stroke-width="14"/>`;
 /* perdeler + kornişte saçak */
 h+=`<path d="M${W0-70} ${wy0-40} Q${W0-40} ${wy0+300} ${W0-90} ${wy1+40} L${W0+30} ${wy1+40} Q${W0+50} ${wy0+300} ${W0+40} ${wy0-40}Z" fill="#FF8A8A" stroke="${K}" stroke-width="6"/><path d="M${W1+70} ${wy0-40} Q${W1+40} ${wy0+300} ${W1+90} ${wy1+40} L${W1-30} ${wy1+40} Q${W1-50} ${wy0+300} ${W1-40} ${wy0-40}Z" fill="#FF8A8A" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<10;i++)h+=`<circle cx="${W0-60+i*(W1-W0+120)/9}" cy="${wy0+60}" r="7" fill="#FFF" opacity=".8"/>`;
 h+=`<path d="M${W0-100} ${wy0-50} ${Array.from({length:9},(_,i)=>{const x=W0-100+(i+1)*(W1-W0+200)/9;return `Q${x-(W1-W0+200)/18} ${wy0+20} ${x} ${wy0-50}`}).join(' ')}Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><rect x="${W0-110}" y="${wy0-66}" width="${W1-W0+220}" height="20" rx="10" fill="#8A5A3C" stroke="${K}" stroke-width="5"/>`;
 /* pervaz + saksılar */
 h+=`<rect x="${W0-40}" y="${wy1}" width="${W1-W0+80}" height="24" rx="8" fill="#FFFFFF" stroke="${K}" stroke-width="6"/>`;
 for(const [px,c] of [[W0+40,'#E07A3C'],[W0+180,'#5BC0FF'],[W1-60,'#C9A8FF']])h+=`<g stroke="${K}" stroke-width="5"><path d="M${px} ${wy1} q-30 -50 -10 -90 M${px+6} ${wy1} q20 -60 40 -70 M${px+3} ${wy1} q0 -70 4 -100" fill="none" stroke="#3E9A45" stroke-width="12"/><circle cx="${px+7}" cy="${wy1-102}" r="12" fill="#FF6B6B"/><path d="M${px-26} ${wy1-40} L${px+34} ${wy1-40} L${px+26} ${wy1} L${px-18} ${wy1}Z" fill="${c}"/></g>`;
 /* sol açık raf: tabak/fincan/kitap */
 h+=`<g stroke="${K}" stroke-width="6">`;for(const sy of [620,820]){h+=`<rect x="-160" y="${sy}" width="460" height="20" rx="6" fill="#C98C52"/><path d="M-120 ${sy+20} l20 30 M260 ${sy+20} l-20 30" stroke-width="8"/>`}
 for(let i=0;i<4;i++)h+=`<ellipse cx="${-110+i*36}" cy="${578}" rx="16" ry="42" fill="${['#FFFFFF','#BFE8DE','#FFD3A6','#FFFFFF'][i]}"/>`;
 for(let i=0;i<3;i++){const x=60+i*70;h+=`<path d="M${x-26} ${580} L${x+26} ${580} L${x+20} ${620} L${x-20} ${620}Z" fill="${['#FF6B6B','#5BC0FF','#FFD23F'][i]}"/><path d="M${x+24} 588 q18 4 6 22" fill="none" stroke-width="6"/>`}
 for(let i=0;i<5;i++)h+=`<rect x="${-130+i*34}" y="${820-110+i%2*10}" width="30" height="${110-i%2*10}" rx="4" fill="${['#E8574A','#5BC0FF','#9BE15D','#FFD23F','#C9A8FF'][i]}"/>`;
 h+=`<path d="M60 820 q0 -60 40 -70 q40 10 40 70Z" fill="#F2F2F6"/><path d="M84 770 q16 -30 36 0" fill="none"/><rect x="180" y="760" width="70" height="60" rx="10" fill="#E07A3C"/><path d="M190 760 q20 -60 60 -40" fill="none" stroke="#3E9A45" stroke-width="10"/></g>`;
 /* üst dolaplar (camlı, tabaklı) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="1190" y="${GY-1040}" width="780" height="40" rx="10" fill="#5FB8A8"/>`;
 for(let i=0;i<4;i++){const x=1200+i*190;h+=`<rect x="${x}" y="${GY-1000}" width="180" height="300" rx="12" fill="#7FD4C4"/><rect x="${x+22}" y="${GY-978}" width="136" height="200" rx="8" fill="#DFF7FF" stroke-width="5"/><line x1="${x+22}" y1="${GY-880}" x2="${x+158}" y2="${GY-880}" stroke-width="5"/>`;
  for(let j=0;j<3;j++)h+=`<ellipse cx="${x+50+j*40}" cy="${GY-910}" rx="15" ry="26" fill="${['#FFFFFF','#FFD3A6','#FF9EC4'][(i+j)%3]}" stroke-width="4"/>`;
  for(let j=0;j<2;j++)h+=`<rect x="${x+44+j*56}" y="${GY-860}" width="36" height="62" rx="6" fill="${['#FFD23F','#9BE15D','#5BC0FF','#E8574A'][(i+j)%4]}" stroke-width="4"/>`;
  h+=`<circle cx="${x+(i%2?28:152)}" cy="${GY-740}" r="10" fill="#FFD23F" stroke-width="5"/>`}h+='</g>';
 /* askı rayı: kepçe, spatula, tavalar */
 h+=`<rect x="1220" y="${GY-680}" width="720" height="14" rx="7" fill="#9AA3B5" stroke="${K}" stroke-width="5"/>`;
 const hang=[['pan',1270],['ladle',1380],['spat',1460],['pan2',1560],['whisk',1660],['ladle',1740],['pan',1850]];
 for(const [k,x] of hang){const sw=Math.sin(t*1.5+x)*3;let g=`<line x1="0" y1="0" x2="0" y2="24" stroke="${K}" stroke-width="5"/>`;
  if(k==='pan'||k==='pan2'){const r=k==='pan'?46:38;g+=`<rect x="-7" y="20" width="14" height="60" rx="6" fill="#5A3A2E" stroke="${K}" stroke-width="5"/><circle cx="0" cy="${80+r}" r="${r}" fill="${k==='pan'?'#E8574A':'#5BC0FF'}" stroke="${K}" stroke-width="7"/><circle cx="0" cy="${80+r}" r="${r-14}" fill="${k==='pan'?'#C93C32':'#3A9AD6'}"/>`}
  if(k==='ladle')g+=`<rect x="-5" y="20" width="10" height="90" rx="5" fill="#C9D0DC" stroke="${K}" stroke-width="4"/><path d="M-26 108 Q0 150 26 108Z" fill="#C9D0DC" stroke="${K}" stroke-width="5"/>`;
  if(k==='spat')g+=`<rect x="-5" y="20" width="10" height="80" rx="5" fill="#FFD23F" stroke="${K}" stroke-width="4"/><rect x="-20" y="98" width="40" height="50" rx="8" fill="#FFD23F" stroke="${K}" stroke-width="5"/>`;
  if(k==='whisk')g+=`<rect x="-6" y="20" width="12" height="50" rx="5" fill="#9BE15D" stroke="${K}" stroke-width="4"/><path d="M0 70 q-30 40 0 80 q30 -40 0 -80 M0 70 q-12 40 0 80 q12 -40 0 -80" fill="none" stroke="#9AA3B5" stroke-width="4"/>`;
  h+=`<g transform="translate(${x} ${GY-676}) rotate(${sw})">${g}</g>`}
 /* davlumbaz */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><path d="M${OVEN[0]-10} ${GY-600} L${OVEN[1]+10} ${GY-600} L${OVEN[1]-50} ${GY-760} L${OVEN[0]+50} ${GY-760}Z" fill="#D8DEE8"/><rect x="${OVEN[0]+80}" y="${GY-1060}" width="${OVEN[1]-OVEN[0]-160}" height="300" fill="#C9D0DC"/><rect x="${OVEN[0]-10}" y="${GY-616}" width="${OVEN[1]-OVEN[0]+20}" height="20" rx="6" fill="#9AA3B5"/></g>`;
 /* tablolar + saat */
 h+=`<g stroke="${K}" stroke-width="7"><rect x="-120" y="250" width="170" height="210" rx="8" fill="#C28B3C"/><rect x="-100" y="270" width="130" height="170" fill="#FFF1DC"/><circle cx="-35" cy="355" r="46" fill="#3EC7B6"/><circle cx="-50" cy="348" r="7" fill="${K}"/><circle cx="-20" cy="348" r="7" fill="${K}"/><path d="M-50 374 Q-35 386 -20 374" fill="none" stroke-width="5"/>`;
 h+=`<rect x="140" y="300" width="160" height="190" rx="8" fill="#C28B3C"/><rect x="160" y="320" width="120" height="150" fill="#FFF1DC"/><circle cx="220" cy="400" r="40" fill="#FF9EC4"/><circle cx="220" cy="394" r="14" fill="#FFF"/><circle cx="220" cy="396" r="7" fill="${K}"/><path d="M206 360 l-8 -22 M234 360 l8 -22" fill="none" stroke-width="5"/></g>`;
 {const a=t*.6;h+=`<g transform="translate(1100 520)"><circle r="74" fill="#FFF7E0" stroke="${K}" stroke-width="9"/><circle r="74" fill="none" stroke="#FF8A8A" stroke-width="10" transform="scale(.86)"/>${[0,1,2,3].map(i=>`<circle cx="${Math.sin(i*Math.PI/2)*52}" cy="${-Math.cos(i*Math.PI/2)*52}" r="6" fill="${K}"/>`).join('')}<line x1="0" y1="0" x2="${Math.sin(a)*48}" y2="${-Math.cos(a)*48}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(a/12)*30}" y2="${-Math.cos(a/12)*30}" stroke="${K}" stroke-width="8" stroke-linecap="round"/><circle r="8" fill="#E8574A"/></g>`}
 /* arka tezgâh (alt dolaplar) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="-200" y="${GY-330}" width="2280" height="34" rx="8" fill="#F4E3C8"/><rect x="-190" y="${GY-296}" width="2260" height="260" fill="#E8B878"/>`;
 for(let x=-170;x<2040;x+=200)h+=`<rect x="${x}" y="${GY-276}" width="180" height="220" rx="10" fill="#F6D29A" stroke-width="5"/><rect x="${x+70}" y="${GY-250}" width="40" height="10" rx="5" fill="#FFD23F" stroke-width="4"/>`;
 h+=`<rect x="-190" y="${GY-36}" width="2260" height="36" fill="#B07A44"/></g>`;
 /* tezgâh üstü eşyalar */
 h+=`<g stroke="${K}" stroke-width="6" stroke-linejoin="round">`;
 h+=`<rect x="-120" y="${GY-420}" width="110" height="90" rx="22" fill="#FF8A8A"/><rect x="-100" y="${GY-436}" width="30" height="20" rx="4" fill="#3A3F4E"/><rect x="-60" y="${GY-436}" width="30" height="20" rx="4" fill="#3A3F4E"/><rect x="-20" y="${GY-400}" width="20" height="10" rx="4" fill="#9AA3B5"/>`;
 h+=`<path d="M900 ${GY-330} Q960 ${GY-300} 1020 ${GY-330}Z" fill="#FFF"/><circle cx="930" cy="${GY-346}" r="18" fill="#FF6B6B"/><circle cx="960" cy="${GY-352}" r="18" fill="#FFD23F"/><circle cx="990" cy="${GY-346}" r="18" fill="#9BE15D"/><path d="M960 ${GY-370} q4 -14 14 -16" fill="none"/>`;
 for(let i=0;i<3;i++)h+=`<rect x="${1100+i*56}" y="${GY-330-70-i*14}" width="44" height="${70+i*14}" rx="10" fill="#DDEFFF"/><rect x="${1104+i*56}" y="${GY-330-40-i*8}" width="36" height="${36+i*8}" rx="6" fill="${['#FFD23F','#E8A060','#C9813A'][i]}"/><rect x="${1096+i*56}" y="${GY-330-82-i*14}" width="52" height="16" rx="5" fill="#E8574A"/>`;
 h+=`<rect x="1555" y="${GY-470}" width="90" height="140" rx="20" fill="#C9A8FF"/><rect x="1575" y="${GY-450}" width="50" height="40" rx="10" fill="#DFF7FF"/><circle cx="1600" cy="${GY-370}" r="12" fill="#FFD23F"/>`;
 h+=``;
 h+=`<path d="M1720 ${GY-330} l-14 -70 l60 0 l-14 70Z" fill="#E07A3C"/><path d="M1736 ${GY-400} q-30 -60 0 -100 M1746 ${GY-400} q30 -70 50 -60 M1740 ${GY-400} q0 -80 10 -110" fill="none" stroke="#3E9A45" stroke-width="12"/>`;
 h+=`<rect x="1860" y="${GY-460}" width="70" height="130" rx="12" fill="#5BC0FF"/><rect x="1870" y="${GY-480}" width="50" height="24" rx="6" fill="#3A3F4E"/><rect x="1950" y="${GY-400}" width="60" height="70" rx="10" fill="#FFF"/><path d="M2010 ${GY-385} q22 10 0 34" fill="none"/>`;
 h+='</g>';
 /* buzdolabı */
 h+=`<g stroke="${K}" stroke-width="9" stroke-linejoin="round"><rect x="${FRIDGE[0]}" y="${GY-900}" width="${FRIDGE[1]-FRIDGE[0]}" height="880" rx="30" fill="#FFFFFF"/><line x1="${FRIDGE[0]}" y1="${GY-600}" x2="${FRIDGE[1]}" y2="${GY-600}"/><rect x="${FRIDGE[0]+24}" y="${GY-840}" width="16" height="160" rx="8" fill="#9AA3B5"/><rect x="${FRIDGE[0]+24}" y="${GY-560}" width="16" height="220" rx="8" fill="#9AA3B5"/>`;
 h+=`<rect x="${FRIDGE[0]+100}" y="${GY-840}" width="110" height="90" rx="6" fill="#FFF7E0" stroke-width="5" transform="rotate(-6 ${FRIDGE[0]+155} ${GY-795})"/><circle cx="${FRIDGE[0]+140}" cy="${GY-800}" r="22" fill="#3EC7B6" stroke-width="4"/><circle cx="${FRIDGE[0]+180}" cy="${GY-790}" r="18" fill="#FF9EC4" stroke-width="4"/><circle cx="${FRIDGE[0]+155}" cy="${GY-844}" r="10" fill="#E8574A" stroke-width="4"/>`;
 h+=`<circle cx="${FRIDGE[0]+220}" cy="${GY-520}" r="22" fill="#FFD23F" stroke-width="5"/><rect x="${FRIDGE[0]+100}" y="${GY-480}" width="80" height="60" rx="6" fill="#9BE15D" stroke-width="5"/><path d="M${FRIDGE[0]+200} ${GY-430} l20 -30 l20 30Z" fill="#5BC0FF" stroke-width="5"/></g>`;
 /* sarkıt lamba */
 h+=`<line x1="${PEND}" y1="-600" x2="${PEND}" y2="230" stroke="#5A3A2E" stroke-width="10"/><path d="M${PEND-120} 330 Q${PEND} 200 ${PEND+120} 330Z" fill="#FFD23F" stroke="${K}" stroke-width="8"/><ellipse cx="${PEND}" cy="332" rx="44" ry="14" fill="#FFF7D0" stroke="${K}" stroke-width="5"/>`;
 /* zemin: sıcak dama karo, perspektif */
 h+=`<rect x="-1400" y="${GY}" width="5200" height="1400" fill="#E9C9A0"/>`;
 const rows=[0,22,50,86,132,190,262,350];for(let r=0;r<rows.length-1;r++){const y0=GY+rows[r],y1=GY+rows[r+1];const sc=1+rows[r]/220,sc1=1+rows[r+1]/220;
  for(let i=-14;i<22;i++){const X=TCX+i*130;const a0=TCX+(X-TCX)*sc,a1=TCX+(X+130-TCX)*sc,b0=TCX+(X-TCX)*sc1,b1=TCX+(X+130-TCX)*sc1;
   h+=`<path d="M${a0} ${y0} L${a1} ${y0} L${b1} ${y1} L${b0} ${y1}Z" fill="${(i+r)%2?'#FFF4E2':'#F0A878'}"/>`}}
 h+=`<ellipse cx="${TCX}" cy="${GY+70}" rx="560" ry="56" fill="#FFB08A" stroke="${K}" stroke-width="6" opacity=".95"/><ellipse cx="${TCX}" cy="${GY+70}" rx="500" ry="42" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 14"/>`;
 return h}
function ovenSVG(t){const K=INK;const x0=OVEN[0],x1=OVEN[1],top=GY-OVH;
 const on=t>=DOOR2[0]&&t<BURST;const sh=inR(t,SHK,BURST)?Math.sin(t*60)*ramp(t,SHK,BURST)*6:0;
 let dOpen=0;if(inR(t,DOOR1[0],DOOR2[1]))dOpen=Math.min(easeOut(ramp(t,DOOR1[0],DOOR1[1])),1-easeIO(ramp(t,DOOR2[0],DOOR2[1])));if(t>=BURST)dOpen=1;
 let h=`<g transform="translate(${sh} 0)" stroke="${K}" stroke-width="9" stroke-linejoin="round">`;
 h+=`<path d="M${x0} ${top} L${x0+30} ${top-40} L${x1+30} ${top-40} L${x1} ${top}Z" fill="#D8DEE8"/>`;
 for(const bx of [x0+70,x0+190])h+=`<ellipse cx="${bx+15}" cy="${top-20}" rx="44" ry="11" fill="#3A3F4E" stroke-width="5"/>`;
 h+=`<path d="M${x1} ${top} L${x1+30} ${top-40} L${x1+30} ${GY-40} L${x1} ${GY}Z" fill="#9AA3B5"/>`;
 h+=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="${OVH}" rx="14" fill="#C9D0DC"/><rect x="${x0}" y="${top}" width="${x1-x0}" height="66" rx="12" fill="#5A6070"/>`;
 for(let i=0;i<3;i++)h+=`<circle cx="${x0+40+i*50}" cy="${top+33}" r="16" fill="#E9EEF6" stroke-width="5"/><line x1="${x0+40+i*50}" y1="${top+33}" x2="${x0+40+i*50+Math.sin(i+(on?t*0:0))*10}" y2="${top+20}" stroke-width="5"/>`;
 const disp=on?`8:0${Math.max(0,Math.floor(9-(t-DOOR2[0])*2.6))%10}`:(t>=BURST?'!!!':'0:00');
 h+=`<rect x="${x1-100}" y="${top+14}" width="84" height="38" rx="6" fill="#10141E" stroke-width="5"/><text x="${x1-58}" y="${top+44}" font-size="28" text-anchor="middle" fill="${on||t>=BURST?'#FF5A3C':'#3A7A6A'}" stroke="none">${disp}</text>`;
 const dy=top+90,dh=OVH-110;
 if(dOpen<.99){const k=1-dOpen;h+=`<g transform="translate(0 ${GY-20}) scale(1 ${k}) translate(0 ${-(GY-20)})"><rect x="${x0+18}" y="${dy}" width="${x1-x0-36}" height="${dh}" rx="12" fill="#E9EEF6"/><rect x="${x0+44}" y="${dy+40}" width="${x1-x0-88}" height="${dh-80}" rx="10" fill="${on?'#FF8A3C':'#2A2F45'}"/>`;
  if(on)h+=`<rect x="${x0+44}" y="${dy+40}" width="${x1-x0-88}" height="${dh-80}" rx="10" fill="#FFE14D" opacity="${.25+.2*Math.sin(t*12)}" stroke="none"/>`;
  if(inR(t,SHK,BURST)){const g=ramp(t,SHK,BURST);h+=`<path d="M${x0+60} ${dy+dh-40} Q${x0+130} ${dy+dh-40-g*120} ${x1-60} ${dy+dh-40}Z" fill="#FFD84A" stroke-width="6"/>`}
  h+=`<rect x="${x0+60}" y="${dy+14}" width="${x1-x0-120}" height="16" rx="8" fill="#9AA3B5" stroke-width="6"/></g>`}
 else h+=`<rect x="${x0+18}" y="${dy}" width="${x1-x0-36}" height="${dh}" rx="12" fill="#1A1E2A"/><path d="M${x0+18} ${GY-20} L${x1-18} ${GY-20} L${x1+60} ${GY+30} L${x0-60} ${GY+30}Z" fill="#E9EEF6"/>`;
 if(on)h+=`<circle cx="${x1-58}" cy="${top+33}" r="0"/>`;
 h+='</g>';
 if(inR(t,SHK,BURST))for(let i=0;i<4;i++){const ph=((t*1.6+i*.25)%1);h+=`<circle cx="${x0+60+i*50+Math.sin(t*5+i)*10}" cy="${top-60-ph*160}" r="${16+ph*26}" fill="#C9CED8" opacity="${.55*(1-ph)}"/>`}
 return h}

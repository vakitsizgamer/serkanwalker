/* ===== Çizgi Atölye KULÜBESİ seti (motor2d) =====
   Sahne, bu dosyadan ÖNCE isterse KUL_CFG={...} tanımlar (fotokopi zamanları vb.). */
const KUL=Object.assign({SOCK:1700,COP:[1740,2020],XCP:1880,COPH:330,OFF:1e9,UNPLUG:1e9,BONK:-1e9,flash0:false},typeof KUL_CFG!=='undefined'?KUL_CFG:{});
function blobC(cx,cy,r,fill,K){return `<g stroke="${K}" stroke-width="6"><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8}" fill="${fill}"/></g><g><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6-3}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55-3}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8-3}" fill="${fill}"/></g>`}
function gradBox(x,y,w,h,c1,c2,K,r=10){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c1}" stroke="${K}" stroke-width="7"/><rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h*.35}" rx="${r*.6}" fill="${c2}" opacity=".45"/>`}
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-10" width="16" height="30" fill="#7A4A2A"/><path d="M0 -150 L45 -60 L22 -60 L55 0 L-55 0 L-22 -60 L-45 -60Z" fill="${c}" stroke="#2E5A34" stroke-width="5" stroke-linejoin="round"/></g>`}
function windowScene(t,x,y,w,h,id){/* gökyüzü, tepeler, çamlar, bulutlar */let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#daySky)"/>`;
 s+=`<circle cx="${x+w*.75}" cy="${y+h*.25}" r="${w*.12}" fill="#FFE97A"/><circle cx="${x+w*.75}" cy="${y+h*.25}" r="${w*.17}" fill="#FFF3B0" opacity=".4"/>`;
 for(let i=0;i<3;i++){const cx=x+((i*w*.45+t*18+id*90)%(w+200))-100;s+=blobC(cx,y+h*(.18+i*.12),w*.07,'#FFFFFF','#DCEBFA')}
 s+=`<path d="M${x} ${y+h*.72} Q${x+w*.3} ${y+h*.52} ${x+w*.6} ${y+h*.68} T${x+w} ${y+h*.62} V${y+h} H${x}Z" fill="#8ED67A"/><path d="M${x} ${y+h*.84} Q${x+w*.5} ${y+h*.72} ${x+w} ${y+h*.82} V${y+h} H${x}Z" fill="#5FB85A"/>`;
 for(let i=0;i<5;i++)s+=pine(x+w*(.1+i*.2)+RND2(i+id)*20,y+h*(.86+RND2(i*3)*.06),.5+RND2(i+7)*.35,['#3E9A55','#4FAF5E','#2F8A4A'][i%3]);
 for(let i=0;i<2;i++){const bx=x+((t*60+i*170+id*40)%(w+80))-40,by=y+h*.3+i*30+Math.sin(t*3+i)*6;s+=`<path d="M${bx-10} ${by} q5 -7 10 0 q5 -7 10 0" fill="none" stroke="#3A3A48" stroke-width="3"/>`}
 return s}
function logWall(K){let h='';/* yatay kütükler */
 for(let i=0;i<34;i++){const y=1500-(i+1)*62;const c=i%2?'#C98A4E':'#D49A5C';
  h+=`<rect x="-900" y="${y}" width="4200" height="62" fill="${c}"/><rect x="-900" y="${y+4}" width="4200" height="14" fill="#E8B57A" opacity=".55"/><rect x="-900" y="${y+52}" width="4200" height="10" fill="#8A5530" opacity=".6"/>`;
  for(let j=0;j<6;j++){const gx=-800+((i*317+j*733)%4000);h+=`<ellipse cx="${gx}" cy="${y+31}" rx="${18+(j%3)*8}" ry="6" fill="none" stroke="#9A6236" stroke-width="3" opacity=".5"/>`}}
 /* köşe kütük uçları */
 for(const cx of [-120,2560])for(let i=0;i<30;i++){const y=1500-(i+.5)*62;h+=`<circle cx="${cx}" cy="${y}" r="30" fill="#E0AE73" stroke="#8A5530" stroke-width="5"/><circle cx="${cx}" cy="${y}" r="16" fill="none" stroke="#B57A44" stroke-width="3"/><circle cx="${cx}" cy="${y}" r="5" fill="#B57A44"/>`}
 return h}
function sign(t,K){/* ÇİZGİ ATÖLYE tabelası */const x=600,y=320,w=680,hh=170;let h=`<g>`;
 h+=`<path d="M${x+60} ${y} L${x+40} ${y-130} M${x+w-60} ${y} L${x+w-40} ${y-130}" stroke="#6B4430" stroke-width="8"/>`;
 h+=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="26" fill="#8A5530" stroke="${K}" stroke-width="10"/><rect x="${x+16}" y="${y+16}" width="${w-32}" height="${hh-32}" rx="18" fill="#B57A44" stroke="#6B4430" stroke-width="5"/>`;
 for(let i=0;i<3;i++)h+=`<path d="M${x+30} ${y+50+i*38} Q${x+w/2} ${y+40+i*38} ${x+w-30} ${y+54+i*38}" fill="none" stroke="#9A6236" stroke-width="3" opacity=".6"/>`;
 const L1='ÇIZGI',L2='ATÖLYE',cols=['#FF5A7A','#FFB23F','#FFE14D','#5FE3CF','#5AA8FF','#B68CF2'];let s='';
 [...L1].forEach((ch,i)=>{const yy=y+112+Math.sin(t*2+i)*3;s+=`<text x="${x+90+i*56}" y="${yy}" font-size="76" text-anchor="middle" fill="${cols[i%6]}" stroke="${K}" stroke-width="9" paint-order="stroke">${ch}</text>`;if(ch==='I')s+=`<circle cx="${x+90+i*56}" cy="${yy-70}" r="9" fill="${cols[i%6]}" stroke="${K}" stroke-width="4"/>`});
 [...L2].forEach((ch,i)=>{s+=`<text x="${x+390+i*52}" y="${y+112+Math.sin(t*2+i+5)*3}" font-size="76" text-anchor="middle" fill="${cols[(i+3)%6]}" stroke="${K}" stroke-width="9" paint-order="stroke">${ch}</text>`});
 h+=s;/* kalem süsü + yıldızlar */
 h+=`<g transform="translate(${x-30} ${y+70}) rotate(-30)"><rect x="-14" y="-70" width="28" height="120" fill="#FFD23F" stroke="${K}" stroke-width="6"/><path d="M-14 50 L0 82 L14 50Z" fill="#F4D6A6" stroke="${K}" stroke-width="6"/><path d="M-5 70 L0 82 L5 70Z" fill="${K}"/><rect x="-14" y="-90" width="28" height="22" rx="6" fill="#FF8FAB" stroke="${K}" stroke-width="6"/></g>`;
 for(let i=0;i<4;i++){const sx=x+[40,w-40,w+40,-60][i],sy=y+[-30,-20,140,150][i],sc=.8+.25*Math.sin(t*4+i*2);h+=`<path transform="translate(${sx} ${sy}) scale(${sc})" d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6Z" fill="#FFE97A" stroke="${K}" stroke-width="4"/>`}
 h+=`<text x="${x+w/2}" y="${y+hh+52}" font-size="38" text-anchor="middle" fill="#FFF6E0" stroke="${K}" stroke-width="7" paint-order="stroke">KULÜBESI</text><circle cx="${x+w/2+90}" cy="${y+hh+12}" r="5" fill="#FFF6E0" stroke="${K}" stroke-width="2.5"/>`;
 return h+'</g>'}
function frame(x,y,w,h,inner,col,K){return `<g><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="10" fill="${col}" stroke="${K}" stroke-width="7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFF8EC" stroke="${K}" stroke-width="5"/>${inner}</g>`}
function miniPofi(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="38" fill="#3EC7B6" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-8" r="10" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="-11" cy="-5" r="4" fill="${INK}"/><circle cx="13" cy="-7" r="4" fill="${INK}"/><path d="M-10 14 Q0 22 10 14" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function miniPitir(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -34 L-20 -58 M12 -34 L20 -58" stroke="${INK}" stroke-width="4"/><circle cx="-20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="0" rx="40" ry="36" fill="#FF9EC4" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-6" r="15" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-5" r="7" fill="${INK}"/><path d="M-10 16 Q0 24 10 16" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function jar(x,y,c,K){return `<g><rect x="${x-26}" y="${y-60}" width="52" height="60" rx="10" fill="${c}" stroke="${K}" stroke-width="6"/><rect x="${x-30}" y="${y-74}" width="60" height="18" rx="6" fill="#FFF" stroke="${K}" stroke-width="6"/><rect x="${x-18}" y="${y-50}" width="10" height="34" rx="5" fill="#FFF" opacity=".5"/></g>`}
function shelf(x0,x1,y,K){return `<rect x="${x0}" y="${y}" width="${x1-x0}" height="22" rx="6" fill="#8A5530" stroke="${K}" stroke-width="7"/><path d="M${x0+30} ${y+22} l0 34 l34 -34Z M${x1-30} ${y+22} l0 34 l-34 -34Z" fill="#6B4430" stroke="${K}" stroke-width="5"/>`}
function room(t){const K=INK;let h='';
 h+=logWall(K);
 /* tavan kirişleri */
 h+=`<rect x="-900" y="-760" width="4200" height="90" fill="#6B4430" stroke="${K}" stroke-width="8"/>`;
 for(let i=0;i<7;i++){const bx=-500+i*480;h+=`<path d="M${bx} -680 L${bx+60} -680 L${bx+140} -60 L${bx+80} -60Z" fill="#7A4E32" stroke="${K}" stroke-width="7" opacity=".9"/>`}
 /* yuvarlak pencere (sol) */
 {const cx=230,cy=860,r=170;h+=`<defs><clipPath id="rwC"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${r+30}" fill="#8A5530" stroke="${K}" stroke-width="10"/><g clip-path="url(#rwC)">${windowScene(t,cx-r,cy-r,2*r,2*r,1)}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="8"/><path d="M${cx-r} ${cy} H${cx+r} M${cx} ${cy-r} V${cy+r}" stroke="#8A5530" stroke-width="16"/><path d="M${cx-r} ${cy} H${cx+r} M${cx} ${cy-r} V${cy+r}" stroke="${K}" stroke-width="4" opacity=".4"/>`;
  h+=`<path d="M${cx-110} ${cy-110} L${cx-60} ${cy-140} L${cx+20} ${cy-60} L${cx-30} ${cy-30}Z" fill="#FFF" opacity=".28"/>`;
  /* saksı pencere önünde */h+=`<rect x="${cx-210}" y="${cy+r+24}" width="420" height="24" rx="8" fill="#8A5530" stroke="${K}" stroke-width="7"/>`;
  [[-130,'#FF8FAB'],[0,'#FFB23F'],[130,'#5AA8FF']].forEach(([dx,c],i)=>{const sw=Math.sin(t*1.6+i)*5;h+=`<g transform="translate(${cx+dx} ${cy+r+24})"><path d="M0 -40 Q${-20+sw} -90 ${-10+sw} -110 M0 -40 Q${18+sw} -80 ${26+sw} -104" stroke="#3E9A55" stroke-width="7" fill="none"/><circle cx="${-10+sw}" cy="-112" r="16" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="${26+sw}" cy="-106" r="13" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-30 -44 L30 -44 L22 0 L-22 0Z" fill="#E8574A" stroke="${K}" stroke-width="6"/></g>`})}
 /* çerçeveli resimler */
 h+=frame(430,690,200,150,miniPofi(530,775,1.4),'#FFB23F',K);
 h+=frame(450,920,160,120,miniPitir(530,990,1.1),'#5AA8FF',K);
 /* çizim tahtası (orta) */
 h+=`<rect x="770" y="700" width="340" height="300" rx="16" fill="#3E7A5A" stroke="#8A5530" stroke-width="18"/><rect x="770" y="700" width="340" height="300" rx="16" fill="none" stroke="${K}" stroke-width="6"/>`;
 h+=`<g stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"><circle cx="860" cy="820" r="48"/><circle cx="845" cy="810" r="9"/><circle cx="875" cy="806" r="10"/><path d="M845 840 Q860 852 876 840"/><text x="940" y="835" font-size="60" fill="#FFF" stroke="none">=</text><circle cx="1030" cy="820" r="48"/><circle cx="1015" cy="810" r="9"/><circle cx="1045" cy="806" r="10"/><path d="M1015 840 Q1030 852 1046 840"/><text x="940" y="960" font-size="70" fill="#FFE97A" stroke="none" text-anchor="middle">?</text></g>`;
 h+=`<rect x="800" y="1000" width="280" height="18" rx="6" fill="#8A5530" stroke="${K}" stroke-width="5"/><rect x="830" y="988" width="40" height="14" rx="4" fill="#FFF" stroke="${K}" stroke-width="3"/><rect x="900" y="988" width="40" height="14" rx="4" fill="#FF8FAB" stroke="${K}" stroke-width="3"/>`;
 /* raflar + boya kavanozları */
 h+=shelf(1150,1440,800,K)+shelf(1150,1440,1010,K);
 ['#FF5A7A','#FFB23F','#5FE3CF','#5AA8FF'].forEach((c,i)=>h+=jar(1190+i*72,800,c,K));
 h+=`<rect x="1180" y="940" width="70" height="70" rx="10" fill="#B68CF2" stroke="${K}" stroke-width="6"/>`;[0,1,2,3,4].forEach(i=>h+=`<rect x="${1190+i*12}" y="${890+(i%2)*8}" width="8" height="60" fill="${['#FF5A7A','#FFE14D','#5AA8FF','#5FE3CF','#FFB23F'][i]}" stroke="${K}" stroke-width="3"/>`);
 [['#E8574A',60],['#3E9A55',50],['#5AA8FF',66],['#FFB23F',54]].forEach(([c,hh],i)=>h+=`<rect x="${1290+i*34}" y="${1010-hh}" width="30" height="${hh}" rx="4" fill="${c}" stroke="${K}" stroke-width="5"/>`);
 /* kedi rafı + kalem saat */
 h+=shelf(1290,1560,800-0,K).replace('1290','1290');
 {const cx=1500,cy=600;h+=`<g transform="translate(${cx} ${cy})"><circle r="82" fill="#FFF8EC" stroke="${K}" stroke-width="9"/><circle r="70" fill="none" stroke="#FFD23F" stroke-width="10"/>`;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;h+=`<circle cx="${Math.cos(a)*56}" cy="${Math.sin(a)*56}" r="4" fill="${K}"/>`}
  const a1=t*.5,a2=t*6;h+=`<path d="M0 0 L${Math.sin(a1)*34} ${-Math.cos(a1)*34}" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${Math.sin(a2)*50} ${-Math.cos(a2)*50}" stroke="#FF5A7A" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="${K}"/></g>`}
 /* Bıdık atölye panosu */
 h+=`<rect x="1700" y="640" width="320" height="380" rx="14" fill="#E9D3A8" stroke="#8A5530" stroke-width="14"/>`;for(let i=0;i<8;i++)for(let j=0;j<9;j++)h+=`<circle cx="${1730+i*38}" cy="${670+j*40}" r="4" fill="#B08A5A"/>`;
 h+=`<g stroke="${K}" stroke-width="6"><path d="M1760 700 l0 120" stroke="#8C96A8" stroke-width="16" stroke-linecap="round"/><circle cx="1760" cy="700" r="20" fill="none" stroke="#8C96A8" stroke-width="12"/><rect x="1820" y="690" width="70" height="26" rx="8" fill="#E8574A"/><rect x="1846" y="716" width="18" height="90" fill="#8C96A8"/></g>`;
 {const gr=(x,y,r,a,c)=>{let p='';for(let i=0;i<8;i++){const q=a+i/8*Math.PI*2;p+=`${i?'L':'M'}${x+Math.cos(q)*r*1.25} ${y+Math.sin(q)*r*1.25} L${x+Math.cos(q+.2)*r} ${y+Math.sin(q+.2)*r} L${x+Math.cos(q+.58)*r} ${y+Math.sin(q+.58)*r} `}return `<path d="${p}Z" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="#E9D3A8" stroke="${K}" stroke-width="4"/>`};
  const on=t<KUL.OFF?1:0;h+=gr(1950,760,42,t*on*1.5,'#FFB23F')+gr(1890,850,30,-t*on*2,'#5AA8FF')+gr(1960,900,26,t*on*2.4,'#B68CF2')}
 h+=`<path d="M1760 900 q30 -60 70 -20 t70 30" fill="none" stroke="#5AA8FF" stroke-width="6"/><rect x="1740" y="940" width="90" height="56" rx="8" fill="#FFF" stroke="${K}" stroke-width="5"/><path d="M1752 960 h60 M1752 976 h40" stroke="#5AA8FF" stroke-width="5"/>`;
 /* uyarı lambası */
 {const on=t<KUL.OFF;const bl=on&&Math.sin(t*9)>0;h+=`<rect x="1830" y="560" width="60" height="24" rx="6" fill="#5A6070" stroke="${K}" stroke-width="6"/><path d="M1835 560 Q1860 500 1885 560Z" fill="${bl?'#FF4B5C':'#8A3A44'}" stroke="${K}" stroke-width="6"/>`}
 /* sağ pencere */
 {const x=2090,y=640,w=300,hh=380;h+=`<rect x="${x-24}" y="${y-24}" width="${w+48}" height="${hh+48}" rx="14" fill="#8A5530" stroke="${K}" stroke-width="9"/>`+`<g><clipPath id="swC"><rect x="${x}" y="${y}" width="${w}" height="${hh}"/></clipPath></g><g clip-path="url(#swC)">${windowScene(t,x,y,w,hh,2)}</g><path d="M${x+w/2} ${y} V${y+hh} M${x} ${y+hh/2} H${x+w}" stroke="#8A5530" stroke-width="16"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="none" stroke="${K}" stroke-width="6"/><path d="M${x+20} ${y+30} L${x+80} ${y+20} L${x+30} ${y+150}Z" fill="#FFF" opacity=".3"/>`;
  h+=`<path d="M${x-60} ${y-50} Q${x-20} ${y+200} ${x-50} ${y+hh+40} L${x+30} ${y+hh+40} Q${x+40} ${y+150} ${x+50} ${y-50}Z" fill="#FF6B6B" stroke="${K}" stroke-width="7"/><path d="M${x+w+60} ${y-50} Q${x+w+20} ${y+200} ${x+w+50} ${y+hh+40} L${x+w-30} ${y+hh+40} Q${x+w-40} ${y+150} ${x+w-50} ${y-50}Z" fill="#FF6B6B" stroke="${K}" stroke-width="7"/><rect x="${x-80}" y="${y-64}" width="${w+160}" height="20" rx="10" fill="#6B4430" stroke="${K}" stroke-width="6"/>`}
 /* çizim bayrakları (ip üzerinde kâğıtlar) */
 {let d='M330 560';const pts=[];for(let i=0;i<=16;i++){const x=330+i*100,y=560+Math.sin(i/16*Math.PI)*90;pts.push([x,y]);d+=` L${x} ${y}`}
  h+=`<path d="${d}" fill="none" stroke="#6B4430" stroke-width="4"/>`;
  pts.slice(0,-1).forEach(([x,y],i)=>{if(x>590&&x<1290)return;const sw=Math.sin(t*2+i)*4;const c=['#FFF8EC','#FFF1F5','#F0FBFF'][i%3];h+=`<g transform="translate(${x+50} ${y+4}) rotate(${sw})"><rect x="-30" y="0" width="60" height="76" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="-6" y="-6" width="12" height="14" fill="#FFD23F" stroke="${K}" stroke-width="3"/>`+
   [`<circle cy="38" r="16" fill="#3EC7B6" stroke="${K}" stroke-width="3"/>`,`<circle cy="38" r="16" fill="#FF9EC4" stroke="${K}" stroke-width="3"/>`,`<path d="M-16 50 L0 18 L16 50Z" fill="#FFE14D" stroke="${K}" stroke-width="3"/>`,`<path d="M-14 30 h28 M-14 40 h20 M-14 50 h24" stroke="#5AA8FF" stroke-width="4"/>`,`<circle cy="38" r="14" fill="#B68CF2" stroke="${K}" stroke-width="3"/>`][i%5]+`</g>`})}
 /* ip ışıkları */
 {let d='M-400 170';const pts=[];for(let i=0;i<=30;i++){const x=-400+i*100,y=170+Math.abs(Math.sin(i/5*Math.PI))*70;pts.push([x,y]);d+=` L${x} ${y}`}h+=`<path d="${d}" fill="none" stroke="#3A3A48" stroke-width="4"/>`;
  pts.forEach(([x,y],i)=>{const c=['#FF5A7A','#FFE14D','#5FE3CF','#5AA8FF','#FFB23F'][i%5];const on=.7+.3*Math.sin(t*3+i*1.7);h+=`<rect x="${x-4}" y="${y}" width="8" height="10" fill="#3A3A48"/><ellipse cx="${x}" cy="${y+24}" rx="11" ry="16" fill="${c}" stroke="${K}" stroke-width="4" opacity="${on}"/><ellipse cx="${x-3}" cy="${y+18}" rx="3" ry="5" fill="#FFF" opacity=".7"/>`})}
 h+=sign(t,K);
 /* asılı lambalar */
 for(const lx of [380,1500]){h+=`<path d="M${lx} -680 V160" stroke="#3A3A48" stroke-width="5"/><path d="M${lx-70} 230 Q${lx} 130 ${lx+70} 230Z" fill="#FFB23F" stroke="${K}" stroke-width="7"/><ellipse cx="${lx}" cy="236" rx="26" ry="14" fill="#FFF6C8" stroke="${K}" stroke-width="5"/>`}
 /* priz + kablo */
 h+=`<rect x="${KUL.SOCK-30}" y="1380" width="60" height="76" rx="10" fill="#F4F0E6" stroke="${K}" stroke-width="6"/><circle cx="${KUL.SOCK-10}" cy="1418" r="6" fill="${K}"/><circle cx="${KUL.SOCK+10}" cy="1418" r="6" fill="${K}"/>`;
 /* süpürgelik */
 h+=`<rect x="-900" y="1470" width="4200" height="30" fill="#6B4430"/>`;
 /* zemin: perspektif tahtalar */
 h+=`<rect x="-1500" y="1500" width="5400" height="1400" fill="#C98A4E"/>`;
 for(let i=-30;i<=30;i++){const xb=1000+i*120;h+=`<path d="M${1000+i*60} 1500 L${1000+i*190} 2900" stroke="#9A6236" stroke-width="4"/>`}
 for(let j=0;j<12;j++){const y=1500+Math.pow(j/11,1.6)*1400;h+=`<path d="M-1500 ${y} H3900" stroke="#A86E3C" stroke-width="${2+j*.6}" opacity=".6"/>`}
 h+=`<rect x="-1500" y="1500" width="5400" height="26" fill="#8A5530" opacity=".25"/>`;
 /* halı */
 h+=`<ellipse cx="940" cy="1600" rx="720" ry="90" fill="#FF8FAB" stroke="${K}" stroke-width="8"/><ellipse cx="940" cy="1600" rx="600" ry="70" fill="#FFE14D"/><ellipse cx="940" cy="1600" rx="480" ry="54" fill="#5FE3CF"/><ellipse cx="940" cy="1600" rx="360" ry="38" fill="#B68CF2"/><ellipse cx="940" cy="1600" rx="240" ry="24" fill="#FFF6E0"/>`;
 return h}
/* sahne önü ve arkası eşyalar (karakterlerin arkasında, zemin üstünde) */
function copier(t){const K=INK;const x0=KUL.COP[0],x1=KUL.COP[1],top=GY-KUL.COPH,on=t<KUL.OFF;let h=`<g stroke-linejoin="round">`;
 /* kablo */
 const cab=t<KUL.UNPLUG?`M${x0+10} ${GY-30} Q${(x0+KUL.SOCK)/2} ${GY+10} ${KUL.SOCK} ${1418}`:`M${x0+10} ${GY-30} Q${x0-40} ${GY+20} ${KUL.SOCK-40} ${GY-10}`;
 h+=`<path d="${cab}" fill="none" stroke="${K}" stroke-width="12"/><path d="${cab}" fill="none" stroke="#5A6070" stroke-width="6"/>`;
 if(t<KUL.UNPLUG)h+=`<rect x="${KUL.SOCK-16}" y="1404" width="32" height="40" rx="8" fill="#3A3A48" stroke="${K}" stroke-width="5"/>`;
 /* gövde */
 h+=`<rect x="${x0}" y="${top+60}" width="${x1-x0}" height="${KUL.COPH-60}" rx="18" fill="url(#copG)" stroke="${K}" stroke-width="9"/>`;
 h+=`<rect x="${x0+20}" y="${top+170}" width="${x1-x0-40}" height="60" rx="10" fill="#C9D3E6" stroke="${K}" stroke-width="6"/><rect x="${x0+20}" y="${top+240}" width="${x1-x0-40}" height="60" rx="10" fill="#C9D3E6" stroke="${K}" stroke-width="6"/><rect x="${(x0+x1)/2-30}" y="${top+192}" width="60" height="14" rx="7" fill="#5A6070"/><rect x="${(x0+x1)/2-30}" y="${top+262}" width="60" height="14" rx="7" fill="#5A6070"/>`;
 /* üst kapak + tarama ışığı */
 const sc=on?((t*.6)%1):-1;
 h+=`<rect x="${x0-10}" y="${top+40}" width="${x1-x0+20}" height="34" rx="10" fill="#7FE3FF" stroke="${K}" stroke-width="7"/>`;
 if(on&&sc>=0){const sx=x0+sc*(x1-x0);h+=`<rect x="${sx-14}" y="${top+44}" width="28" height="26" fill="#EFFFF0" opacity=".95"/><rect x="${sx-40}" y="${top+44}" width="80" height="26" fill="#B8FFC8" opacity=".5"/>`}
 h+=`<rect x="${x0-14}" y="${top}" width="${x1-x0+28}" height="46" rx="14" fill="#5A6680" stroke="${K}" stroke-width="8"/><rect x="${x0+6}" y="${top+8}" width="${x1-x0-60}" height="10" rx="5" fill="#FFF" opacity=".3"/>`;
 /* kontrol paneli */
 h+=`<rect x="${x0+20}" y="${top+90}" width="${x1-x0-40}" height="64" rx="12" fill="#3A3F52" stroke="${K}" stroke-width="6"/><rect x="${x0+34}" y="${top+102}" width="110" height="40" rx="8" fill="${on?'#9BFFB0':'#2A2E3A'}" stroke="${K}" stroke-width="4"/>`;
 if(on)h+=`<text x="${x0+89}" y="${top+133}" font-size="28" text-anchor="middle" fill="#1F7A3A">x${t>=KUL.BONK?99:2}</text>`;
 [['#FF4B5C',0],['#FFE14D',1],['#5AA8FF',2]].forEach(([c,i])=>{const pr=i===0&&inR(t,KUL.BONK,KUL.BONK+.2);h+=`<circle cx="${x0+175+i*32}" cy="${top+122+(pr?4:0)}" r="${i?11:16}" fill="${c}" stroke="${K}" stroke-width="5"/>`});
 h+=`<circle cx="${x1-28}" cy="${top+108}" r="7" fill="${on&&Math.sin(t*12)>0?'#9BFFB0':'#2A2E3A'}" stroke="${K}" stroke-width="3"/>`;
 /* çıkış tepsisi + kâğıtlar */
 h+=`<path d="M${x1-4} ${top+150} L${x1+60} ${top+130} L${x1+64} ${top+150} L${x1-4} ${top+180}Z" fill="#C9D3E6" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<3;i++)h+=`<path d="M${x1} ${top+144-i*7} L${x1+54} ${top+126-i*7}" stroke="#FFF" stroke-width="8"/>`;
 h+=`<text x="${(x0+x1)/2}" y="${GY-24}" font-size="26" text-anchor="middle" fill="#3A3F52">KOPYA-3000</text>`;
 /* kopyalama flaşı */
 const fl=Math.max(KUL.flash0&&t<.35?1-t/.35:0,inR(t,KUL.BONK,KUL.BONK+.45)?1-ramp(t,KUL.BONK,KUL.BONK+.45):0);
 if(fl>0)h+=`<rect x="${x0-10}" y="${top+38}" width="${x1-x0+20}" height="38" fill="#FFFFFF" opacity="${fl}"/>`;
 return h+'</g>'}
function sideProps(t){const K=INK;let h='';
 /* şövale (sol) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><path d="M10 ${GY} L80 1060 L150 ${GY} M80 1060 L80 ${GY-20}" stroke="#8A5530" stroke-width="16" fill="none"/><rect x="-20" y="1080" width="200" height="230" rx="8" fill="#FFF8EC"/><rect x="-24" y="1310" width="208" height="18" rx="6" fill="#8A5530"/></g>`;
 h+=`<g transform="translate(80 1190)"><circle r="56" fill="#FFE14D" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*.785)*64} ${Math.sin(i*.785)*64} L${Math.cos(i*.785)*86} ${Math.sin(i*.785)*86}" stroke="#FFB23F" stroke-width="8" stroke-linecap="round"/>`).join('')}<circle cx="-18" cy="-8" r="7" fill="${K}"/><circle cx="18" cy="-8" r="7" fill="${K}"/><path d="M-18 16 Q0 30 18 16" fill="none" stroke="${K}" stroke-width="5"/></g>`;
 /* kitaplık (en sol) */
 h+=`<rect x="-420" y="900" width="320" height="600" rx="10" fill="#8A5530" stroke="${K}" stroke-width="9"/>`;for(let r=0;r<4;r++){h+=`<rect x="-400" y="${920+r*145}" width="280" height="125" fill="#6B4430"/>`;for(let b=0;b<7;b++){const hh=80+((r*7+b)*37%40);h+=`<rect x="${-392+b*38}" y="${1045+r*145-hh}" width="32" height="${hh}" rx="4" fill="${['#FF5A7A','#FFB23F','#5FE3CF','#5AA8FF','#B68CF2','#FFE14D','#7CCF6B'][(b+r)%7]}" stroke="${K}" stroke-width="4"/>`}}
 /* saksı bitkisi (sağ) */
 {const x=2300;h+=`<g><path d="M${x-60} ${GY-130} L${x+60} ${GY-130} L${x+44} ${GY} L${x-44} ${GY}Z" fill="#E8574A" stroke="${K}" stroke-width="8"/><rect x="${x-70}" y="${GY-150}" width="140" height="28" rx="8" fill="#FF7A6B" stroke="${K}" stroke-width="7"/>`;
  for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.38+Math.sin(t*1.2+i)*.05;const L_=170+(i%3)*40;const ex=x+Math.cos(a)*L_,ey=GY-150+Math.sin(a)*L_;h+=`<path d="M${x} ${GY-150} Q${(x+ex)/2+(i-3)*14} ${(GY-150+ey)/2} ${ex} ${ey} Q${(x+ex)/2+(i-3)*30} ${(GY-150+ey)/2+30} ${x} ${GY-150}Z" fill="${i%2?'#4FAF5E':'#6CC76A'}" stroke="${K}" stroke-width="6"/>`}h+='</g>'}
 /* boya kovaları zeminde */
 h+=`<g><path d="M1220 ${GY-90} L1310 ${GY-90} L410 ${GY} L340 ${GY}Z" fill="#5AA8FF" stroke="${K}" stroke-width="7"/><ellipse cx="1265" cy="${GY-90}" rx="46" ry="12" fill="#2E7AD0" stroke="${K}" stroke-width="6"/><path d="M1252 ${GY-88} q-4 30 2 46" stroke="#2E7AD0" stroke-width="12" stroke-linecap="round"/></g>`;
 return h}
/* ön plan (kamera önü, zemin altı) */
function front(t){const K=INK;let h='';
 const items=[[120,1730,'pen','#FF5A7A',-20],[300,1760,'paper',0,8],[1500,1740,'pen','#5AA8FF',25],[1700,1770,'tube','#FFE14D',-10],[-120,1750,'paper',0,-6],[2050,1740,'pen','#7CCF6B',-35],[800,1785,'tube','#FF8FAB',12],[1150,1770,'paper',0,-12]];
 for(const [x,y,k,c,r] of items){if(k==='pen')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-80" y="-12" width="140" height="24" rx="6" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M60 -12 L92 0 L60 12Z" fill="#F4D6A6" stroke="${K}" stroke-width="6"/><path d="M80 -4 L92 0 L80 4Z" fill="${K}"/></g>`;
  if(k==='paper')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-80 -40 L80 -46 L84 40 L-76 46Z" fill="#FFF" stroke="${K}" stroke-width="5"/><circle cx="-20" cy="0" r="20" fill="none" stroke="#3EC7B6" stroke-width="6"/><circle cx="30" cy="2" r="18" fill="none" stroke="#FF9EC4" stroke-width="6"/></g>`;
  if(k==='tube')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-60" y="-20" width="110" height="40" rx="10" fill="#FFF" stroke="${K}" stroke-width="6"/><rect x="-40" y="-20" width="50" height="40" fill="${c}" stroke="${K}" stroke-width="5"/><rect x="50" y="-10" width="22" height="20" rx="4" fill="#5A6070" stroke="${K}" stroke-width="5"/><circle cx="84" cy="0" r="9" fill="${c}"/></g>`}
 return h}
function lights(t){let h='';/* pencereden güneş hüzmesi + toz */
 h+=`<path d="M100 700 L360 700 L760 1480 L380 1480Z" fill="url(#sunG)" opacity="${.32+.05*Math.sin(t*1.3)}"/><path d="M2110 680 L2370 680 L2200 1480 L1960 1480Z" fill="url(#sunG)" opacity=".22"/>`;
 for(let i=0;i<16;i++){const ph=((t*.06+RND2(i))%1);const x=180+RND2(i+3)*480+Math.sin(t*.7+i)*30;const y=1450-ph*700;h+=`<circle cx="${x}" cy="${y}" r="${2+RND2(i)*3}" fill="#FFF8D6" opacity="${.8*Math.sin(ph*Math.PI)}"/>`}
 /* ip ışığı haleleri */
 for(let i=0;i<=30;i++){const x=-400+i*100,y=170+Math.abs(Math.sin(i/5*Math.PI))*70+24;const c=['#FF5A7A','#FFE14D','#5FE3CF','#5AA8FF','#FFB23F'][i%5];h+=`<circle cx="${x}" cy="${y}" r="34" fill="${c}" opacity="${.18+.1*Math.sin(t*3+i*1.7)}"/>`}
 for(const lx of [380,1500])h+=`<path d="M${lx-40} 240 L${lx+40} 240 L${lx+170} 620 L${lx-170} 620Z" fill="url(#sunG)" opacity=".25"/>`;
 /* fotokopi parıltısı */
 if(t<KUL.OFF)h+=`<ellipse cx="${KUL.XCP}" cy="${GY-KUL.COPH+56}" rx="200" ry="50" fill="#9BFFB0" opacity="${.25+.12*Math.sin(t*6)}"/>`;
 return h}

/* Ağızlar karakterlerin KENDİ gülümsemesi (videolardaki gibi); üstüne ağız çizme. */
const EYEH={pofi:206,pitir:147,bidik:157,dog:60,dino:125,cat:45};
const TL={};for(const k in CAST){CAST[k].noShadow=true;const r=CAST[k].rig;TL[k]=[{t:-1,emo:'happy',look:[CAST[k].x,EYEH[r]],H:(MODE==='kapak'&&HP_[k])||'rest'}]}
const SHOTS=[{t:0,shot:'wide',x:CX,z:CZ,tr:'cut'}];
const sx=s=>(s-540)/CZ+CX;
/* ton üstüne ton siluetler: kanalın dünyaları (kasaba, saat kulesi, kale, roket, balon, okul) */
function siluet(){const c='#F0820F',G=GY+6;let h='';
 const ev=(x,w,b,p='u')=>`<path d="M${x} ${G} V${G-b} ${p==='u'?`L${x+w/2} ${G-b-w*.52} L${x+w} ${G-b}`:`Q${x+w/2} ${G-b-w*.75} ${x+w} ${G-b}`} V${G}Z"/>`;
 const pen=(x,y,s=1)=>`<rect x="${x-17*s}" y="${y}" width="${34*s}" height="${46*s}" rx="${15*s}" fill="#FFD36B" opacity=".55"/>`;
 const kule=(x,w,b)=>`<path d="M${x} ${G} V${G-b} h${w*.2} v34 h${w*.2} v-34 h${w*.2} v34 h${w*.2} v-34 h${w*.2} V${G}Z"/>`;
 /* sol: kasaba + saat kulesi */
 h+=ev(-1600,190,150)+ev(-1400,170,230,'q')+ev(-1010,170,190,'q')+ev(-1720,140,240,'q');
 h+=`<path d="M-1205 ${G} V${G-430} h150 V${G}Z M-1225 ${G-430} L-1130 ${G-560} L-1035 ${G-430}Z"/>`;
 /* orta: alçak evler */
 h+=ev(-840,170,120)+ev(-650,150,170,'q')+ev(-480,180,120)+ev(-280,160,190)+ev(-90,170,130,'q')+ev(110,180,190)+ev(320,160,140)+ev(510,180,180,'q')+ev(720,160,130);
 /* sağ: kale */
 h+=kule(960,140,330)+kule(1500,150,360)+`<path d="M1090 ${G} V${G-220} h60 v30 h50 v-30 h50 v30 h50 v-30 h50 v30 h50 v-30 h110 V${G}Z"/>`+kule(1215,170,440)+`<path d="M1300 ${G-440} v-110 l70 26 -70 28"/>`+ev(1680,180,170);
 let p='';for(const [x,y,s] of [[-1510,-100,1],[-1455,-100,1],[-1315,-170,1],[-1652,-180,1],[-925,-130,1],[1030,-250,1],[1575,-280,1],[1300,-340,1.1],[1770,-110,1]])p+=pen(x,G+y,s||1);
 p+=`<circle cx="-1130" cy="${G-350}" r="50" fill="#FFD36B" opacity=".6"/><path d="M-1130 ${G-350} v-32 M-1130 ${G-350} l22 14" stroke="#F0820F" stroke-width="10" stroke-linecap="round"/><path d="M1235 ${G} v-74 q65 -70 130 0 v74Z" fill="#FFD36B" opacity=".45"/>`;
 return `<g fill="${c}" opacity=".42">${h}</g>${p}`}
const bulut=(x,y,s,o)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-150 40 Q-190 40 -186 4 Q-180 -34 -136 -30 Q-120 -84 -58 -78 Q-20 -120 34 -96 Q74 -86 84 -46 Q150 -56 164 -6 Q172 40 124 40Z" fill="#FFF" opacity="${o}"/>`;
const balon=(x,y,s,a='#FF6F91',b='#FFE9B8')=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-46 118 L-26 170 M46 118 L26 170" fill="none" stroke-width="6"/><path d="M0 -130 C80 -130 122 -74 118 -10 C114 54 60 96 46 122 H-46 C-60 96 -114 54 -118 -10 C-122 -74 -80 -130 0 -130Z" fill="${a}"/><path d="M0 -130 C36 -110 50 -60 48 -6 C46 50 24 96 20 122 H-20 C-24 96 -46 50 -48 -6 C-50 -60 -36 -110 0 -130Z" fill="${b}"/><path d="M-32 170 H32 L26 214 Q0 222 -26 214Z" fill="#B9783F"/></g>`;
const roket=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-22 96 Q0 190 22 96Z" fill="#FFF1A8" stroke="#FF6A2B"/><path d="M-46 40 L-88 104 L-40 92Z M46 40 L88 104 L40 92Z" fill="#E8453C"/><path d="M0 -140 C60 -86 66 10 44 98 H-44 C-66 10 -60 -86 0 -140Z" fill="#FFF"/><path d="M0 -140 C28 -114 44 -82 52 -46 H-52 C-44 -82 -28 -114 0 -140Z" fill="#E8453C"/><circle cy="4" r="25" fill="#8FE0F5"/></g>`;
const yld=(x,y,s,c,r=0)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 -30 L8.8 -9.3 L31 -9.3 L13.3 4.8 L19.4 26 L0 13.2 L-19.4 26 L-13.3 4.8 L-31 -9.3 L-8.8 -9.3Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
const cicek=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0 V-62" stroke-width="16"/><path d="M0 0 V-62" stroke="#4FB36B" stroke-width="7"/><path d="M0 -14 Q-34 -20 -40 -44 Q-10 -44 0 -14Z" fill="#6CCB7F"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${Math.sin(i*1.2566)*22}" cy="${-84-Math.cos(i*1.2566)*22}" rx="17" ry="17" fill="${c}"/>`).join('')}<circle cy="-84" r="13" fill="#FF9A2B"/></g>`;
function room(t){const [cx,cy]=SUN,R=MODE==='kapak'?1900:260,K=MODE==='kapak';
 let h=`<defs><radialGradient id="kBg" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${R}"><stop offset="0" stop-color="${K?'#FFE27A':'#FFD84D'}"/><stop offset=".45" stop-color="#FFBE3B"/><stop offset="1" stop-color="${K?'#FF8F1F':'#FF7A12'}"/></radialGradient><radialGradient id="kSh"><stop offset="0" stop-color="#7A3000" stop-opacity=".6"/><stop offset="1" stop-color="#7A3000" stop-opacity="0"/></radialGradient><linearGradient id="kYer" gradientUnits="userSpaceOnUse" x1="0" y1="${GY-10}" x2="0" y2="${GY+640}"><stop offset="0" stop-color="#FFB02E"/><stop offset="1" stop-color="#F2740C"/></linearGradient></defs><rect x="-6000" y="-6000" width="14000" height="14000" fill="url(#kBg)"/>`;
 for(let i=0;i<20;i++){const a=(i-.25)/20*2*Math.PI,b=(i+.25)/20*2*Math.PI;h+=`<path d="M${cx} ${cy} L${cx+Math.cos(a)*8000} ${cy+Math.sin(a)*8000} L${cx+Math.cos(b)*8000} ${cy+Math.sin(b)*8000}Z" fill="#FFF" opacity="${K?.13:.2}"/>`}
 if(!K)return h;
 h+=bulut(-1330,640,1.25,.55)+bulut(-470,470,.9,.42)+bulut(560,560,1.1,.5)+bulut(1470,800,1.05,.5)+bulut(-1560,960,.6,.4);
 h+=siluet();
 /* zemin: herkes aynı yola basar */
 h+=`<path d="M-3000 ${GY-24} Q0 ${GY-52} 3000 ${GY-24} V${GY+3000} H-3000Z" fill="url(#kYer)"/><path d="M-3000 ${GY-24} Q0 ${GY-52} 3000 ${GY-24}" fill="none" stroke="#FFF3C9" stroke-width="13" opacity=".9"/>`;
 for(let i=0;i<34;i++){const x=-1680+RND2(i+3)*3360,y=GY+110+RND2(i*5+1)*480,s=.7+RND2(i+9)*.9;h+=`<ellipse cx="${x}" cy="${y}" rx="${46*s}" ry="${9*s}" fill="#FFF" opacity=".16"/>`}
 h+=`<path d="M-2400 ${GY+330} Q-1500 ${GY+90} -620 ${GY+420} T900 ${GY+400} T2400 ${GY+260} V${GY+2000} H-2400Z" fill="#E9680A" opacity=".55"/><path d="M-2400 ${GY+520} Q-1100 ${GY+330} -100 ${GY+560} T2400 ${GY+440} V${GY+2000} H-2400Z" fill="#D65A06" opacity=".6"/>`;
 for(const [x,y,s,c] of [[-1465,GY+300,1.2,'#FFF'],[-1290,GY+365,.95,'#FF9EC4'],[-930,GY+440,1.1,'#FFE27A'],[-360,GY+545,1.2,'#FFF'],[150,GY+575,.95,'#FF9EC4'],[560,GY+505,1.15,'#FFE27A'],[1000,GY+455,1,'#FFF'],[1270,GY+400,1.2,'#FF9EC4'],[1460,GY+440,.9,'#FFE27A']])h+=cicek(x,y,s,c);
 h+=balon(-1350,1165,.9)+balon(1410,1130,.72,'#5CC8F2','#FFF')+roket(1130,560,.95,28);
 for(const [x,y,s,c,r] of [[-1010,820,1.5,'#FFF1A8',12],[-1480,560,1.2,'#FFF1A8',-14],[980,900,1.2,'#FFF1A8',20],[1430,760,1.3,'#FFF1A8',-10],[-300,700,1.1,'#FFF1A8',8],[250,520,1.3,'#FFF1A8',-12]])h+=yld(x,y,s,c,r);
 for(const id in CAST){const w=DNA[CAST[id].rig].hw,y=GY-(CAST[id].y||0);h+=`<ellipse cx="${CAST[id].x}" cy="${y+(w>140?-6:2)}" rx="${w*1.02}" ry="${w*.15}" fill="url(#kSh)"/>`}
 return h}
const FF=`<style>@font-face{font-family:Fr;src:url('file:///home/user/serkanwalker/cartoon-engine/branding/fonts/Fredoka-Bold.woff2')} .fr{font-family:Fr!important}</style>`;
const LX=316,FS=57,LINES=[['Çizgi',1416],['Atölye',1468]];
const lay=(dy,fill,st,sw)=>LINES.map(([w,y])=>`<text class="fr" x="${LX}" y="${y+dy}" font-size="${FS}" fill="${fill}" stroke="${st}" stroke-width="${sw}" paint-order="stroke">${w}</text>`).join('');
const PX=600;
const SCENE={room,noCap:()=>true,overlay:()=>MODE!=='kapak'?'':FF+`<defs><linearGradient id="tG" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#FFF"/><stop offset="1" stop-color="#FFE9B8"/></linearGradient></defs><g text-anchor="middle" stroke-linejoin="round">${lay(4,INK,INK,10)}${lay(0,'url(#tG)',INK,10)}
 <rect x="${PX-98}" y="1371" width="196" height="26" rx="13" fill="#12867C" stroke="${INK}" stroke-width="3"/><text class="fr" x="${PX}" y="1389.6" font-size="16.8" fill="#FFF">Komik çizgi filmler</text></g>`};

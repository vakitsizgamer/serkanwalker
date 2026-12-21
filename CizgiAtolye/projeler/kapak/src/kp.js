/* Ağızlar karakterlerin KENDİ gülümsemesi (videolardaki gibi); üstüne ağız çizme. */
const EYEH={pofi:206,pitir:147,bidik:157,dog:60,dino:125,cat:45};
const TL={};for(const k in CAST){CAST[k].noShadow=true;const r=CAST[k].rig;TL[k]=[{t:-1,emo:'happy',look:[CAST[k].x,EYEH[r]],H:MODE==='kapak'&&k==='P'?'wave':'rest'}]}
const SHOTS=[{t:0,shot:'wide',x:CX,z:CZ,tr:'cut'}];
function room(t){const [cx,cy]=SUN,R=MODE==='kapak'?1900:260;
 let h=`<defs><radialGradient id="kBg" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${R}"><stop offset="0" stop-color="${MODE==='kapak'?'#FFE27A':'#FFD84D'}"/><stop offset=".45" stop-color="#FFBE3B"/><stop offset="1" stop-color="${MODE==='kapak'?'#FF8F1F':'#FF7A12'}"/></radialGradient><radialGradient id="kSh"><stop offset="0" stop-color="#8A3A00" stop-opacity=".55"/><stop offset="1" stop-color="#8A3A00" stop-opacity="0"/></radialGradient></defs><rect x="-6000" y="-6000" width="14000" height="14000" fill="url(#kBg)"/>`;
 for(let i=0;i<20;i++){const a=(i-.25)/20*2*Math.PI,b=(i+.25)/20*2*Math.PI;h+=`<path d="M${cx} ${cy} L${cx+Math.cos(a)*8000} ${cy+Math.sin(a)*8000} L${cx+Math.cos(b)*8000} ${cy+Math.sin(b)*8000}Z" fill="#FFF" opacity="${MODE==='kapak'?.13:.2}"/>`}
 if(MODE==='kapak')for(const id in CAST){const w=DNA[CAST[id].rig].hw;h+=`<ellipse cx="${CAST[id].x}" cy="${GY+(w>140?-14:2)}" rx="${w*1.05}" ry="${w*.17}" fill="url(#kSh)"/>`}
 return h}
const FF=`<style>@font-face{font-family:Fr;src:url('file:///home/user/serkanwalker/cartoon-engine/branding/fonts/Fredoka-Bold.woff2')} .fr{font-family:Fr!important}</style>`;
const LINES=[['Çizgi',1434],['Atölye',1491]];
const lay=(dy,fill,st,sw)=>LINES.map(([w,y])=>`<text class="fr" x="320" y="${y+dy}" font-size="60" fill="${fill}" stroke="${st}" stroke-width="${sw}" paint-order="stroke">${w}</text>`).join('');
const SCENE={room,noCap:()=>true,overlay:()=>MODE!=='kapak'?'':FF+`<defs><linearGradient id="tG" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#FFF"/><stop offset="1" stop-color="#FFE9B8"/></linearGradient></defs><g text-anchor="middle" stroke-linejoin="round">${lay(4,INK,INK,10)}${lay(0,'url(#tG)',INK,10)}
 <rect x="223" y="1509" width="194" height="27" rx="13.5" fill="#12867C" stroke="${INK}" stroke-width="3"/><text class="fr" x="320" y="1528" font-size="16.5" fill="#FFF">Komik çizgi filmler</text></g>`};

/* ===================== ODA (3B) — giriş ve dönüş ===================== */
const RX=1500,RZ=2200,RY=4200;const TVR={X:0,Y:720,W:900,H:520};const SOFA={X:-750,Z:2110};const SEAT=190;
function frL(x,zf,W,fy=925){const d=Math.max(W/1.92,560);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
const SUCK_T=[E('B3')+.05,E('B3')+1.55],DIVE_T=[E('P4')+.05,E('P4')+1.55],CATSUCK=[E('P32')+.05,E('P32')+1.5];
const ROOMCAMS=[[0,frL(-80,2000,1500,1040),40],[T_TITLE10[1],frL(0,1800,2700),60],[S('P2')-.1,frL(-80,1600,1750),40],[S('B2')-.1,frL(260,1700,1950,870),40],[S('T2')-.1,frL(150,1620,1850),40],
 [S('P3')-.1,frL(120,1620,2050),40],[S('T3')-.1,frL(180,1650,2050),40],[S('B3')-.1,frL(220,1700,2050),30],[SUCK_T[0],frL(150,1900,2500),30],[S('P4')-.1,frL(-100,1600,1750),40],[DIVE_T[0],frL(0,1900,2500),30],
 [T_ROOM2,frL(0,1800,2700),40],[S('T30')-.1,frL(100,1650,1850),40],[S('B20')-.1,frL(230,1700,2050),40],[S('P32')-.1,frL(250,1750,1950),40],[CATSUCK[0],frL(150,1900,2400),30],[S('T31')-.1,frL(0,1650,1950),40],[S('P33')-.1,frL(-100,1600,1750),50]];
function roomCam(t){let i=0;for(let j=0;j<ROOMCAMS.length;j++)if(t>=ROOMCAMS[j][0])i=j;const a=ROOMCAMS[i],t1=ROOMCAMS[i+1]?ROOMCAMS[i+1][0]:t+5;const u=easeIO(clamp((t-a[0])/(t1-a[0])));return {x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h}}
function tvScreenPts(){const a=P3(TVR.X-TVR.W/2,TVR.Y+TVR.H/2,RZ-4),b=P3(TVR.X+TVR.W/2,TVR.Y-TVR.H/2,RZ-4);return [a[0],a[1],b[0],b[1]]}
function swirl(t,cx,cy,r,col='#8E7CF0'){let s='';for(let i=0;i<5;i++){const a=t*4+i*1.256;s+=`<path d="M${cx} ${cy} q${Math.cos(a)*r*.6} ${Math.sin(a)*r*.6} ${Math.cos(a+1.2)*r} ${Math.sin(a+1.2)*r}" stroke="${['#FFD23F','#5FE3CF','#FF8FC0','#C9A8FF','#FFFFFF'][i]}" stroke-width="${r*.08}" fill="none" stroke-linecap="round"/>`}return s}
function roomTV(t){const [x0,y0,x1,y1]=tvScreenPts();const w=x1-x0,h=y1-y0;let g=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2A1E5C"/>`;
 const cx=(x0+x1)/2,cy=(y0+y1)/2;const suck=t<T_TITLE10[0]||inR(t,SUCK_T[0]-.3,DIVE_T[1]+.3)||inR(t,CATSUCK[0]-.3,CATSUCK[1]+.3);
 if(suck)g+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)*.45}" fill="#5A2E9C"/>`+swirl(t,cx,cy,Math.min(w,h)*.45);
 else if(t>=S('T31')-.3){/* Mırmır oyunda, canavara biniyor */g+=`<rect x="${x0}" y="${y1-h*.25}" width="${w}" height="${h*.25}" fill="#3DA34B"/>`+`<g transform="translate(${cx+Math.sin(t*2)*w*.2} ${y1-h*.25}) scale(${h/1400})">${monSVG(t,{crown:false,cute:1})}<g transform="translate(-20 -560) scale(1.6)">${CATMINI(t).replace(/<text[^>]*>z<\/text>/g,'')}</g></g>`}
 else{g+=`<text x="${cx}" y="${cy-h*.08}" font-size="${h*.16}" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold">CANAVAR OYUNU</text><text x="${cx}" y="${cy+h*.15}" font-size="${h*.08}" text-anchor="middle" fill="#FFF" font-family="monospace" opacity="${.5+.5*Math.sin(t*5)}">BAŞLAMAK İÇİN GÖZLÜĞÜ TAK</text>`}
 return g}
function roomBg(t){let h='';
 h+=`<rect x="-200" y="-200" width="2400" height="1500" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 h+=rectW(-RX,0,RX,300,RZ-2,'#2F9E9B')+rectW(-RX,300,RX,330,RZ-3,'#55C2BC')+rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>';
 h+=rectW(-1300,1000,-950,1350,RZ-3,'#E8A35A',`stroke="${INK}" stroke-width="4"`)+rectW(-1275,1025,-975,1325,RZ-4,'#FFE1B0');
 h+=rectW(950,1050,1300,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(975,1075,1275,1305,RZ-4,'#2A1E5C');
 /* TV */h+=rectW(TVR.X-TVR.W/2-24,TVR.Y-TVR.H/2-24,TVR.X+TVR.W/2+24,TVR.Y+TVR.H/2+24,RZ-3,'#1B1B26',`stroke="${INK}" stroke-width="4"`)+roomTV(t);
 h+=rectW(-260,0,260,TVR.Y-TVR.H/2-24,RZ-3,'#8A5A3A',`stroke="${INK}" stroke-width="4"`);
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A')+poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([Math.cos(u)*900,2,1650+Math.sin(u)*360]);b.push([Math.cos(u)*820,3,1650+Math.sin(u)*310])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 /* TV ışığı */{const [x0,y0,x1,y1]=tvScreenPts();h+=`<ellipse cx="${(x0+x1)/2}" cy="${(y0+y1)/2}" rx="${(x1-x0)*.9}" ry="${(y1-y0)*.9}" fill="url(#tvG)" opacity=".7"/>`}
 return h}
function roomItems(t){const r=[];const z=Z=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,860,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,860,170,SEAT,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-470,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+470,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* masa (gözlük için) */r.push([z(1880),cub(760,1880,340,180,240,'#C98C52','#A86E3C','#8E5A30')]);
 if(inR(t,T_ROOM2,CATSUCK[0]-.2)&&!inR(t,S('P32')-.4,CATSUCK[0]))r.push([z(1880)+.001,bill(760,240,1860,GOG(0))]);
 return r}
/* sanal gözlük */
function GOG(on){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="-95" y="-42" width="190" height="84" rx="30" fill="#3A3F4A"/><rect x="-80" y="-30" width="72" height="56" rx="18" fill="${on?'#5FE3CF':'#2A2E36'}"/><rect x="8" y="-30" width="72" height="56" rx="18" fill="${on?'#FF8FC0':'#2A2E36'}"/><path d="M-95 0 H-130 M95 0 H130" stroke-width="12"/></g>`}
function roomScene(t){CAM=roomCam(t);const A={},act={P:{},T:{},D:{},C:{}};const st=(k,X,Y,Z,extra={})=>{const p=P3(X,Y,Z),g=P3(X,extra.gyY||0,Z);A[k]=Object.assign({x:p[0],y:p[1],s:p[2],gy:g[1],vis:Z-CAM.z>150},extra)};
 const cold=t<T_TITLE10[0];
 /* Pofi */let PX=-320,PZ=1560;
 if(cold){PX=-330;PZ=1950}
 if(inR(t,DIVE_T[0],DIVE_T[1])){const u=ramp(t,DIVE_T[0],DIVE_T[1]);const ux=easeIn(u);st('P',lerp(-320,0,ux),lerp(0,TVR.Y-60,ux)+Math.sin(u*Math.PI)*200,lerp(1560,RZ-30,ux),{air:1});A.P.s*=1-u*.85;act.P={rot:u*720,wide:1,closed:'flat',H:{m:'up'}}}
 else if(t>=DIVE_T[1]&&t<T_ROOM2)A.P={vis:false,x:-9999,y:0,s:.01};
 else if(t>=T_ROOM2){const u=ramp(t,T_ROOM2,T_ROOM2+.6);st('P',lerp(0,-320,u),Math.sin(u*Math.PI)*260,lerp(RZ-60,1560,u),{air:u<1})}
 else st('P',PX,0,PZ);
 /* Pıtır */let TX=150,TZ=1520,TY=0;
 if(cold){st('T',0,lerp(320,380,ramp(t,0,3)),RZ-80,{air:1});act.T={rot:Math.sin(t*20)*12,sy:1.2+.1*Math.sin(t*14),wide:1,closed:'flat',H:{m:'up'}}}
 else if(inR(t,S('T2')+.4,SUCK_T[0])){const u=easeIO(ramp(t,S('T2')+.4,E('T2')));TX=lerp(150,270,u);TZ=lerp(1520,1560,u);if(inR(t,S('T2'),E('T2')))TY=Math.abs(Math.sin(t*12))*40;st('T',TX,TY,TZ,{walk:u>0&&u<1?2:0})}
 else if(inR(t,SUCK_T[0],SUCK_T[1])){const u=ramp(t,SUCK_T[0],SUCK_T[1]),ux=u*u;st('T',lerp(270,0,ux),lerp(0,TVR.Y-60,ux)+Math.sin(u*Math.PI)*120,lerp(1560,RZ-30,ux),{air:1});A.T.s*=1-u*.85;act.T={rot:u*900,wide:1,closed:'flat',H:{m:'up'},sy:1+u*.4}}
 else if(t>=SUCK_T[1]&&t<T_ROOM2)A.T={vis:false,x:-9999,y:0,s:.01};
 else if(t>=T_ROOM2){const u=ramp(t,T_ROOM2+.15,T_ROOM2+.75);st('T',lerp(0,150,u),Math.sin(u*Math.PI)*220,lerp(RZ-60,1520,u),{air:u<1})}
 else st('T',t<S('T2')+.4?150:380,0,t<S('T2')+.4?1520:1620);
 /* Bıdık */st('B',650,0,1720);
 /* Fıstık, Mırmır, Dino */st('D',-820,0,1380);st('N',-560,SEAT,2040,{gyY:SEAT});
 let CX=-950,CY=SEAT,CZ=2040;if(t>=T_ROOM2){if(t<S('B20')+.3){CX=-950}else if(t<CATSUCK[0]){const u=easeIO(ramp(t,S('B20')+.3,S('P32')));CX=lerp(-950,760,u);CY=lerp(SEAT,240,u)+Math.sin(u*Math.PI)*260;CZ=lerp(2040,1860,u)}
  else{const u=ramp(t,CATSUCK[0],CATSUCK[1]),ux=u*u;CX=lerp(760,0,ux);CY=lerp(240,TVR.Y-60,ux)+Math.sin(u*Math.PI)*150;CZ=lerp(1860,RZ-30,ux)}}
 if(t>=CATSUCK[1])A.C={vis:false,x:-9999,y:0,s:.01};else st('C',CX,CY,CZ,{gyY:CY>=SEAT-1&&CX<-500?SEAT:0});if(A.C.vis&&t>=CATSUCK[0])A.C.s*=1-ramp(t,CATSUCK[0],CATSUCK[1])*.85;
 /* oyunculuk */
 if(!cold&&t<T_LOBBY){
  if(inR(t,S('P2'),E('P2')+.3))act.P={look:'B',lid:.35,H:{m:'hips'}};
  if(inR(t,S('P3'),E('P3')+.2))act.P={look:'T',H:{m:'point',tg:'T',len:200},wide:t>W('P3','tabii')};
  if(inR(t,S('T2'),E('T2')))act.T={look:'B',H:{m:'up'}};
  if(inR(t,S('T3'),SUCK_T[0]))act.T={look:'CAM',H:{m:'up'},wide:1};
  if(inR(t,SUCK_T[0],S('P4')))act.P={look:'T',wide:1,closed:'flat',H:{m:'cup'}};
  if(inR(t,S('P4'),DIVE_T[0]))act.P={look:'CAM',H:{m:'hips'},brow:-6}}
 if(cold)act.P={look:'T',wide:1,closed:'flat',H:{m:'point',tg:'T',len:260},rot:6+Math.sin(t*18)*4};
 if(t>=T_ROOM2){if(t<S('T30'))act.P={look:'CAM',H:{m:'up'}};if(inR(t,S('P32'),T_STORYEND))act.P={look:t<S('P33')?'C':'CAM',wide:t<S('P33'),closed:t<S('P33')?'flat':'smile',H:{m:t<S('P33')?'cup':'wave'}};if(inR(t,S('T30'),S('B20')))act.T={look:'B',H:{m:'shrug'}};if(t>=S('P32'))act.T={look:t<S('P33')?'C':'P',wide:1,closed:'flat',H:{m:'cup'}}}
 act.C={pose:t<T_ROOM2?'loaf':'sit',eyes:t<S('B20')?'closed':'open',look:t>=S('P32')?'CAM':'P',lid:.3};
 act.D={look:t<T_LOBBY?'T':'P',wag:t>=T_ROOM2&&t<T_ROOM2+2};
 /* Bıdık eli/gözlük */
 let bh=[[-170,-120,-150],[170,-120,150]],bx='';
 if(t<S('T2')+.6&&!cold){bh=[[-120,-330,-150],[120,-330,150]];bx=`<g transform="translate(0 -360)">${GOG(1)}</g>`}
 if(inR(t,SUCK_T[0],T_ROOM2))bh=[[-210,-300,-150],[210,-300,150]];
 const bwide=inR(t,S('B3'),DIVE_T[1]+.4)||inR(t,CATSUCK[0],CATSUCK[1]+.5);
 const TG={TV:(()=>{const s=tvScreenPts();return [(s[0]+s[2])/2,(s[1]+s[3])/2]})()};
 const bLook=t<S('T2')?(curLine(t)&&curLine(t).who==='B'?'P':'B'):(bwide?'TV':(talkLook('B',t)||'T'));
 return {A,act,TG,mode:'3d',bg:roomBg(t),items:roomItems(t),B:{a:{hands:bh,extra:bx,wide:bwide},look:bLook},N:{a:{ex:bwide}},
  fg:(o)=>{let s='';/* gözlük Pıtır'ın yüzünde */if(o.T.vis&&inR(t,E('T2')-.1,SUCK_T[1])){const e=$('TeyeO').getBoundingClientRect();if(e.width>4){const cx=e.left+e.width/2,cy=e.top+e.height/2,rw=e.width*.78,rh=e.height*.66,sw=Math.max(4,e.width*.07),sl=e.width*.28;s+=`<g stroke-linecap="round"><path d="M${cx-rw-sl} ${cy+rh*.15} L${cx-rw} ${cy} M${cx+rw} ${cy} L${cx+rw+sl} ${cy+rh*.15}" stroke="${INK}" stroke-width="${sw*2.2}"/><path d="M${cx-rw-sl} ${cy+rh*.15} L${cx-rw} ${cy} M${cx+rw} ${cy} L${cx+rw+sl} ${cy+rh*.15}" stroke="#3A3F4A" stroke-width="${sw*1.2}"/><rect x="${cx-rw}" y="${cy-rh}" width="${2*rw}" height="${2*rh}" rx="${rh*.8}" fill="#5FE3CF" fill-opacity=".38" stroke="#3A3F4A" stroke-width="${sw*1.6}"/><rect x="${cx-rw}" y="${cy-rh}" width="${2*rw}" height="${2*rh}" rx="${rh*.8}" fill="none" stroke="${INK}" stroke-width="${sw*.5}"/><path d="M${cx-rw*.6} ${cy-rh*.45} Q${cx-rw*.2} ${cy-rh*.75} ${cx+rw*.1} ${cy-rh*.6}" fill="none" stroke="#FFF" stroke-width="${sw*.9}" opacity=".8"/></g>`}}
   if(o.C.vis&&inR(t,S('P32')+.6,CATSUCK[1])){const f=[o.C.x,o.C.y-150*o.C.s];s+=`<g transform="translate(${f[0]} ${f[1]}) scale(${o.C.s*.55})">${GOG(1)}</g>`}
   return s},
  clipT:cold?(()=>{const [x0,y0,x1,y1]=tvScreenPts();return `M-100 -100 H2100 V1200 H-100Z M${x0} ${y0} V${y1} H${x1} V${y0}Z`})():null}}

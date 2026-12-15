/* ===================== SAHNE 2: GÖKYÜZÜ (ekran uzayı) + DÖNÜŞ UÇUŞU ===================== */
const SKY=EV.SKY,PULLUP=EV.PULLUP,BURN=EV.BURN,DROP=EV.DROP,DROP2=EV.DROP2,CALM=EV.CALM,PIGEON=EV.PIGEON,TILT=EV.TILT,SNAG=EV.SNAG,FALL=EV.FALL;
const SKS=.42;/* karakter ölçeği / balon ölçeği */
const BOFF={P:[118,-28],T:[-80,-34],D:[22,-26],C:[-238,-52]};/* sepet içi yerel konumlar (balon birimi) */
function ALT(t){/* + : yükseliyoruz (yer aşağı kayar) */let a=0;a+=ramp(t,BURN,BURN+1.6)*520;a-=easeIn(ramp(t,DROP,DROP+1.0))*640;a-=easeIn(ramp(t,DROP2,DROP2+.6))*240;a+=ramp(t,DROP2+1.5,CALM)*260;a-=easeIn(ramp(t,FALL,FALL+3.6))*2400;return a}
function BT(t){/* sepet tabanı ortası (ekran) + ölçek + dönüş */let x=960,y=620,k=1.55,rot=0;
 if(t<PULLUP+1.1){y=lerp(500,620,easeIO(ramp(t,PULLUP,PULLUP+1.1)))}
 const bumpA=t>DROP+1.0?Math.exp(-(t-DROP-1.0)*3)*Math.sin((t-DROP-1)*20)*5:0,bumpB=t>DROP2+.6?Math.exp(-(t-DROP2-.6)*3)*Math.sin((t-DROP2-.6)*22)*7:0;rot+=bumpA+bumpB;y+=bumpB*3;
 if(inR(t,CALM,CALM+4.4)){const u=easeIO(ramp(t,CALM,CALM+1.4))*(1-easeIO(ramp(t,CALM+3.4,CALM+4.4)));x=lerp(x,1320,u);y=lerp(y,610,u);k=lerp(k,.62,u)}
 if(inR(t,TILT,TILT+2.6)){rot+=Math.sin(ramp(t,TILT,TILT+2.6)*Math.PI)*12*(t<TILT+.4?ramp(t,TILT,TILT+.4):1)}
 if(inR(t,SNAG-1.2,S('P24')+.2)){const u=easeIO(ramp(t,SNAG-1.2,SNAG-.6))*(1-easeIO(ramp(t,S('P24')-.3,S('P24')+.2)));y=lerp(y,860,u);k=lerp(k,.72,u);x=lerp(x,1060,u)}
 if(t>FALL){y+=Math.sin(t*25)*4;rot+=Math.sin(t*9)*3}
 return {x,y,k,rot}}
function locS(bt,lx,ly){const a=bt.rot*Math.PI/180;return [bt.x+(lx*Math.cos(a)-ly*Math.sin(a))*bt.k,bt.y+(lx*Math.sin(a)+ly*Math.cos(a))*bt.k]}
TRACK.SKY=function(k,t){const bt=BT(t);
 if(k==='B'||k==='N')return {scr:1,x:-999,y:-999,s:.1,vis:false};
 let [lx,ly]=BOFF[k];
 if(k==='P'&&t<PULLUP+1.1){const u=easeIO(ramp(t,PULLUP,PULLUP+1.1));const hang=[150+Math.sin(t*2.2)*10,330];lx=lerp(hang[0],BOFF.P[0],u);ly=lerp(hang[1],BOFF.P[1],u)-Math.sin(u*Math.PI)*60}
 if(k==='D'&&inR(t,PULLUP-.6,PULLUP+1.3)){lx=95;ly=-40}
 if(k==='D'&&inR(t,PIGEON,TILT+2.4)){lx=lerp(22,70,ramp(t,PIGEON,PIGEON+.6))}
 if(inR(t,TILT,TILT+2.6)&&k!=='C'){lx+=Math.sin(ramp(t,TILT,TILT+2.6)*Math.PI)*22-(t>S('P23')?ramp(t,S('P23'),S('P23')+.8)*30:0)}
 if(k==='T'&&iS(t,'T14',0,1.2)){lx=lerp(-80,-35,ramp(t,S('T14'),S('T14')+.5))}
 if(k==='P'&&iS(t,'P20',0,8)){lx=lerp(118,70,ramp(t,S('P20'),S('P20')+.6))}
 if(k==='C'){const sw=inR(t,TILT,TILT+3.5)?Math.sin((t-TILT)*4)*16*(1-ramp(t,TILT,TILT+3.5)):Math.sin(t*1.2)*3;lx+=sw}
 const [x,y]=locS(bt,lx,ly);return {scr:1,x,y,s:bt.k*SKS,z:k==='C'?bt.k*SKS*.98:bt.k*SKS}};
TGT.LEVER=o=>{const bt=BT(TNOW);return locS(bt,0,-170)};TGT.ROPEB=o=>{const bt=BT(TNOW);return locS(bt,150,120)};TGT.ENV=o=>{const bt=BT(TNOW);return locS(bt,-60,-520)};
TGT.PIG=o=>[pigX(TNOW)-120,520];TGT.DOWN=o=>{const bt=BT(TNOW);return locS(bt,0,420)};TGT.CH1=o=>ch1Pos(TNOW);
function pigX(t){return t<PIGEON?2600:lerp(2600,1640,easeOut(ramp(t,PIGEON,PIGEON+2)))-Math.max(0,t-PIGEON-2)*30}
function ch1Pos(t){const bt=BT(t);const top=locS(bt,BOFF.P[0]+40,-250);if(t<DROP+.2)return [top[0]+200,1500];const u=easeOut(ramp(t,DROP+.2,DROP+1.0));return [lerp(top[0]+200,top[0]+130,u),lerp(1500,top[1]-10,u)+Math.max(0,t-DROP-2.5)*60+(t>DROP2?ramp(t,DROP2,DROP2+.6)*-400:0)]}
LOOKS.SKY=(k,t,o)=>{if(k==='P'&&t<PULLUP)return iS(t,'P11')?'T':(iS(t,'P12')?'T':'T');if(k!=='P'&&t<PULLUP+1.1)return 'P';
 if(inR(t,BURN-.2,BURN+2.2))return k==='T'?'LEVER':'ENV';if(inR(t,DROP+.6,S('P17'))&&k!=='C')return k==='P'?'CH1':'P';
 if(inR(t,CALM,CALM+3.8)&&k!=='C')return [600,700];if(inR(t,PIGEON,TILT+.4)&&k!=='C')return 'PIG';if(inR(t,SNAG-.3,S('P25'))&&k!=='C')return 'ENV';if(t>FALL&&k!=='C')return 'DOWN';return null};
ACTP.SKY=(t,c,o)=>{if(t<PULLUP+1.1){c.H={m:'hang'};c.rot=Math.sin(t*2.2)*7;c.closed='flat';c.brow=6;if(iS(t,'P12')){c.brow=-8;c.lid=.3}}
 if(iS(t,'P13'))c.H={m:'cup'};if(inR(t,BURN-.4,BURN+.3)){c.wide=true;c.H={m:'point',tg:'LEVER',len:150}}if(inR(t,BURN+.3,E('P16'))){c.wide=true;c.closed='flat';c.H={m:'head'}}
 if(inR(t,DROP,DROP+1.0)){c.wide=true;c.closed='flat';c.H={m:'up'}}if(inR(t,DROP+1.0,E('P17'))){c.eyes='blink';c.rot=-10*Math.exp(-(t-DROP-1)*2);c.H={m:'head'};c.closed='sad';if(t>DROP+1.5)c.eyes='open';c.lid=.4}
 if(inR(t,DROP2,DROP2+1.4)){c.wide=true;c.closed='flat'}if(iS(t,'P19'))c.brow=10;if(iS(t,'P20',0,3.2))c.H={m:'pull'};
 if(inR(t,CALM,CALM+4.4)){c.closed='smile';c.lid=.2}if(iS(t,'P21')){c.closed='smile';c.lid=.25}
 if(iS(t,'P23')){c.wide=true;c.H={m:'wave'}}if(inR(t,TILT,TILT+.6)){c.wide=true;c.closed='flat'}
 if(inR(t,SNAG,E('P26'))){c.wide=true;c.closed='flat';c.brow=10}if(t>FALL){c.H={m:'up'};c.wide=true}};
ACTT.SKY=(t,c,o)=>{if(iS(t,'T11')){c.wide=true;c.closed='smile';c.H={m:'cup'}}if(inR(t,S('T12')-.2,PULLUP+1.1)){c.H={m:'pull'};c.closed='flat'}
 if(iS(t,'T14',0,.6)){c.H={m:'point',tg:'LEVER',len:140}}if(inR(t,BURN-.3,BURN+.4))c.H={m:'pull'};if(iS(t,'T15')){c.wide=true;c.H={m:'wave2'}}
 if(iS(t,'T16')){c.closed='flat';c.H={m:'pull'};c.brow=-6}if(inR(t,DROP,DROP+1.2)){c.wide=true;c.closed='flat';c.H={m:'up'}}
 if(iS(t,'T17')){c.H={m:'shrug'}}if(iS(t,'T18')){c.closed='smile';c.wide=true}if(inR(t,DROP2,DROP2+1.4)){c.wide=true;c.closed='flat';c.H={m:'up'}}
 if(inR(t,CALM,E('T20'))){c.closed='smile';c.lid=.15;c.H={m:'cup'}}if(inR(t,TILT,TILT+1)){c.wide=true;c.H={m:'up'};c.closed='flat'}
 if(iS(t,'T23')){c.H={m:'point',tg:'CAT',len:200}}if(inR(t,SNAG,E('P25'))){c.wide=true;c.closed='flat'}if(t>FALL){c.H={m:'up'};c.wide=true;c.closed='flat'}};
ACTD.SKY=(t,d,o)=>{if(inR(t,PULLUP-.6,PULLUP+1.3)){d.mouth='w';d.rot=-14;d.yaw=.4}
 if(inR(t,PIGEON+.3,TILT+.5)){d.mouth=Math.floor(t*6)%2?'O':'w';d.earL=-28;d.earR=28;d.tail=Math.sin(t*22)*30;d.yaw=.45;d.rot=8}
 if(inR(t,DROP,DROP+1.2)||inR(t,DROP2,DROP2+1)||t>FALL){d.mouth='O';d.earL=-30;d.earR=30}};
ACTC.SKY=(t,c,o)=>{c.eyes='closed';c.tilt=inR(t,TILT,TILT+3.5)?Math.sin((t-TILT)*4)*10:0};
SHOTS.SKY=[[0,{cx:960,cy:500,s:1.25},0]];
/* gökyüzü arka planı (ekran uzayı, düzgün kayma: paralaks yok) */
function skyBack(t,mode){const sunset=mode==='sunset';let h='';const a=mode==='sunset'?ALT2(t):ALT(t);const dx=-(t*24)%2400;const gy=820+a*.9;
 h+=`<rect x="-100" y="-100" width="2120" height="1300" fill="${lg(sunset?'#4A2E7A':'#5FA8F0',sunset?'#FF9A5A':'#CDEBFF')}"/>`;
 h+=sun(sunset?1500:300,sunset?gy-120:200,sunset?110:80,t);
 if(sunset)h+=erciyes(1450,gy-60,1.3);
 const lay=(f)=>{let g='';for(const off of [0,2400])g+=`<g transform="translate(${dx+off} 0)">${f()}</g>`;return g};
 h+=lay(()=>ridge(gy-180,70,3,sunset?'#B07888':'#D8B0A8',sunset?'#8A5870':'#C09088',-200,2600,false));
 h+=lay(()=>{let g=ridge(gy-110,80,7,sunset?'#E8A888':'#F3D2B4',sunset?'#C07858':'#DDA882',-200,2600);for(let i=0;i<16;i++)g+=chimney(i*160+hsh(i)*60,gy-80+hsh(i*3)*20,140+hsh(i*7)*120,80+hsh(i*5)*40,i+11,{doors:hsh(i)>.5});
  g+=castleRock(700,gy-70,.5,t);for(let i=0;i<26;i++)g+=poplar(i*100+hsh(i*9)*50,gy-40,70+hsh(i)*40);
  g+=`<rect x="-200" y="${gy-40}" width="2800" height="900" fill="${lg(sunset?'#C08858':'#E8C292',sunset?'#8A5A38':'#C9925E')}"/>`;
  for(let r=0;r<6;r++)for(let i=0;i<14;i++){const x=i*180+(r%2)*90,y=gy-10+r*70;g+=hsh(i*r+3)>.45?apricot(x,y+30,.5+r*.08):`<path d="M${x-60} ${y+20} h120" stroke="#6E9A3A" stroke-width="${6+r}" stroke-dasharray="14 10"/>`}
  for(let i=0;i<7;i++)g+=chimney(i*380+120,gy+260+hsh(i)*80,380+hsh(i*3)*220,200+hsh(i*7)*80,i+31);return g});
 /* uzak balonlar */
 for(const b of FARB){const x=((b.x+dx*.0+t*b.v*3)%2300+2300)%2300-200,y=b.y*1.6+a*.25+Math.sin(t*(.35+b.s*.3)+b.x*.013)*14+(sunset?220:0);h+=farBalloon(x,y,b.s*1.2,b.c[0],b.c[1],Math.sin(t+b.x)>.5?1:0,t)}
 for(let i=0;i<5;i++){const x=((i*520-t*30)%2600+2600)%2600-300,y=150+i*90+a*.6-((t*8)%30);h+=cloud2(x,y,1.1+(i%2)*.5)}
 return h}
function ALT2(t){/* dönüş uçuşu */return 300-ramp(t,EV.LAND-3,EV.LAND)*900}
/* yakın engeller: çarpılan peri bacası, güvercinlik, sivri baca */
function skyNear(t){let h='';const bt=BT(t);
 if(inR(t,DROP+.2,CALM)){const [x,y]=ch1Pos(t);h+=chimney(x,y+900,900,420,41)}
 if(inR(t,DROP2,CALM)){const b=locS(bt,-150,0);const yy=lerp(1500,b[1]+30,easeOut(ramp(t,DROP2,DROP2+.6)))-ramp(t,DROP2+1.5,CALM)*300;h+=chimney(b[0]-60,yy+700,700,520,43)}
 if(inR(t,PIGEON,SNAG)){h+=pigeonRock(pigX(t),1250,2.1);for(let i=0;i<7;i++){const k=((t-PIGEON-.4)*.5+i*.13);if(k<0||k>1.4)continue;const x=pigX(t)-200-k*900+Math.sin(i*3)*80,y=700-k*400+Math.sin(k*20+i)*14;const w=Math.sin(t*22+i)*20;h+=`<g transform="translate(${x} ${y})"><path d="M-22 0 Q-10 ${-14-w} 0 0 Q10 ${-14+w} 22 0" stroke="${INK}" stroke-width="4" fill="#E8EEF2"/><ellipse rx="10" ry="7" fill="#C9CED8" stroke="${INK}" stroke-width="3"/></g>`}}
 if(inR(t,SNAG-1.3,FALL+1)){const tip=locS(bt,-260,-560);const u=easeOut(ramp(t,SNAG-1.3,SNAG));h+=chimney(tip[0]-40+(1-u)*-300,tip[1]+1400,1400,330,47,{cap:'#6A4A3A'})}
 return h}
/* balon (ekran uzayı): arka (zarf + sepet arkası) ve ön (sepet önü) */
function skyBalloon(t,front,pot){const bt=BT(t);const tr=`translate(${f1(bt.x)} ${f1(bt.y)}) rotate(${f1(bt.rot)}) scale(${bt.k.toFixed(4)})`;
 if(!front){const df=t>SNAG?Math.min(.75,ramp(t,SNAG,FALL+2.5)*.75):0;const fl=inR(t,BURN-.1,BURN+1.8)?1:(inR(t,S('P20')+.6,S('P20')+1.4)?.5:0);
  let g=balloonSVG({R:300,bw:390,bh:90,cols:['#E8413C','#FFD23F','#1F3A6E'],flame:fl,deflate:df,noBasket:true},t);
  if(t<PULLUP+1.1)g+=`<path d="M150 0 Q${150+Math.sin(t*2.2)*10} 160 ${150+Math.sin(t*2.2)*10} 330" stroke="#8A6A3A" stroke-width="7" fill="none"/>`;
  g+=`<path d="M-195 -90 L195 -90 L187 0 L-187 0Z" fill="#7A4A22" stroke="${INK}" stroke-width="7"/>`;
  /* kum torbası (Mırmır'ın yatağı) */
  const sw=inR(t,TILT,TILT+3.5)?Math.sin((t-TILT)*4)*16*(1-ramp(t,TILT,TILT+3.5)):Math.sin(t*1.2)*3;g+=`<path d="M-195 -80 L${-238+sw} -48" stroke="${INK}" stroke-width="5"/><ellipse cx="${-238+sw}" cy="-30" rx="44" ry="34" fill="${lg('#E8D8B0','#BFA878')}" stroke="${INK}" stroke-width="6"/><path d="M${-252+sw} -58 q14 -10 28 0" stroke="${INK}" stroke-width="4" fill="none"/>`;
  return `<g transform="${tr}">${g}</g>`}
 let g=basketSVG(390,90)+`<g transform="translate(189 -80)"><path d="M0 0 V70" stroke="${INK}" stroke-width="5"/><g transform="translate(0 2) scale(.9)">${flagTR(70,.5,t)}</g></g>`;
 if(t<PULLUP+1.1&&false)g+='';return `<g transform="${tr}">${g}</g>`}
BACKS.SKY=t=>skyBack(t,'dawn')+skyNear(t);
ITEMS.SKY=(t,o)=>{const bt=BT(t);const ks=bt.k*SKS;return [[ks-.01,skyBalloon(t,false)],[ks+.02,skyBalloon(t,true)]]};
/* ---------- DÖNÜŞ UÇUŞU (küp-balon, gün batımı) ---------- */
const FLY=EV.FLY,STEER1=EV.STEER1,STEER2=EV.STEER2,LANDE=EV.LAND;
function BT2(t){let x=960,y=1075,k=.92,rot=Math.sin(t*1.3)*2;x+=-easeIO(ramp(t,STEER1,STEER1+1.2))*160+easeIO(ramp(t,STEER2,STEER2+1.2))*220;rot+=(inR(t,STEER1,STEER1+1.2)?-6:0)+(inR(t,STEER2,STEER2+1.2)?7:0);
 if(t<FLY+1.6){y=lerp(1900,1075,easeOut(ramp(t,FLY,FLY+1.6)))}y+=Math.sin(t*1.1)*8;return {x,y,k,rot}}
/* geniş ağızlı dev küp: ağız ±230, yükseklik 345 (yerel). P/T içeride, ayakları ağzın 80 altında; Fıstık ve Mırmır kenarda oturur; Dino ortadan bakar; Bıdık pervaneyle yanında uçar */
const CHK=1.02,FRIM=-345;
const POFF={P:[132,-318],T:[-132,-318],N:[0,-336],D:[-262,FRIM+6],C:[262,FRIM+6],B:[490,-520]};
TRACK.FLY=function(k,t){const bt=BT2(t);let [lx,ly]=POFF[k];if(k==='B'){ly+=Math.sin(t*2.2)*14;lx+=Math.sin(t*.9)*10}
 const [x,y]=locS(bt,lx,ly);const ks=bt.k*SKS*.95;const z=k==='D'||k==='C'||k==='B'?ks+.03:(k==='N'?ks+.004:ks+.006);return {scr:1,x,y,s:bt.k*SKS*.95*CHK*(k==='N'?.95:1),z}};
TGT.ERC=o=>[1450,560];TGT.FIELDB=o=>[700,1000];TGT.COMP=o=>headTop(o,'B');
LOOKS.FLY=(k,t,o)=>{if(iS(t,'T64')&&k!=='C')return 'ERC';if(iS(t,'T66')||iS(t,'P67'))return 'FIELDB';if(inR(t,STEER1,STEER1+1)||inR(t,STEER2,STEER2+1))return k==='N'?'CAM':'N';return null};
ACTP.FLY=(t,c,o)=>{if(iS(t,'P64')){c.brow=6;c.H={m:'shrug'}}if(iS(t,'P65')||iS(t,'P66')){c.H={m:'point',tg:'N',len:160}}if(iS(t,'P67')){c.lid=.45;c.closed='flat';c.brow=-6}};
ACTT.FLY=(t,c,o)=>{if(t<FLY+2){c.wide=true;c.H={m:'wave2'};c.closed='smile'}if(iS(t,'T64')){c.wide=true;c.H={m:'point',tg:'ERC',len:200};c.closed='flat'}if(iS(t,'T65')){c.closed='smile';c.H={m:'cup'}}if(iS(t,'T66')){c.wide=true;c.H={m:'wave2'}}};
ACTB.FLY=(t,b,o)=>{if(iS(t,'B20'))b.hands=[[-150,-300,-150],[210,-330,150]]};
ACTN.FLY=(t,n,o)=>{for(const a of [STEER1,STEER2])if(inR(t,a-.5,a+.5)){n.mouth='open';n.eyes=t<a?'happy':'open';n.rot=t<a?-8:10}};
ACTC.FLY=(t,c,o)=>{c.eyes='closed'};
ACTD.FLY=(t,d,o)=>{d.mouth='pant'};
SHOTS.FLY=[[0,{cx:960,cy:540,s:1},0],[EV.FLY+2.4,{cx:960,cy:680,s:1.3},1.0],[EV.LAND-3.2,{cx:960,cy:540,s:1},1.2]];
function flyPot(front){const W=290,H=345,c1=shade('#C2693E',.15),c2=shade('#C2693E',-.22);
 if(!front)return `<ellipse cx="0" cy="${-H}" rx="${W}" ry="30" fill="#5A2A12" stroke="${INK}" stroke-width="9"/><ellipse cx="0" cy="${-H+6}" rx="${W-20}" ry="20" fill="#3A1A0A"/>`;
 return `<path d="M${-W} ${-H} C${-W-80} ${-H+90} ${-W-90} ${-H+230} ${-W+40} ${-20} C${-W+90} 6 ${W-90} 6 ${W-40} -20 C${W+90} ${-H+230} ${W+80} ${-H+90} ${W} ${-H} C${W*.55} ${-H+34} ${-W*.55} ${-H+34} ${-W} ${-H}Z" fill="${lg(c1,c2,0)}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M${-W} ${-H} C${-W*.55} ${-H+34} ${W*.55} ${-H+34} ${W} ${-H}" fill="none" stroke="${shade('#C2693E',.3)}" stroke-width="16" stroke-linecap="round"/><path d="M${-W} ${-H} C${-W*.55} ${-H+34} ${W*.55} ${-H+34} ${W} ${-H}" fill="none" stroke="${INK}" stroke-width="5"/>
 <path d="M${-W-40} ${-H+60} C${-W*.5} ${-H+100} ${W*.5} ${-H+100} ${W+40} ${-H+60}" fill="none" stroke="#8A6A3A" stroke-width="12"/><path d="M${-W-40} ${-H+60} C${-W*.5} ${-H+100} ${W*.5} ${-H+100} ${W+40} ${-H+60}" fill="none" stroke="#C9A26A" stroke-width="5" stroke-dasharray="14 10"/>
 <path d="M${-W-60} ${-H+170} Q0 ${-H+215} ${W+60} ${-H+170}" stroke="#F4E6D0" stroke-width="12" fill="none"/>${[...Array(11)].map((_,i)=>`<path d="M${-W-20+i*46} ${-H+195+Math.abs(i-5)*-3} l14 -24 l14 24" stroke="#F4E6D0" stroke-width="7" fill="none"/>`).join('')}
 <path d="M${-W-30} ${-H+120} C${-W-50} ${-H+200} ${-W-20} ${-H+270} ${-W+30} ${-H+300}" stroke="#FFF" stroke-width="18" fill="none" opacity=".3" stroke-linecap="round"/>`}
function potBalloon(t,front){const bt=BT2(t);const tr=`translate(${f1(bt.x)} ${f1(bt.y)}) rotate(${f1(bt.rot)}) scale(${bt.k.toFixed(4)})`;
 if(front){/* halatlar ön tarafta, küpün ağız kenarındaki ip bileziğine bağlanır */
  const rp=[-1,1].map(s=>`<path d="M${s*250} -600 Q${s*296} -470 ${s*302} ${FRIM+70}" stroke="${INK}" stroke-width="11" fill="none"/><path d="M${s*250} -600 Q${s*296} -470 ${s*302} ${FRIM+70}" stroke="#C9A26A" stroke-width="5" fill="none"/><circle cx="${s*302}" cy="${FRIM+70}" r="10" fill="#8A6A3A" stroke="${INK}" stroke-width="4"/>`).join('');
  return `<g transform="${tr}">${flyPot(true)}${rp}</g>`}
 const e=balloonEnv({R:290,cols:['#E8413C','#FFD23F','#1F3A6E'],ropeY:510});
 let g=e.svg;
 g+=`<g transform="translate(-50 -960) rotate(-8)"><rect x="-60" y="-35" width="120" height="70" rx="12" fill="#C2693E" stroke="${INK}" stroke-width="6"/><path d="M-50 -25 L50 25 M-50 25 L50 -25" stroke="#E8E0D0" stroke-width="10"/></g>`;
 /* arka halatlar (zarfın arkasından küpün arka kenarına) */
 g+=[-1,1].map(s=>`<path d="M${s*215} -600 L${s*262} ${FRIM-24}" stroke="${shade(INK,.25)}" stroke-width="7"/>`).join('');
 g+=flyPot(false);
 return `<g transform="${tr}">${g}</g>`}
BACKS.FLY=t=>skyBack(t,'sunset')+(t>EV.LAND-3?`<g transform="translate(0 ${lerp(600,0,easeOut(ramp(t,EV.LAND-3,EV.LAND)))})">${(()=>{let g='';for(const b of FARB.slice(0,6))g+=farBalloon(b.x,900,.4,b.c[0],b.c[1],0,t);return g})()}</g>`:'');
ITEMS.FLY=(t,o)=>{const bt=BT2(t);const ks=bt.k*SKS*.95;return [[ks-.01,potBalloon(t,false)],[ks+.02,potBalloon(t,true)]]};

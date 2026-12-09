/* ===================== BONUS: MIRMIR'IN BLOK MACERASI (diyalogsuz mini oyun) ===================== */
const BV=300,BX0=0,BSEG=1000,BTYPES=['fish','enemy','pit','bang','stairs','enemy','fish','pit','bang','enemy2'];
const BLEN=Math.floor((T_BEND-T_BPLAY-6)*BV/BSEG);
const BEND_X=BX0+600+BLEN*BSEG+600;
const SEGS=[];for(let s=0;s<BLEN;s++)SEGS.push({X0:BX0+600+s*BSEG,ty:BTYPES[s%BTYPES.length]});
function bCatX(t){return Math.min(BEND_X-200,BX0+(t-T_BPLAY)*BV)}
function groundH(X){for(const g of SEGS){if(g.ty==='pit'&&X>g.X0+320&&X<g.X0+620)return -9999;if(g.ty==='stairs'){const d=X-g.X0;if(d>200&&d<800){const st=Math.min(3,Math.floor((d-200)/120)+1,Math.floor((800-d)/120)+1);return Math.max(0,st)*120}}}return 0}
/* zıplamalar: [kalkışX, inişX, yükseklik, tür] */
const JUMPS=[];for(const g of SEGS){const X=g.X0;
 if(g.ty==='fish')JUMPS.push([X+150,X+600,300,'f']);
 if(g.ty==='enemy'||g.ty==='enemy2'){JUMPS.push([X+380,X+600,220,'e']);JUMPS.push([X+600,X+900,200,'b'])}
 if(g.ty==='pit')JUMPS.push([X+180,X+760,260,'p']);
 if(g.ty==='bang')JUMPS.push([X+400,X+620,250,'h']);
 if(g.ty==='stairs'){for(let i=0;i<3;i++)JUMPS.push([X+140+i*120,X+260+i*120,140,'s']);for(let i=0;i<3;i++)JUMPS.push([X+500+i*120,X+620+i*120,90,'s'])}}
function bCatY(X){for(const j of JUMPS)if(X>=j[0]&&X<j[1]){const u=(X-j[0])/(j[1]-j[0]);const h0=Math.max(0,groundH(j[0]-1)),h1=Math.max(0,groundH(j[1]+1));let top=j[2];if(j[3]==='h')top=Math.min(top,360-240+(u<.5?0:0));return lerp(h0,h1,u)+Math.sin(u*Math.PI)*top}return Math.max(0,groundH(X))}
function stomped(g,X){return (g.ty==='enemy'||g.ty==='enemy2')&&X>=g.X0+600}
function bonusScene(t){const X=bCatX(t),Y=bCatY(X);const done=X>=BEND_X-220;
 C2={x:X+380,y:-40,k:.82,rot:0};
 const A={C:A2(X,Y,1.15,{air:Y>groundH(X)+5,gyY:Math.max(0,groundH(X))})};
 let bg=sky('#7CC8FF','#D8F2FF');
 for(let i=0;i<10;i++){const x=((i*480-C2.x*.15)%4800+4800)%4800-400;bg+=pixCloud(x,80+RND2(i)*200,1.2+RND2(i+3))}
 for(let i=0;i<30;i++){const Xh=i*1100-600;if(Math.abs(Xh-C2.x)>5000)continue;bg+=hill3(Xh,2400,2+Math.floor(RND2(i)*3),i%2?'#5FCB6E':'#4FB85A',170)}
 /* zemin blokları (voxel) */
 const x0=Math.floor((C2.x-1700)/120)*120,x1=C2.x+1700;
 const pits=SEGS.filter(g=>g.ty==='pit').map(g=>[g.X0+320,g.X0+620]);
 syncCAM();for(const [a,b] of pits)if(b>x0&&a<x1)bg+=`<polygon points="${_pp([[a,0,-320],[b,0,-320],[b,0,1100],[a,0,1100]])}" fill="#2A1E14"/>`;
 bg+=slab3(x0-600,x1+600,-320,1100,'#5FCB6E','#8A5A3A',pits,120,260,'#4FB85A');
 const BX=[];
 for(let Xb=x0;Xb<x1;Xb+=120){const h=groundH(Xb+60);if(h<=0)continue;for(let y=0;y<h;y+=120)BX.push([Xb,y,-150,120,120,300,y+120>=h?'#8A5A3A':'#7A4C30',y+120>=h?'#5FCB6E':null])}
 for(let i=0;i<BLEN;i+=2){const Xt=SEGS[i].X0+60;if(Xt<x0-200||Xt>x1)continue;for(let q=0;q<3;q++)BX.push([Xt,q*120,380,120,120,120,'#8A5A3A']);for(let a=-1;a<=1;a++)for(let b=0;b<2;b++)for(let c=-1;c<=1;c++)BX.push([Xt+a*120,360+b*120,380+c*120,120,120,120,'#3DA34B','#6FD67B'])}
 BX.sort((p,q)=>(q[2]-p[2])||(Math.abs(q[0]+60-CAM.x)-Math.abs(p[0]+60-CAM.x))||(p[1]-q[1]));for(const b of BX)bg+=box3(...b);
 let fish=0,score=0;let items=[],fg='';
 for(const g of SEGS){if(g.X0>x1+400||g.X0<x0-1200){if(g.X0<X){if(g.ty==='fish')fish+=5;if(g.ty==='bang')fish+=1;if(stomped(g,X))score+=100}continue}
  if(g.ty==='fish')for(let i=0;i<5;i++){const fx=g.X0+250+i*70,fy=200+Math.sin(i/4*Math.PI)*140;const got=X>fx;if(got)fish++;if(!got||X-fx<120){const up=got?(X-fx)*2:0;const [x,y]=S2(fx,fy+up);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})" opacity="${got?1-(X-fx)/120:1}"><path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-4" r="4" fill="${INK}"/></g>`}}
  if(g.ty==='bang'){const hit=X>=g.X0+510;if(hit)fish++;const bb=inR(X,g.X0+510,g.X0+560)?20:0;bg+=box3(g.X0+450,360+bb,-60,120,120,120,hit?'#A86E3C':'#FFD23F');if(!hit){const [x,y]=S2(g.X0+510,420);bg+=`<text x="${x}" y="${y+30*C2.k}" font-size="${80*C2.k}" text-anchor="middle" fill="#E8413C" font-weight="bold">!</text>`}else if(X-g.X0-510<200){const [x,y]=S2(g.X0+510,520+(X-g.X0-510)*1.5);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="${INK}" stroke-width="5"/></g>`}}
  if(g.ty==='enemy'||g.ty==='enemy2'){const ex=g.X0+600+(g.ty==='enemy2'?Math.sin(t*2)*40:0);const st=stomped(g,X);if(st)score+=100;const flat=st?Math.min(1,(X-g.X0-600)/60):0;const gone=st&&X-g.X0-600>260;if(!gone){const [x,y]=S2(ex,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k} ${C2.k*(1-flat*.75)})"><rect x="-60" y="-120" width="120" height="120" rx="10" fill="#B07A4E" stroke="${INK}" stroke-width="7"/><rect x="-60" y="-120" width="120" height="30" fill="#8A5A3A"/><path d="M-36 -70 l22 10 M36 -70 l-22 10" stroke="${INK}" stroke-width="8"/><circle cx="-22" cy="-52" r="8" fill="${INK}"/><circle cx="22" cy="-52" r="8" fill="${INK}"/><path d="M-20 -22 q20 -14 40 0" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-50" y="0" width="34" height="${st?0:20+Math.abs(Math.sin(t*8))*8}" fill="${INK}"/><rect x="16" y="0" width="34" height="${st?0:20+Math.abs(Math.cos(t*8))*8}" fill="${INK}"/></g>`;if(st&&X-g.X0-600<220)fg+=word(x,y-200*C2.k,'+100',(X-g.X0-600)/220,'#FFFFFF',0,60)}}}
 /* bitiş kulesi + bayrak */for(let q=0;q<5;q++)bg+=box3(BEND_X-180,q*120,0,360,120,300,q%2?'#9AA6BE':'#C9CED8');{const [x,y]=S2(BEND_X,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-180 -600 h60 v-60 h60 v60 h60 v-60 h60 v60 h60 v-60 h60 v60" fill="#C9CED8" stroke="${INK}" stroke-width="6"/><rect x="-6" y="-1000" width="12" height="340" fill="#EDEFF5" stroke="${INK}" stroke-width="4"/><path d="M6 -1000 l150 50 l-150 50Z" fill="#FF8FC0" stroke="${INK}" stroke-width="5"/><path d="M50 -965 q20 -10 30 6" fill="none" stroke="${INK}" stroke-width="5"/></g>`}
 /* evcil canavar (küçük) */{const mx=X-300,my=Math.max(0,groundH(mx))+Math.abs(Math.sin(t*6))*40;const [x,y]=S2(mx,my);items.push([A.C.s-.01,`<g transform="translate(${x} ${y}) scale(${C2.k*.32})">${monSVG(t,{cute:1})}</g>`])}
 if(done){for(let i=0;i<6;i++){const tt=(t*1.3+i/6)%1;const cx=500+RND2(i)*900,cy=250+RND2(i+3)*250;for(let k=0;k<10;k++){const a=k/10*6.283;fg+=`<circle cx="${cx+Math.cos(a)*tt*160}" cy="${cy+Math.sin(a)*tt*160+tt*tt*60}" r="8" fill="${['#FFD23F','#FF8FC0','#5FE3CF','#C9A8FF'][(i+k)%4]}" opacity="${1-tt}"/>`}}}
 const act={C:{pose:'sit',look:'CAM',eyes:Y>5?'open':'happy',lid:0,mouth:Y>5?'open':'w',tailF:8}};
 const hud=`<g font-family="monospace" font-weight="bold"><rect x="40" y="30" width="300" height="70" rx="16" fill="#1B1B26" opacity=".8"/><path transform="translate(90 65)" d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="#FFF" stroke-width="3"/><text x="160" y="80" font-size="44" fill="#FFF">x ${fish}</text><rect x="1500" y="30" width="380" height="70" rx="16" fill="#1B1B26" opacity=".8"/><text x="1530" y="80" font-size="40" fill="#FFD23F">PUAN ${String(score*1+fish*10).padStart(5,'0')}</text></g>`;
 return {A,act,bg,mode:'2d',items,fg:o=>fg,hud:done?hud+word(960,330,'SEVİYE TAMAMLANDI!',Math.min(.5,(t-(T_BPLAY+(BEND_X-220-BX0)/BV))/4),'#FFD23F',0,110):hud,TG:{}}}

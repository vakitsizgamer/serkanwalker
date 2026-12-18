/* ===================== SİNEMA (renkli salon, yakın kadraj, kenar ışığı yok) ===================== */
let TNOW=0,POSC=null;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const GY=1500,SEATY=95;
const gsOf=z=>Math.min(1765,1650+(z-1)*170);
const PS_=.9,TS_=.74;
/* ---------- yerleşim ---------- */
const XB=250,XC=470,XP=820,XT=1200,XK=1480,XN=1760;
/* ---------- zaman ---------- */
const HOOKE=1.2,REWE=1.8;
const DIM=[E('P1')-.4,E('P1')+.6];
const KOVA=S('T1')+.1;
const EATS=[0,1,2].map(i=>S('T2')+.15+i*.85);
const FPOP=E('T2')+.45;
const GLS=[S('B1')+.9,S('B1')+1.5];
const CATJ=[E('T3')+.25,E('T3')+1.0];
const SCR=[E('P4')+.15,S('B2')+.45];const MONST=SCR[0]+.45;
const ROAR=E('B2')+.15,BURST=ROAR+.35,RAIN=[BURST,BURST+2.6],CATOFF=[BURST+.05,BURST+.7];
const LIGHTS=E('P5')+.6;
const STUFF=S('T4')+.1;
/* ---------- yörüngeler ---------- */
function track(k,t){let x=0,y=SEATY;
 if(k==='P'){x=XP;if(inR(t,BURST,BURST+.4))y+=Math.sin(ramp(t,BURST,BURST+.4)*Math.PI)*50}
 if(k==='T'){x=XT;if(inR(t,S('T1')-.05,S('T1')+.35))y+=Math.sin(ramp(t,S('T1')-.05,S('T1')+.35)*Math.PI)*40;if(inR(t,BURST,BURST+.4))y+=Math.sin(ramp(t,BURST,BURST+.4)*Math.PI)*60}
 if(k==='B'){x=XB;if(inR(t,S('B2')-.1,S('B2')+.3))y+=Math.sin(ramp(t,S('B2')-.1,S('B2')+.3)*Math.PI)*40}
 if(k==='N'){x=XN;if(inR(t,ROAR-.2,ROAR+.6))y+=Math.sin(ramp(t,ROAR-.2,ROAR+.6)*Math.PI)*90}
 if(k==='D'){x=XK;y=SEATY+40;if(t>=FPOP)y=SEATY+40+lerp(0,330,back(ramp(t,FPOP,FPOP+.35)));
  if(inR(t,BURST,BURST+1.0)){const u=ramp(t,BURST,BURST+1.0);y=SEATY+230+Math.sin(u*Math.PI)*360}}
 if(k==='C'){x=XC;y=SEATY;
  if(inR(t,CATJ[0],CATJ[1])){const u=ramp(t,CATJ[0],CATJ[1]);x=lerp(XC,XP,u);y=lerp(SEATY,SEATY+262,u)+Math.sin(u*Math.PI)*200}
  if(t>=CATJ[1]){x=XP;y=SEATY+262}
  if(t>=CATOFF[0]){const u=ramp(t,CATOFF[0],CATOFF[1]);x=lerp(XP,XC,u);y=lerp(SEATY+262,SEATY,u)+Math.sin(u*Math.PI)*260}}
 return {x,y,walk:0}}
/* ---------- kamera ---------- */
const SH=[[0,1000,.95],[REWE,1000,1.45],[S('T1')-.1,1330,1.6],[S('P2')-.1,795,1.9],[S('T2')-.15,1330,1.6],[E('T2')+.3,1000,1.45],[FPOP-.15,1330,1.6],[S('P3')+.3,1150,1.12],
 [S('B1')-.15,560,1.3],[S('T3')-.15,1330,1.6],[CATJ[0]-.1,795,1.9],[SCR[1],560,1.3],[ROAR-.25,1660,1.6],[BURST+.2,1010,.95],[S('P5')+.6,795,1.9],[LIGHTS-.2,1000,1.05],[S('P6')-.1,795,1.9],[S('T4')-.15,1330,1.6]];
function cam0(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],p=SH[Math.max(0,i-1)];
 const k=i===0?1:easeIO(clamp((t-a[0])/.45));let x=lerp(p[1],a[1],k),z=lerp(p[2],a[2],k);
 const hold=SH[i+1]?SH[i+1][0]-a[0]:3;z*=1+.025*clamp((t-a[0]-.45)/Math.max(1,hold));return {x,z}}
function shake(t){let s=0;s+=B(t,ROAR,14,40,5);s+=B(t,BURST,24,40,5);for(const e of EATS)s+=B(t,e+.4,5,50,9);return s}
function cam(t){const c=cam0(t);const s=shake(t);return {x:c.x+Math.sin(t*61)*s,z:c.z,gs:gsOf(c.z)+Math.cos(t*53)*s}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,c.gs-yw*c.z]}
const BASE={P:.66,T:.55,B:.6,D:.4,N:.55,C:.42};
function POS(t){const c=cam(t);const o={t};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);const p=scr(w.x,w.y,t);o[k]={x:p[0],y:p[1],b:p,s:c.z,gy:c.gs,air:true,walk:0,vis:p[0]>-350&&p[0]<1430}}
 return o}
const WP={KOVA:[XK-40,SEATY+330],FST:[XK,SEATY+450],SCREEN:[1000,1400],POFI:[XP,SEATY+200]};
function faceOf(o,k){if(Array.isArray(k))return k;const t=o&&o.t!==undefined?o.t:TNOW;
 if(k==='CAM')return [540,900];if(WP[k])return scr(WP[k][0],WP[k][1],t);
 if(k==='TMOUTH'){const f=o.T;return [f.x+80*f.s,f.y-110*f.s]}
 if(k==='CATF'){const c=track('C',t);return scr(c.x,c.y+60,t)}
 const f=o[k];if(!f)return [540,1050];const h={P:430,T:310,B:330,D:180,N:200,C:120}[k]*BASE[k]/.6;return [f.x,f.y-h*.6*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(inR(t,ROAR-.1,BURST+1.2))return k==='N'?'SCREEN':'N';
 if(inR(t,S('T2'),FPOP+.3)&&k!=='T'&&k!=='D')return 'T';
 if(inR(t,FPOP,E('P3')+.3)&&k!=='D')return 'D';
 if(inR(t,CATJ[0],SCR[0])&&k==='T')return 'CATF';
 if(t<LIGHTS&&t>=DIM[1]&&!l)return 'SCREEN';
 if(k==='D')return t<BURST?'CAM':'T';
 if(k==='N')return t<ROAR?'SCREEN':'P';
 if(k==='T'&&t>=S('T5'))return 'CAM';
 if(k==='P'&&inR(t,S('P1'),E('P1')))return 'CAM';
 if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}
 return 'SCREEN'}
/* ---------- POFİ ---------- */
function PS(t,o){const f=o.P;const c={S:BASE.P*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.1};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false;const tg=faceOf(o,lookFor('P',t));
 if(inR(t,S('P1'),E('P1')))H={m:'salute'};
 if(inR(t,S('P2'),E('P2'))){H={m:'point',tg:'KOVA'};wide=true}
 if(inR(t,S('T2')+.2,E('T2')+.3)){H={m:'head'};closed='flat';brow=-6}
 if(inR(t,S('P3'),E('P3'))){H={m:'point',tg:'D'};wide=true}
 if(inR(t,CATJ[1],BURST)){H={m:'shrug'};closed='flat'}
 if(inR(t,ROAR,LIGHTS)){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,S('P5'),E('P5'))){H={m:'point',tg:'N'};brow=-8}
 if(t>=LIGHTS){closed='sad';brow=6;lid=.25;H={m:'rest'}}
 if(inR(t,S('P6'),E('P6')))H={m:'shrug'};
 if(t>=S('T4'))H={m:'hips'};
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:BASE.T*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:-.15,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(inR(t,S('T1'),E('T1')))H={m:'point',tg:'KOVA',len:200};
 if(inR(t,S('T2'),E('T2')+.2)){const ph=(t-S('T2'))%.85;H={m:'reach',tg:ph<.4?'KOVA':'TMOUTH'}}
 if(inR(t,S('T3'),E('T3')))H={m:'shrug'};
 if(inR(t,ROAR,LIGHTS)){wide=true;closed='flat';H={m:'up'}}
 if(t>=STUFF){c.sx=lerp(1,1.12,ramp(t,STUFF,STUFF+.4));c.sy=lerp(1,.95,ramp(t,STUFF,STUFF+.4))}
 if(inR(t,S('T4'),E('T4')))H={m:'hips'};
 if(t>=S('T5'))H={m:'wave'};
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
/* ---------- FISTIK / MIRMIR ---------- */
function DS(t,o){const f=o.D;const S_=BASE.D*f.s;const tg=faceOf(o,lookFor('D',t));const dx=tg[0]-f.x;const munch=t>=FPOP+.3&&t<BURST;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:inR(t,BURST,BURST+1)?ramp(t,BURST,BURST+1)*360:0,sy:1,yaw:clamp(dx/700,-1,1)*.4,tail:Math.sin(t*12)*24,earL:0,earR:0,eyes:munch&&Math.sin(t*2)>.5?'happy':'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth:munch?(Math.sin(t*16)>0?'O':'w'):'pant'}}
function CS(t,o){const f=o.C;const onHead=inR(t,CATJ[1],CATOFF[0]);const sleep=t<CATJ[0]-.4||t>=CATOFF[1]+1.5;const air=inR(t,CATJ[0],CATJ[1])||inR(t,CATOFF[0],CATOFF[1]);
 return {x:f.x,y:f.y,sc:BASE.C*f.s,pose:(sleep||onHead)?'loaf':'sit',yaw:0,tilt:air?Math.sin(t*10)*12:0,eyes:sleep?'closed':(onHead?'happy':'open'),look:[0,4],mouth:inR(t,CATOFF[0],CATOFF[1])?'meow':'w',tail:Math.sin(t*2)*18,crown:false,lid:0,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK ---------- */
function glassBox(){return `<g transform="translate(-30 -100)" stroke="${INK}" stroke-width="6"><rect x="-50" y="-40" width="120" height="70" rx="10" fill="#FFD23F"/><rect x="-36" y="-30" width="36" height="22" rx="8" fill="#FF4B5C" opacity=".85"/><rect x="18" y="-30" width="36" height="22" rx="8" fill="#3EC7F0" opacity=".85"/></g>`}
function BS(t,o){const f=o.B;const s=BASE.B*f.s;const tk=amp('B',t);
 const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];let look=[0,0];{const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-110,-100,-150],[60,-95,150]];let mouth='smile',worry=false,wide=false;
 if(inR(t,S('B1'),GLS[1]))hands=[[-110,-100,-150],[40,-200,150]];
 if(inR(t,S('B2'),BURST+1)){wide=true;mouth='wavy';worry=true}
 if(t>=LIGHTS){mouth='wavy'}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11&&!wide)eyes='blink'}
 const st={look,eyes,wide,brow:wide?-10:0,worry,amp:tk,mouth,prop:t*3,hands,sweat:inR(t,S('B2'),BURST),front:true,held:inR(t,S('B1')-.3,GLS[0])?glassBox():''};
 return {x:f.x,y:f.y,s,svg:bidikSVG(st)}}
function NS_(t,o){const f=o.N;const s=BASE.N*f.s;const r=inR(t,ROAR-.2,BURST+1.4);
 const tg=faceOf(o,lookFor('N',t));const st={eyes:t>=LIGHTS?'happy':'open',look:[clamp((tg[0]-f.x)/40,-9,9),r?-6:4],mouth:r?'open':'smile',flash:false,arm:r?-100:-30,tail:Math.sin(t*(r?14:6))*12,rot:r?Math.sin(t*20)*4:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- mısır ---------- */
function corn(x,y,s,r=0){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 4 Q-20 -10 -8 -14 Q-4 -24 6 -18 Q18 -20 16 -6 Q24 4 12 10 Q0 18 -14 4Z" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/><circle cx="3" cy="-3" r="5" fill="#FFD23F"/></g>`}
function kova(t,front){const K=INK;const x=XK,b=GY-SEATY;const k=easeOut(ramp(t,KOVA,KOVA+.3))*(t<BURST?1:1);if(t<KOVA)return '';
 const sc=back(clamp((t-KOVA)/.3));let h=`<g transform="translate(${x} ${b}) scale(${sc}) translate(${-x} ${-b})">`;
 if(!front){/* tepe: mısır dağı */const left=t<BURST?1:0;if(left)for(let i=0;i<22;i++){const a=RND2(i)*Math.PI;h+=corn(x-110+RND2(i+7)*220,b-340-Math.sin(a)*60-RND2(i+3)*30,1.5,RND2(i)*90)}
  return h+'</g>'}
 h+=`<g stroke="${K}" stroke-width="9" stroke-linejoin="round"><path d="M${x-125} ${b-330} L${x+125} ${b-330} L${x+90} ${b} L${x-90} ${b}Z" fill="#FFFFFF"/>`;
 for(let i=0;i<5;i++){const u0=i/5,u1=(i+.5)/5;h+=`<path d="M${lerp(x-125,x+125,u0)} ${b-330} L${lerp(x-125,x+125,u1)} ${b-330} L${lerp(x-90,x+90,u1)} ${b} L${lerp(x-90,x+90,u0)} ${b}Z" fill="#E8463A" stroke="none"/>`}
 h+=`<path d="M${x-125} ${b-330} L${x+125} ${b-330} L${x+90} ${b} L${x-90} ${b}Z" fill="none"/><ellipse cx="${x}" cy="${b-180}" rx="70" ry="44" fill="#FFD23F"/></g><text x="${x}" y="${b-164}" font-size="42" text-anchor="middle" fill="#E8463A" stroke="${K}" stroke-width="2">XXL</text>`;
 return h+'</g>'}
/* ---------- SET: renkli sinema salonu ---------- */
function seat(x,y,w,c1,c2){const K=INK;return `<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="${x-w/2}" y="${y-260}" width="${w}" height="250" rx="40" fill="${c1}"/><rect x="${x-w/2+24}" y="${y-236}" width="${w-48}" height="200" rx="30" fill="${c2}" stroke-width="5"/></g>`}
function room(t){const K=INK;let h='';const dim=ramp(t,DIM[0],DIM[1])*(1-ramp(t,LIGHTS,LIGHTS+.5));
 h+=`<rect x="-900" y="-1200" width="4200" height="${GY+1200}" fill="#7A2E5C"/>`;
 /* kadife perde duvar */
 for(let x=-900;x<3300;x+=80)h+=`<rect x="${x}" y="-1200" width="40" height="${GY+1200}" fill="#8E3A6C"/><path d="M${x+40} -1200 L${x+40} ${GY}" stroke="#5E1E46" stroke-width="6"/>`;
 /* tavan yıldız ışıkları */
 for(let i=0;i<40;i++){const x=-800+RND2(i)*3800,y=-300+RND2(i+50)*500;h+=`<circle cx="${x}" cy="${y}" r="${5+RND2(i+9)*5}" fill="#FFF3B0" opacity="${.55+.45*Math.abs(Math.sin(t*1.5+i))}"/>`}
 /* altın bant + aplikler */
 h+=`<rect x="-900" y="380" width="4200" height="30" fill="#E8B23A" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<9;i++){const x=-500+i*420;h+=`<g stroke="${K}" stroke-width="6"><path d="M${x-40} 560 L${x+40} 560 L${x+24} 500 L${x-24} 500Z" fill="#FFE08A"/><rect x="${x-8}" y="560" width="16" height="50" fill="#E8B23A"/></g><circle cx="${x}" cy="520" r="${90}" fill="url(#haloG)" opacity="${.8*(1-dim*.7)}"/>`}
 /* afişler */
 const posters=[[-120,'#5BC0FF','#FFD23F'],[2140,'#9BE15D','#FF6B6B']];
 for(const [px,c1,c2] of posters){h+=`<g stroke="${K}" stroke-width="7"><rect x="${px}" y="640" width="240" height="340" rx="10" fill="#E8B23A"/><rect x="${px+18}" y="658" width="204" height="304" fill="${c1}"/><circle cx="${px+120}" cy="790" r="60" fill="${c2}"/><circle cx="${px+100}" cy="780" r="9" fill="${K}"/><circle cx="${px+140}" cy="780" r="9" fill="${K}"/><path d="M${px+95} 815 Q${px+120} 835 ${px+145} 815" fill="none" stroke-width="6"/><rect x="${px+40}" y="880" width="160" height="40" rx="8" fill="#FFF"/></g>`}
 /* projeksiyon odası */
 h+=`<rect x="900" y="120" width="200" height="140" rx="14" fill="#2A1430" stroke="${K}" stroke-width="8"/><circle cx="1000" cy="190" r="34" fill="#FFF3C4" stroke="${K}" stroke-width="6"/>`;
 /* çıkış tabelası */
 h+=`<rect x="1640" y="620" width="200" height="70" rx="10" fill="#2EC46A" stroke="${K}" stroke-width="6"/><text x="1740" y="668" font-size="40" text-anchor="middle" fill="#FFF">ÇIKIŞ</text>`;
 /* arka sıralar (amfi) */
 const rows=[[GY-640,.55,'#B8324A','#D84A5E'],[GY-470,.7,'#C2384F','#E05266'],[GY-290,.85,'#CC3E55','#E85A6E']];
 for(const [y,sc,c1,c2] of rows){h+=`<rect x="-900" y="${y}" width="4200" height="${GY-y}" fill="#5E1E46"/><rect x="-900" y="${y}" width="4200" height="14" fill="#E8B23A"/>`;
  for(let x=-860;x<3300;x+=300*sc+30){h+=`<g transform="translate(${x} ${y}) scale(${sc})">${seat(0,0,260,c1,c2)}</g>`}}
 /* zemin: halı */
 h+=`<rect x="-900" y="${GY-110}" width="4200" height="810" fill="#4A1A3E"/>`;for(let x=-900;x<3300;x+=90)h+=`<circle cx="${x}" cy="${GY+60}" r="14" fill="#E8B23A" opacity=".6"/><path d="M${x+45} ${GY+20} l12 20 l-12 20 l-12 -20Z" fill="#FF6B9A" opacity=".5"/>`;
 if(dim>0)h+=`<rect x="-900" y="-1200" width="4200" height="${GY+900}" fill="#12061A" opacity="${dim*.45}"/>`;
 return h}
function frontSeats(t){/* karakterlerin oturduğu koltukların arkalığı (arkada) */let h='';
 for(const [x,w] of [[XB,300],[XC,240],[XP,360],[XT,320],[XK,320],[XN,260]])h+=seat(x,GY-SEATY+20,w,'#D8324A','#F04E62');
 return h}
function cushions(t){const K=INK;let h='';
 for(const [x,w] of [[XB,300],[XC,240],[XP,360],[XT,320],[XK,320],[XN,260]])h+=`<rect x="${x-w/2-6}" y="${GY-SEATY-6}" width="${w+12}" height="${SEATY+6}" rx="18" fill="#B82640" stroke="${K}" stroke-width="8"/>`;
 for(const x of [(XB+XC)/2-15,(XC+XP)/2+10,(XP+XT)/2+10,(XT+XK)/2,(XK+XN)/2+10]){h+=`<g stroke="${K}" stroke-width="7"><rect x="${x-20}" y="${GY-SEATY-50}" width="40" height="${SEATY+50}" rx="10" fill="#5E1E46"/><rect x="${x-34}" y="${GY-SEATY-62}" width="68" height="24" rx="10" fill="#E8B23A"/></g>`}
 h+=kova(t,true);
 /* mısır yağmuru birikintisi */
 if(t>=BURST){const k=ramp(t,BURST+.4,RAIN[1]);for(let i=0;i<70;i++){if(RND2(i+200)>k)continue;h+=corn(-200+RND2(i)*2300,GY-SEATY-10+RND2(i+3)*60,1.6,RND2(i+5)*180)}}
 return h}
/* ---------- props (karakterlerin önünde) ---------- */
function props(t,o,p,q){let h='';const K=INK;const z=cam(t).z;
 /* Pıtır'ın elindeki mısır */
 if(inR(t,S('T2'),E('T2')+.2)){const ph=(t-S('T2'))%.85;if(ph>=.4){const hx=+$('ThandR').getAttribute('cx'),hy=+$('ThandR').getAttribute('cy');h+=corn(hx-6*z,hy-16*z,z*1.4,t*90)+corn(hx+12*z,hy-6*z,z*1.2)}}
 /* 3B gözlükler */
 const gk=ramp(t,GLS[0],GLS[1]);if(t>=GLS[0]){
  {const e=toW(p,[400,356]);const src=scr(XB,SEATY+260,t);const x=lerp(src[0],e[0],easeOut(gk)),y=lerp(src[1],e[1],gk)-Math.sin(gk*Math.PI)*120*z;const s=p.S;
   if(!(t>=CATJ[1]&&t<CATOFF[0]))h+=`<g transform="translate(${x} ${y}) rotate(${p.rot}) scale(${s})" stroke="${K}" stroke-width="10"><rect x="-128" y="-60" width="116" height="104" rx="26" fill="#FF4B5C" fill-opacity=".45"/><rect x="12" y="-68" width="124" height="112" rx="26" fill="#3EC7F0" fill-opacity=".45"/><path d="M-12 -14 Q0 -26 12 -14" fill="none"/><path d="M-128 -30 L-200 -10 M136 -30 L200 -10" /></g>`}
  {const e=toW(q,[400,400]);const src=scr(XB,SEATY+260,t);const x=lerp(src[0],e[0],easeOut(gk)),y=lerp(src[1],e[1],gk)-Math.sin(gk*Math.PI)*140*z;const s=q.S;
   h+=`<g transform="translate(${x} ${y}) rotate(${q.rot+(t>=S('T3')?Math.sin(t*3)*3:0)}) scale(${s})" stroke="${K}" stroke-width="10"><rect x="-90" y="-80" width="180" height="160" rx="40" fill="#FF4B5C" fill-opacity=".4"/><path d="M90 -10 Q130 -30 170 -10" fill="none"/><rect x="170" y="-80" width="180" height="160" rx="40" fill="#3EC7F0" fill-opacity=".4"/></g>`}}
 /* Mırmır'ın kuyruğu Pofi'nin gözlerinde */
 if(inR(t,CATJ[1],CATOFF[0])){const e=toW(p,[400,350]);const s=p.S;const sw=Math.sin(t*3)*14;h+=`<g transform="translate(${e[0]} ${e[1]}) scale(${s})"><path d="M-40 -230 Q-120 -120 -60 -10 Q${0+sw} 40 ${120+sw} -10" fill="none" stroke="${INK}" stroke-width="72" stroke-linecap="round"/><path d="M-40 -230 Q-120 -120 -60 -10 Q${0+sw} 40 ${120+sw} -10" fill="none" stroke="#AEB5C4" stroke-width="56" stroke-linecap="round"/><path d="M-90 -90 l30 10 M-50 10 l20 -26 M40 20 l10 -30" stroke="#8E96A8" stroke-width="12" stroke-linecap="round"/></g>`}
 /* uçan mısırlar */
 if(inR(t,EATS[0],E('T2')+.2))for(const e of EATS){if(inR(t,e+.35,e+.9)){const u=ramp(t,e+.35,e+.9);const m=toW(q,[400,520]);for(let i=0;i<4;i++)h+=corn(m[0]+(RND2(i+e)-.5)*200*u*z,m[1]-Math.sin(u*Math.PI)*120*z+u*80*z,z*1.1,u*300)}}
 if(inR(t,FPOP,FPOP+.8)){const u=ramp(t,FPOP,FPOP+.8);const c=scr(XK,SEATY+380,t);for(let i=0;i<10;i++){const a=-Math.PI/2+(RND2(i)-.5)*2.4;h+=corn(c[0]+Math.cos(a)*u*260*z,c[1]+Math.sin(a)*u*200*z+u*u*300*z,z*1.4,u*400)}}
 if(inR(t,RAIN[0],RAIN[1])){for(let i=0;i<60;i++){const st=RAIN[0]+RND2(i)*1.6;if(t<st)continue;const u=t-st;const x0=scr(XK,SEATY+340,t);const vx=(RND2(i+10)-.5)*1800,vy=-900-RND2(i+20)*900;const x=x0[0]+vx*u*z*.6,y=x0[1]+(vy*u+1400*u*u)*z*.6;if(y>2000)continue;h+=corn(x,y,z*1.5,u*500+i*30)}}
 /* başlardaki mısırlar */
 if(t>=BURST+.8){const k=ramp(t,BURST+.8,BURST+1.6);for(const [c,loc,n] of [[p,[400,205],5],[q,[400,262],4]]){const e=toW(c,loc);for(let i=0;i<n;i++){if(RND2(i+n*7)>k*1.2)continue;h+=corn(e[0]+(i-n/2)*30*c.S/.6,e[1]-((i%2)*16)*c.S/.6,c.S*2.4,i*40)}}
  const b=o.B;h+=corn(b.x-10*b.s,b.y-420*BASE.B*b.s,BASE.B*b.s*2.4,20)+corn(b.x+30*b.s,b.y-410*BASE.B*b.s,BASE.B*b.s*2.4,80)}
 return h}
/* ---------- perde görünümü (ters açı) ---------- */
function screenView(T,t){const K=INK;const u=ramp(t,SCR[0],SCR[1]);let h=`<rect width="1080" height="1920" fill="#2A0E2E"/>`;
 h+=`<rect x="40" y="300" width="1000" height="760" rx="20" fill="#E8B23A" stroke="${K}" stroke-width="10"/><rect x="70" y="330" width="940" height="700" fill="#8FD3FF"/>`;
 h+=`<g clip-path="url(#scrClip)"><circle cx="860" cy="440" r="60" fill="#FFE14D"/><path d="M70 900 Q300 760 540 860 Q780 760 1010 880 L1010 1030 L70 1030Z" fill="#7CCF6B"/><path d="M180 900 L320 600 L460 900Z" fill="#8A5A3C" stroke="${K}" stroke-width="8"/><path d="M290 660 L320 600 L350 660Z" fill="#FF6B3C"/>`;
 const m=ramp(t,MONST,MONST+.6);if(m>0){const sc=lerp(.3,1.9,easeOut(m));h+=`<g transform="translate(620 ${1040}) scale(${sc})">${dinoSVG({eyes:'open',look:[-6,8],mouth:Math.sin(t*8)>0?'open':'smile',flash:false,arm:-90,tail:Math.sin(t*6)*14,rot:Math.sin(t*5)*3})}</g>`}
 h+=`</g>`;
 h+=`<path d="M40 300 L230 300 Q170 700 40 1060Z M1040 300 L850 300 Q910 700 1040 1060Z" fill="#C2264A" stroke="${K}" stroke-width="8"/><rect x="20" y="270" width="1040" height="50" rx="14" fill="#A21E3E" stroke="${K}" stroke-width="8"/>`;
 h+=`<path d="M1000 -40 L80 330 L1010 330Z" fill="#FFF6C8" opacity=".08"/>`;
 /* izleyici siluetleri */
 const sil='#14061A';h+=`<g fill="${sil}"><rect x="-20" y="1500" width="1120" height="420"/>`;
 h+=`<ellipse cx="170" cy="1530" rx="110" ry="150"/><rect x="120" y="1330" width="100" height="30" rx="10"/><rect x="164" y="1290" width="12" height="44"/><ellipse cx="170" cy="1290" rx="50" ry="10"/>`;
 h+=`<ellipse cx="520" cy="1500" rx="190" ry="200"/><path d="M450 1330 L470 1260 L500 1320 Z M560 1320 L590 1260 L600 1330Z"/><ellipse cx="525" cy="1320" rx="90" ry="60"/><path d="M600 1320 Q700 1200 650 1120" stroke="${sil}" stroke-width="40" fill="none" stroke-linecap="round"/>`;
 h+=`<ellipse cx="880" cy="1560" rx="160" ry="150"/><path d="M820 1430 L790 1340 M940 1430 L970 1340" stroke="${sil}" stroke-width="12"/><circle cx="790" cy="1335" r="18"/><circle cx="970" cy="1335" r="18"/></g>`;
 return h}
/* ---------- yazılar ---------- */
function overlay(T,t,o){let h='';const at=(x,y)=>scr(x,y,t);
 EATS.forEach((e,i)=>{h+=word(540+(i-1)*160,700-i*40,'ÇITIR!',(t-e-.4)/0.7,'#FFE14D',[-8,6,-4][i],100+i*20)});
 {const p=at(XK,SEATY+560);h+=word(clamp(p[0],200,880),p[1],'HOP!',(t-FPOP)/0.8,'#FF9EC4',-6,110)}
 {const p=at(XN,SEATY+420);h+=word(clamp(p[0],200,880),p[1],'ROAAR!',(t-ROAR)/1.1,'#9BE15D',5,130)}
 h+=word(540,600,'PATLAMIŞ MISIR!',(t-BURST)/1.2,'#FFE14D',-5,96);
 {const c=o.C;h+=word(clamp(c.x,200,880),c.y-170*c.s,'MİYAV!',(t-CATOFF[0])/0.8,'#D9C7FF',-4,80)}
 if(inR(T,HOOKE,REWE)){const k=ramp(T,HOOKE,REWE);for(let i=0;i<14;i++){const y=((i*140+T*2600)%1920);h+=`<rect x="0" y="${y}" width="1080" height="${10+RND2(i)*16}" fill="#FFF" opacity=".18"/>`}
  h+=`<g transform="translate(540 960)" opacity="${Math.sin(k*Math.PI)*1.2}"><circle r="130" fill="#14121E" fill-opacity=".7"/><path d="M-10 -60 L-90 0 L-10 60Z M80 -60 L0 0 L80 60Z" fill="#FFF"/></g>`}
 {const a=S('T5');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 470) scale(${k})"><rect x="-420" y="-56" width="840" height="108" rx="54" fill="#FF3B5C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="44" text-anchor="middle" fill="#FFF">SIRADAKİ FİLM NE OLSUN?</text></g>`}}
 return h}
function lights(t){let h='';const dim=ramp(t,DIM[0],DIM[1])*(1-ramp(t,LIGHTS,LIGHTS+.5));
 if(dim>0){h+=`<path d="M960 200 L1040 200 L1900 -400 L100 -400Z" fill="url(#coneG)" opacity="${.5*dim}"/>`;for(let i=0;i<16;i++){const ph=((t*.1+RND2(i))%1);h+=`<circle cx="${600+RND2(i+3)*800}" cy="${200-ph*500}" r="${2+RND2(i)*3}" fill="#FFF8D6" opacity="${.7*dim*Math.sin(ph*Math.PI)}"/>`}}
 return h}
/* ---------- çizim ---------- */
function storyT(T){if(T<HOOKE)return BURST-.1+T*.95;if(T<REWE){const k=ramp(T,HOOKE,REWE);return lerp(BURST-.1+HOOKE*.95,REWE,easeIn(k))}return T}
function render(T){const t=storyT(T);TNOW=t;TNOW_C=t;const c=cam(t);const o=POS(t);POSC=o;
 const LT=`translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=room(t);
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=frontSeats(t)+kova(t,false);
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=lights(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),cs=CS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);drawDog(d);drawCat(t,cs);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 ['shP','shT','shD'].forEach(i=>$(i).style.display='none');
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 for(const [k,id] of [['P','slotP'],['T','slotT'],['D','slotD'],['C','slotC'],['B','slotB'],['N','slotN']])$(id).style.display=o[k].vis?'':'none';
 $('slotD').style.display=(o.D.vis&&t>=FPOP-.05)?'':'none';
 $('PR').innerHTML=props(t,o,p,q);
 $('stageFront').setAttribute('transform',LT);$('stageFront').innerHTML=cushions(t);
 {const sc=$('stageChars');if(inR(t,CATJ[0],CATOFF[1]))sc.appendChild($('slotC'));else sc.insertBefore($('slotC'),sc.firstChild)}
 /* Fıstık kovanın arkasında: sahne önü (kova gövdesi) onu örter */
 $('SCRV').innerHTML=inR(t,SCR[0],SCR[1])&&T>=REWE?screenView(T,t):'';
 $('ttl').innerHTML=overlay(T,t,o);$('fade').setAttribute('opacity',Math.max(ramp(T,END-.4,END),inR(T,HOOKE-.05,HOOKE+.05)?.5:0));
 if(T>=REWE||T<HOOKE)drawCap(T);else $('cap').style.display='none'}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);

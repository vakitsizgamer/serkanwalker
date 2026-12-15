/* ===================== KAPADOKYA ÇİZİM KÜTÜPHANESİ (Pip & Grim stili: degrade + kalın kontur + parlama) ===================== */
const f1=v=>(+v).toFixed(1);
function shade(c,k){/* k<0 koyulaştır, k>0 açıklaştır */const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
 const m=k<0?0:255,a=Math.abs(k);r=Math.round(r+(m-r)*a);g=Math.round(g+(m-g)*a);b=Math.round(b+(m-b)*a);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
let GID=0;const GRADS={};
function lg(c1,c2,v=1){/* paylaşılan degrade (defs içine bir kez eklenir) */const key=c1+c2+v;if(GRADS[key])return `url(#${GRADS[key]})`;const id='g'+(GID++);GRADS[key]=id;
 document.querySelector('defs').insertAdjacentHTML('beforeend',`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`);return `url(#${id})`}
function rg(c1,c2){const key='r'+c1+c2;if(GRADS[key])return `url(#${GRADS[key]})`;const id='g'+(GID++);GRADS[key]=id;
 document.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${id}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`);return `url(#${id})`}

/* ---------- Türk bayrağı ---------- */
function flagTR(w,wave=0,t=0){const h=w*.667;let d='';const n=8;
 const yo=i=>Math.sin(t*6+i*.9)*wave*h*.08;
 d=`M0 ${yo(0)}`;for(let i=1;i<=n;i++)d+=` L${w*i/n} ${yo(i)}`;for(let i=n;i>=0;i--)d+=` L${w*i/n} ${h+yo(i)}`;d+='Z';
 const cx=w*.36,cy=h/2+yo(3);
 return `<path d="${d}" fill="#E30A17" stroke="${INK}" stroke-width="${w*.03}" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${h*.25}" fill="#FFF"/><circle cx="${cx+h*.0625}" cy="${cy}" r="${h*.2}" fill="#E30A17"/>
 <path transform="translate(${cx+h*.27} ${cy}) rotate(-90) scale(${h*.125})" d="M0 -1 L.2245 -.309 L.951 -.309 L.363 .118 L.588 .809 L0 .382 L-.588 .809 L-.363 .118 L-.951 -.309 L-.2245 -.309Z" fill="#FFF"/>`}

/* ---------- Sıcak hava balonu ---------- */
/* yerel orijin: sepet tabanı ortası. o:{cols:[a,b,c], R, flame, deflate(0..1 sönme), flag, sc} */
function balloonEnv(o){const R=o.R||300,H=R*2.25,mouthR=R*.2,top=-(o.ropeY||150)-H;const df=o.deflate||0;
 const prof=s=>{let r=s<=.5?R*Math.sqrt(Math.max(0,1-Math.pow((.5-s)/.5,2))):mouthR+(R-mouthR)*Math.pow(Math.cos((s-.5)/.5*Math.PI/2),1.15);return r*(1-df*.45*Math.sin(s*Math.PI))};
 const Y=s=>top+s*H*(1-df*.25);const N=26;
 const mer=(ph)=>{const a=[];for(let i=0;i<=N;i++){const s=i/N;a.push([prof(s)*Math.sin(ph),Y(s)])}return a};
 const out=mer(-Math.PI/2).concat(mer(Math.PI/2).reverse());const P=a=>a.map(p=>f1(p[0])+','+f1(p[1])).join(' ');
 const c=o.cols||['#E8413C','#FFD23F','#3B7FE0'];let h=`<polygon points="${P(out)}" fill="${c[0]}"/>`;
 const G=12;for(let i=0;i<G;i++){if(i%2)continue;const a0=-Math.PI/2+i*Math.PI/G,a1=a0+Math.PI/G;h+=`<polygon points="${P(mer(a0).concat(mer(a1).reverse()))}" fill="${c[1]}"/>`}
 /* yatay kuşak */
 if(c[2]){const b0=.42,b1=.52;const band=[];for(let i=0;i<=20;i++){const s=b0+(b1-b0)*i/20;band.push([-prof(s),Y(s)])}for(let i=20;i>=0;i--){const s=b0+(b1-b0)*i/20;band.push([prof(s),Y(s)])}
  h+=`<polygon points="${P(band)}" fill="${c[2]}"/>`;for(let k=0;k<7;k++){const s=(b0+b1)/2,ph=-1.2+k*.4;const x=prof(s)*Math.sin(ph);h+=`<circle cx="${f1(x)}" cy="${f1(Y(s))}" r="${R*.035*Math.cos(ph)}" fill="#FFF" opacity=".9"/>`}}
 /* gölge + parlama */
 h+=`<polygon points="${P(mer(Math.PI*.18).concat(mer(Math.PI/2).reverse()))}" fill="#000" opacity=".16"/>`;
 h+=`<ellipse cx="${-R*.38}" cy="${Y(.28)}" rx="${R*.16}" ry="${R*.42}" fill="#FFF" opacity=".33" transform="rotate(18 ${-R*.38} ${Y(.28)})"/>`;
 for(let i=1;i<G;i++){const ph=-Math.PI/2+i*Math.PI/G;h+=`<polyline points="${P(mer(ph))}" fill="none" stroke="${INK}" stroke-width="${R*.012}" opacity=".45"/>`}
 h+=`<polygon points="${P(out)}" fill="none" stroke="${INK}" stroke-width="${R*.035}" stroke-linejoin="round"/>`;
 /* etek */
 const my=Y(1);h+=`<path d="M${-mouthR} ${my} L${-mouthR*.8} ${my+R*.18} L${mouthR*.8} ${my+R*.18} L${mouthR} ${my}Z" fill="${shade(c[0],-.25)}" stroke="${INK}" stroke-width="${R*.025}"/>`;
 return {svg:h,mouthY:my+R*.18,top:Y(0)}}
function basketSVG(w,hgt,col='#B27A44'){let h=`<path d="M${-w/2} ${-hgt} L${w/2} ${-hgt} L${w/2-8} 0 L${-w/2+8} 0Z" fill="${lg(shade(col,.12),shade(col,-.2))}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
 for(let y=-hgt+22;y<-6;y+=18)h+=`<path d="M${-w/2+6} ${y} L${w/2-6} ${y}" stroke="${shade(col,-.35)}" stroke-width="3" opacity=".7"/>`;
 for(let x=-w/2+24;x<w/2-10;x+=26)h+=`<path d="M${x} ${-hgt+12} L${x} -4" stroke="${shade(col,.25)}" stroke-width="3" opacity=".6"/>`;
 h+=`<rect x="${-w/2-8}" y="${-hgt-14}" width="${w+16}" height="22" rx="11" fill="#5A3A22" stroke="${INK}" stroke-width="6"/><rect x="${-w/2}" y="${-hgt-10}" width="${w*.5}" height="6" rx="3" fill="#FFF" opacity=".25"/>`;return h}
function balloonSVG(o,t=0){const R=o.R||300,bw=o.bw||R*.9,bh=o.bh||R*.42,ropeY=bh+R*.55;const e=balloonEnv({...o,R,ropeY});let h='';
 if(!o.noEnv){h+=e.svg;
  /* halatlar + brülör */
  const my=e.mouthY;h+=[-1,1].map(s=>`<path d="M${s*R*.17} ${my} L${s*bw/2} ${-bh-10}" stroke="${INK}" stroke-width="${R*.012+2}"/>`).join('');
  h+=`<rect x="${-R*.12}" y="${-bh-R*.3}" width="${R*.24}" height="${R*.12}" rx="6" fill="#8C99A6" stroke="${INK}" stroke-width="5"/>`;
  if(o.flame>0){const fh=Math.max(10,(-bh-R*.3)-e.mouthY)*(.55+.45*o.flame)*(1+.1*Math.sin(t*40));h+=`<path d="M${-R*.08} ${-bh-R*.3} Q${-R*.11} ${-bh-R*.3-fh*.6} 0 ${-bh-R*.3-fh} Q${R*.11} ${-bh-R*.3-fh*.6} ${R*.08} ${-bh-R*.3}Z" fill="#FF8A2A" stroke="${INK}" stroke-width="4"/><path d="M${-R*.04} ${-bh-R*.3} Q${-R*.05} ${-bh-R*.3-fh*.45} 0 ${-bh-R*.3-fh*.7} Q${R*.05} ${-bh-R*.3-fh*.45} ${R*.04} ${-bh-R*.3}Z" fill="#FFE96A"/>`}}
 if(!o.noBasket){h+=basketSVG(bw,bh);if(o.flag)h+=`<g transform="translate(${bw/2-6} ${-bh+10})"><path d="M0 0 V70" stroke="${INK}" stroke-width="5"/><g transform="translate(0 2) scale(.9)">${flagTR(70,.5,t)}</g></g>`}
 return h}
/* uzaktaki küçük balon (tek parça, ucuz) */
function farBalloon(x,y,s,c1,c2,flame=0,t=0){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})">${balloonSVG({R:120,cols:[c1,c2,null],flame},t)}</g>`}

/* ---------- Peri bacası ---------- */
function chimney(x,y,h,w,seed=1,o={}){/* y: taban; h: yükseklik; w: taban genişliği */
 const r=i=>hsh(seed*13.7+i);const nw=w*(.26+r(1)*.12),capW=nw*(1.5+r(2)*.5),capH=h*(.13+r(3)*.05);
 const body=`M${-w/2} 0 C${-w*.45} ${-h*.3} ${-nw*1.2} ${-h*.55} ${-nw/2} ${-h+capH*.6} L${nw/2} ${-h+capH*.6} C${nw*1.2} ${-h*.55} ${w*.45} ${-h*.3} ${w/2} 0Z`;
 const sw=Math.max(2,w*.02);let g=`<path d="${body}" fill="${o.fill||'url(#fcG)'}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
 g+=`<path d="M${w*.1} 0 C${w*.3} ${-h*.3} ${nw*.9} ${-h*.55} ${nw*.35} ${-h+capH*.6} L${nw/2} ${-h+capH*.6} C${nw*1.2} ${-h*.55} ${w*.45} ${-h*.3} ${w/2} 0Z" fill="#B07A5A" opacity=".22"/>`;
 for(let i=1;i<5;i++){const yy=-h*(.12+i*.13),ww=w*(1-i*.17)*.45;g+=`<path d="M${-ww} ${yy} Q0 ${yy+h*.02*(r(i+4)-.5)*4} ${ww} ${yy+3}" stroke="#C98E6A" stroke-width="${sw*.7}" fill="none" opacity=".55"/>`}
 g+=`<path d="M${-w*.28} ${-h*.12} C${-w*.22} ${-h*.4} ${-nw*.8} ${-h*.6} ${-nw*.3} ${-h*.82}" stroke="#FFF6E6" stroke-width="${sw*2.2}" fill="none" opacity=".45" stroke-linecap="round"/>`;
 g+=`<ellipse cx="0" cy="${-h+capH*.35}" rx="${capW/2}" ry="${capH*.62}" fill="${o.cap||'url(#capG)'}" stroke="${INK}" stroke-width="${sw}"/><ellipse cx="${-capW*.15}" cy="${-h+capH*.15}" rx="${capW*.2}" ry="${capH*.18}" fill="#FFF" opacity=".25"/>`;
 if(o.doors!==false&&r(9)>.35){/* oyma pencere/kapı */const n=1+Math.floor(r(10)*3);for(let i=0;i<n;i++){const yy=-h*(.2+.18*i+r(11+i)*.08),xx=(r(20+i)-.5)*w*.35*(1-i*.25),ww=w*.08,hh=ww*1.5;
  g+=`<path d="M${xx-ww/2} ${yy} V${yy-hh*.6} A${ww/2} ${ww/2} 0 0 1 ${xx+ww/2} ${yy-hh*.6} V${yy}Z" fill="#4A2C20" stroke="${INK}" stroke-width="${sw*.7}"/>`}}
 return `<g transform="translate(${f1(x)} ${f1(y)})">${g}</g>`}
/* vadi sırtı (katmanlı, tabakalı kaya) */
function ridge(y0,amp,seed,c1,c2,x0=-200,x1=2120,strata=true){let d=`M${x0} 1300 L${x0} ${y0}`;const pts=[];for(let x=x0;x<=x1;x+=40){const y=y0-amp*(.5+.5*Math.sin(x*.004+seed)*Math.sin(x*.0013+seed*2))-amp*.25*Math.sin(x*.017+seed*3);pts.push([x,y]);d+=` L${x} ${f1(y)}`}
 d+=` L${x1} 1300Z`;let h=`<path d="${d}" fill="${lg(c1,c2)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 if(strata)for(let k=1;k<4;k++){let s='';pts.forEach(([x,y],i)=>{s+=(i?' L':'M')+x+' '+f1(y+k*amp*.35+8*Math.sin(x*.01+k))});h+=`<path d="${s}" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".25"/>`}
 return h}
function poplar(x,y,h,s=1){const w=h*.16;return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><rect x="-4" y="-12" width="8" height="16" fill="#6A4A2A"/><path d="M0 ${-h} C${w} ${-h*.75} ${w*.9} ${-h*.15} 0 -8 C${-w*.9} ${-h*.15} ${-w} ${-h*.75} 0 ${-h}Z" fill="url(#popG)" stroke="${INK}" stroke-width="3"/><path d="M${-w*.3} ${-h*.7} Q${-w*.5} ${-h*.4} ${-w*.25} ${-h*.15}" stroke="#B8F08A" stroke-width="4" fill="none" opacity=".5"/></g>`}
function apricot(x,y,s=1){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-6 0 L-4 -60 L4 -60 L6 0Z" fill="#7A4A22" stroke="${INK}" stroke-width="4"/>${blob(0,-95,[[0,0,52],[-42,12,36],[44,10,38],[12,-34,36]],'url(#leafG2)',4,'#B8F08A')}${[[-30,-80],[20,-110],[36,-78],[-6,-62],[-20,-118]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="#FFA23A" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`}
function sun(x,y,r,t){let h='';for(let i=0;i<14;i++){const a=i/14*6.283+t*.05;h+=`<path d="M${x+Math.cos(a)*r*1.25} ${y+Math.sin(a)*r*1.25} L${x+Math.cos(a+.08)*r*2.1} ${y+Math.sin(a+.08)*r*2.1} L${x+Math.cos(a-.08)*r*2.1} ${y+Math.sin(a-.08)*r*2.1}Z" fill="#FFE08A" opacity=".35"/>`}
 return h+`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sunG)" stroke="#F0A830" stroke-width="4"/>`}
function pigeonRock(x,y,s){let h=`<path d="M-150 0 C-160 -160 -100 -300 0 -310 C100 -300 160 -160 150 0Z" fill="url(#fcG)" stroke="${INK}" stroke-width="5"/>`;
 for(let r=0;r<3;r++)for(let c=0;c<4-r%2;c++){const xx=-75+c*50+(r%2)*25,yy=-230+r*60;h+=`<rect x="${xx-11}" y="${yy-14}" width="22" height="28" fill="#3A2418" stroke="#FFFFFF" stroke-width="5"/>`}
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function castleRock(x,y,s,t=0){/* Uçhisar benzeri delikli kale kaya + bayrak */let h=`<path d="M-260 0 C-250 -120 -230 -200 -170 -250 C-150 -330 -90 -380 -20 -390 C60 -385 120 -340 150 -270 C220 -210 250 -110 260 0Z" fill="url(#fcG)" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
 for(let i=0;i<26;i++){const xx=-200+hsh(i*3.3)*400,yy=-30-hsh(i*7.1)*330;if(Math.abs(xx)>240-(-yy)*.4)continue;h+=`<path d="M${xx-9} ${yy} V${yy-12} A9 9 0 0 1 ${xx+9} ${yy-12} V${yy}Z" fill="#4A2C20"/>`}
 h+=`<path d="M-20 -390 V-470" stroke="${INK}" stroke-width="6"/><g transform="translate(-20 -470)">${flagTR(80,.8,t)}</g>`;return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function erciyes(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-600 0 L-120 -380 Q0 -460 110 -370 L600 0Z" fill="#8E9CC8" stroke="${INK}" stroke-width="4"/><path d="M-200 -315 L-120 -380 Q0 -460 110 -370 L190 -305 L130 -320 L80 -290 L20 -330 L-40 -295 L-110 -325Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/></g>`}

/* ---------- İnsan figürü (figüran) ---------- */
/* o:{x,y,s,face(-1..1),skin,hair,hairC,shirt,pants,kind,walk(faz|null),aL,aR(kol açısı derece, 0=aşağı, + öne/yukarı),mouth,look:[dx,dy],blink,prop,mustache,scarf} yerel: ayak ortası 0,0; boy ~640 */
function human(o,t=0){const s=o.s||1,f=o.face||0,sk=o.skin||'#F2C29B',sh=o.shirt||'#3B7FE0',pa=o.pants||'#3A3F52';let h='';
 const wk=o.walk;const leg=i=>wk==null?0:Math.sin(wk+i*Math.PI)*24;const bob=wk==null?0:Math.abs(Math.sin(wk))*-8;
 const breathe=Math.sin(t*2.2+(o.seed||0))*3;
 /* bacaklar */
 for(const i of [0,1]){const lx=i?38:-38,a=leg(i);h+=`<g transform="rotate(${a} ${lx} -220)"><rect x="${lx-27}" y="-226" width="54" height="214" rx="24" fill="${o.dress&&i===0?pa:pa}" stroke="${INK}" stroke-width="7"/><ellipse cx="${lx+8+f*10}" cy="-10" rx="40" ry="20" fill="${o.shoe||'#4A3428'}" stroke="${INK}" stroke-width="6"/></g>`}
 h=`<g transform="translate(0 ${bob})">`+h;
 /* gövde */
 const torso=o.dress?`M-120 -200 C-118 -330 -100 -440 0 -452 C100 -440 118 -330 120 -200 C120 -170 90 -150 0 -150 C-90 -150 -120 -170 -120 -200Z`:`M-112 -205 C-112 -330 -96 -440 0 -452 C96 -440 112 -330 112 -205 C112 -188 80 -176 0 -176 C-80 -176 -112 -188 -112 -205Z`;
 h+=`<path d="${torso}" fill="${lg(shade(sh,.12),shade(sh,-.18))}" stroke="${INK}" stroke-width="8" stroke-linejoin="round" transform="translate(0 ${breathe*.3})"/>`;
 h+=`<path d="M40 -430 C90 -400 104 -300 100 -200 C80 -186 60 -182 40 -180Z" fill="#000" opacity=".1"/>`;
 if(o.kind==='potter')h+=`<path d="M-80 -360 L80 -360 L92 -170 L-92 -170Z" fill="#E8D8BE" stroke="${INK}" stroke-width="6"/><path d="M-80 -360 Q0 -400 80 -360" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="-30" cy="-250" r="12" fill="#B9774A" opacity=".7"/><circle cx="25" cy="-210" r="9" fill="#B9774A" opacity=".7"/>`;
 if(o.kind==='pilot')h+=`<path d="M0 -450 L0 -190" stroke="#C9CED8" stroke-width="6"/><rect x="34" y="-410" width="44" height="30" rx="5" fill="#FFD23F" stroke="${INK}" stroke-width="4"/>`;
 if(o.kind==='vest')h+=`<path d="M-108 -380 C-100 -430 -60 -448 -30 -450 L-20 -190 L-108 -200Z M108 -380 C100 -430 60 -448 30 -450 L20 -190 L108 -200Z" fill="${o.vestC||'#5A3A22'}" stroke="${INK}" stroke-width="6"/>`;
 if(o.kind==='tourist')h+=`<path d="M-70 -445 L60 -200" stroke="#3A3F52" stroke-width="7"/>`;
 /* kollar: omuz -> dirsek -> el, yumuşak eğri; hareket türü (act) zamana bağlı */
 const sd=o.seed||0;let aL=o.aL==null?8:o.aL,bL=o.bL||0,aR=o.aR==null?8:o.aR,bR=o.bR||0;
 const ac=o.act;const w2=(f,p=0)=>Math.sin(t*f+sd*1.7+p);
 if(ac==='photo'){const ph=((t+sd*1.3)%6)/6;const up=ph<.55;aL=up?150:10;bL=up?103:10;aR=up?150:12;bR=up?103:14}
 if(ac==='wave'){aR=150+w2(7)*12;bR=25+w2(7,1)*20}
 if(ac==='cheer'){aL=155+w2(9)*10;bL=15;aR=155+w2(9,1.5)*10;bR=15}
 if(ac==='clap'){aL=30;aR=30;bL=bR=226+w2(13)*12}
 if(ac==='talk'){aR=26+w2(2.1)*12;bR=190+w2(3.2)*40;aL=10+w2(1.3)*4}
 if(ac==='drink'){const ph=((t+sd)%5)/5;aR=ph<.3?150:30;bR=ph<.3?100:228;aL=12}
 if(ac==='pour'){aL=30;bL=228;aR=50+w2(1.6)*8;bR=30+w2(1.6,1)*25}
 if(ac==='knead'){aL=aR=16;bL=-55+w2(6)*18;bR=-55+w2(6,Math.PI)*18}
 if(ac==='pull'){aL=40+w2(3)*6;aR=44+w2(3,1)*6;bL=bR=-20}
 if(ac==='carry'){aL=aR=165;bL=bR=28}
 if(ac==='point'){aR=100;bR=4}
 if(ac==='hold'){aR=30;bR=228}
 const arm=(side,ang,bend)=>{const sx=side*96,sy=-415+breathe*.3;bend=clamp(bend,-90,260);
  const a=ang*Math.PI/180,b2=(ang+bend)*Math.PI/180,L1=118,L2=112;
  const ex=sx+side*Math.sin(a)*L1,ey=sy+Math.cos(a)*L1,hx=ex+side*Math.sin(b2)*L2,hy=ey+Math.cos(b2)*L2;
  const cx=2*ex-(sx+hx)/2,cy=2*ey-(sy+hy)/2;const qx=lerp(cx,ex,.45),qy=lerp(cy,ey,.45);
  return {d:`M${sx} ${sy} Q${f1(qx)} ${f1(qy)} ${f1(hx)} ${f1(hy)}`,hx,hy}};
 const A=[arm(-1,aL,bL),arm(1,aR,bR)];
 const armS=a=>`<path d="${a.d}" fill="none" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="${a.d}" fill="none" stroke="${shade(sh,-.05)}" stroke-width="40" stroke-linecap="round"/><path d="${a.d}" fill="none" stroke="#FFF" stroke-width="8" stroke-linecap="round" opacity=".18" transform="translate(-6 -4)"/><circle cx="${f1(a.hx)}" cy="${f1(a.hy)}" r="27" fill="${sk}" stroke="${INK}" stroke-width="7"/>`;
 h+=armS(A[0]);
 /* kafa */
 const hx0=f*14,hy0=-560+breathe*.5;
 h+=`<rect x="-26" y="-478" width="52" height="40" fill="${sk}" stroke="${INK}" stroke-width="6"/>`;
 if(o.hair==='scarf'){h+=`<path d="M${hx0-108} ${hy0+20} C${hx0-118} ${hy0-90} ${hx0-60} ${hy0-130} ${hx0} ${hy0-132} C${hx0+60} ${hy0-130} ${hx0+118} ${hy0-90} ${hx0+108} ${hy0+20} C${hx0+110} ${hy0+90} ${hx0+70} ${hy0+120} ${hx0} ${hy0+125} C${hx0-70} ${hy0+120} ${hx0-110} ${hy0+90} ${hx0-108} ${hy0+20}Z" fill="${lg(shade(o.hairC||'#C0392B',.15),shade(o.hairC||'#C0392B',-.2))}" stroke="${INK}" stroke-width="7"/>`;
  for(let i=0;i<6;i++)h+=`<circle cx="${hx0-80+i*32}" cy="${hy0-60+(i%2)*120}" r="9" fill="#FFF" opacity=".75"/>`}
 h+=`<circle cx="${hx0}" cy="${hy0}" r="${o.hair==='scarf'?82:94}" fill="${rg(shade(sk,.12),shade(sk,-.12))}" stroke="${INK}" stroke-width="8"/>`;
 h+=`<ellipse cx="${hx0-f*86-(f>=0?2:-2)*0}" cy="${hy0+6}" rx="16" ry="22" fill="${sk}" stroke="${INK}" stroke-width="6" display="${Math.abs(f)>.5?'none':''}"/>`;
 const hc=o.hairC||'#2A1E18';
 if(o.hair==='short')h+=`<path d="M${hx0-92} ${hy0-14} C${hx0-96} ${hy0-96} ${hx0-30} ${hy0-118} ${hx0+10} ${hy0-112} C${hx0+70} ${hy0-110} ${hx0+98} ${hy0-70} ${hx0+92} ${hy0-14} C${hx0+70} ${hy0-50} ${hx0+20} ${hy0-64} ${hx0-30} ${hy0-58} C${hx0-60} ${hy0-50} ${hx0-80} ${hy0-36} ${hx0-92} ${hy0-14}Z" fill="${hc}" stroke="${INK}" stroke-width="6"/>`;
 if(o.hair==='long')h+=`<path d="M${hx0-98} ${hy0+70} C${hx0-112} ${hy0-60} ${hx0-60} ${hy0-118} ${hx0} ${hy0-116} C${hx0+60} ${hy0-118} ${hx0+112} ${hy0-60} ${hx0+98} ${hy0+70} L${hx0+70} ${hy0+70} C${hx0+80} ${hy0} ${hx0+60} ${hy0-50} ${hx0} ${hy0-56} C${hx0-60} ${hy0-50} ${hx0-80} ${hy0} ${hx0-70} ${hy0+70}Z" fill="${hc}" stroke="${INK}" stroke-width="6"/>`;
 if(o.hair==='cap')h+=`<path d="M${hx0-96} ${hy0-30} C${hx0-90} ${hy0-110} ${hx0+90} ${hy0-110} ${hx0+96} ${hy0-30}Z" fill="${o.capC||'#4A4A52'}" stroke="${INK}" stroke-width="7"/><path d="M${hx0-30+f*40} ${hy0-34} Q${hx0+40+f*70} ${hy0-50} ${hx0+90+f*50} ${hy0-26}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
 if(o.hair==='pilotcap')h+=`<path d="M${hx0-92} ${hy0-40} C${hx0-90} ${hy0-118} ${hx0+90} ${hy0-118} ${hx0+92} ${hy0-40}Z" fill="#1F3A6E" stroke="${INK}" stroke-width="7"/><rect x="${hx0-96}" y="${hy0-52}" width="192" height="20" rx="8" fill="#16294E" stroke="${INK}" stroke-width="6"/><path d="M${hx0-10+f*30} ${hy0-38} Q${hx0+40+f*60} ${hy0-30} ${hx0+80+f*40} ${hy0-20}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx0}" cy="${hy0-82}" r="10" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>`;
 if(o.hair==='sunhat')h+=`<ellipse cx="${hx0}" cy="${hy0-48}" rx="150" ry="30" fill="#F3D27A" stroke="${INK}" stroke-width="7"/><path d="M${hx0-80} ${hy0-52} C${hx0-76} ${hy0-128} ${hx0+76} ${hy0-128} ${hx0+80} ${hy0-52}Z" fill="#F3D27A" stroke="${INK}" stroke-width="7"/><path d="M${hx0-80} ${hy0-62} H${hx0+80}" stroke="#E8413C" stroke-width="12"/>`;
 if(o.hair==='bald')h+=`<path d="M${hx0-92} ${hy0+4} C${hx0-96} ${hy0-30} ${hx0-84} ${hy0-44} ${hx0-74} ${hy0-48} M${hx0+92} ${hy0+4} C${hx0+96} ${hy0-30} ${hx0+84} ${hy0-44} ${hx0+74} ${hy0-48}" stroke="#D8D8D8" stroke-width="16" fill="none" stroke-linecap="round"/>`;
 /* yüz */
 const ex=hx0+f*30,ey=hy0+4;const lk=o.look||[0,0];const blink=o.blink||((t*.9+(o.seed||0)*.37)%3.7<.1);
 for(const d of [-1,1]){const x=ex+d*36;if(blink)h+=`<path d="M${x-14} ${ey} Q${x} ${ey+8} ${x+14} ${ey}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else h+=`<ellipse cx="${x}" cy="${ey}" rx="17" ry="22" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="${f1(x+clamp(lk[0],-1,1)*6)}" cy="${f1(ey+2+clamp(lk[1],-1,1)*6)}" r="8" fill="${INK}"/><circle cx="${f1(x+clamp(lk[0],-1,1)*6-3)}" cy="${f1(ey-2+clamp(lk[1],-1,1)*6)}" r="3" fill="#FFF"/>`;
  h+=`<path d="M${x-16} ${ey-30-(o.brow||0)} Q${x} ${ey-38-(o.brow||0)} ${x+16} ${ey-30-(o.brow||0)}" stroke="${o.hair==='bald'?'#AAA':hc}" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 h+=`<ellipse cx="${ex+f*12}" cy="${ey+30}" rx="13" ry="11" fill="${shade(sk,-.12)}" stroke="${INK}" stroke-width="4"/>`;
 h+=`<circle cx="${ex-56}" cy="${ey+38}" r="14" fill="#FF8FA3" opacity=".45"/><circle cx="${ex+56}" cy="${ey+38}" r="14" fill="#FF8FA3" opacity=".45"/>`;
 if(o.mustache)h+=`<path d="M${ex-44+f*10} ${ey+54} Q${ex-20} ${ey+36} ${ex+f*10} ${ey+48} Q${ex+20} ${ey+36} ${ex+44+f*10} ${ey+54} Q${ex+20} ${ey+60} ${ex+f*10} ${ey+54} Q${ex-20} ${ey+60} ${ex-44+f*10} ${ey+54}Z" fill="${o.mustC||hc}" stroke="${INK}" stroke-width="4"/>`;
 const m=o.act==='talk'&&!o.mouth?(Math.sin(t*9+sd)>.2?'o':'smile'):(o.act==='cheer'&&!o.mouth?'laugh':(o.mouth||'smile')),my=ey+(o.mustache?66:58),mx=ex+f*12;
 if(m==='smile')h+=`<path d="M${mx-20} ${my} Q${mx} ${my+16} ${mx+20} ${my}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(m==='o')h+=`<ellipse cx="${mx}" cy="${my+6}" rx="13" ry="17" fill="#7A2230" stroke="${INK}" stroke-width="5"/>`;
 if(m==='laugh')h+=`<path d="M${mx-26} ${my-2} Q${mx} ${my+40} ${mx+26} ${my-2}Z" fill="#7A2230" stroke="${INK}" stroke-width="5"/><path d="M${mx-16} ${my+14} Q${mx} ${my+26} ${mx+16} ${my+14}" fill="#FF8FA3"/>`;
 if(m==='flat')h+=`<path d="M${mx-16} ${my+4} H${mx+16}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
 /* ön kol + eşya */
 h+=armS(A[1]);
 const hr=[A[1].hx,A[1].hy],hl=[A[0].hx,A[0].hy];
 if(o.prop==='tray')h+=`<g transform="translate(${f1(hr[0])} ${f1(hr[1]-24)})"><ellipse rx="70" ry="14" fill="#D8D8E0" stroke="${INK}" stroke-width="5"/>${[-40,0,40].map(x=>`<path d="M${x-11} -12 Q${x-15} -40 ${x-9} -48 L${x+9} -48 Q${x+15} -40 ${x+11} -12Z" fill="#C0392B" stroke="${INK}" stroke-width="3" opacity=".9"/><rect x="${x-14}" y="-14" width="28" height="6" rx="3" fill="#E8EEF2" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;
 if(o.prop==='tea')h+=`<g transform="translate(${f1(hr[0])} ${f1(hr[1]-20)})"><path d="M-12 18 Q-17 -12 -10 -22 L10 -22 Q17 -12 12 18Z" fill="#B03020" stroke="${INK}" stroke-width="4"/><path d="M-8 -16 L8 -16" stroke="#FFF" stroke-width="3" opacity=".6"/><ellipse cy="22" rx="20" ry="5" fill="#E8EEF2" stroke="${INK}" stroke-width="3"/></g>`;
 if(o.prop==='camera')h+=`<g transform="translate(${f1(hr[0]-10)} ${f1(hr[1]-30)})"><rect x="-44" y="-28" width="88" height="58" rx="10" fill="#3A3F52" stroke="${INK}" stroke-width="5"/><circle r="20" fill="#1B1B1F" stroke="#8C99A6" stroke-width="5"/><circle cx="-6" cy="-6" r="5" fill="#FFF" opacity=".6"/>${(o.act==='photo'&&((t+sd*1.3)%6)/6>.4&&((t+sd*1.3)%6)/6<.45)?`<circle cx="30" cy="-22" r="40" fill="#FFFFFF" opacity=".9"/>`:''}${o.flash?`<circle cx="30" cy="-22" r="${40*o.flash}" fill="#FFFFFF" opacity="${o.flash}"/>`:''}</g>`;
 if(o.prop==='rope')h+=``;
 if(o.prop==='bread')h+=`<g transform="translate(${f1(hr[0])} ${f1(hr[1]-10)})"><ellipse rx="70" ry="22" fill="#E8B26A" stroke="${INK}" stroke-width="5"/><path d="M-40 -6 Q-30 -14 -20 -6 M-6 -8 Q4 -16 14 -8 M24 -6 Q34 -14 44 -6" stroke="#A86E3C" stroke-width="4" fill="none"/></g>`;
 if(o.prop==='reins')h+=``;
 h+='</g>';
 const flip=o.flip?-1:1;
 return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${(s*flip).toFixed(4)} ${s.toFixed(4)})">${h}</g>`}

/* ---------- At (yan görünüş, eyerli, kilim örtülü) ---------- */
function horseSVG(o,t=0){/* o:{x,y,s,col,gallop(faz|null),dir(1 sağa)} yerel: ayak ortası */
 const c=o.col||'#A0623A',g=o.gallop;const L=(i,ph)=>g==null?0:Math.sin(g+ph)*28*(i<2?1:-1);const bob=g==null?Math.sin(t*1.5)*2:Math.sin(g*2)*-10;
 let h=`<g transform="translate(0 ${bob})">`;
 const leg=(x,ph,back)=>`<g transform="rotate(${L(back?2:0,ph)} ${x} -230)"><path d="M${x-18} -240 L${x-14} -30 L${x+14} -30 L${x+18} -240Z" fill="${back?shade(c,-.2):c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="${x-20}" y="-36" width="40" height="36" rx="8" fill="#3A2418" stroke="${INK}" stroke-width="6"/></g>`;
 h+=leg(-120,0,true)+leg(110,Math.PI,true);
 h+=`<path d="M220 -330 C280 -420 290 -470 300 -520 C330 -560 410 -540 420 -480 C428 -440 380 -420 340 -410 C310 -370 290 -320 260 -260Z" fill="${lg(shade(c,.12),shade(c,-.15))}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
 h+=`<ellipse cx="0" cy="-300" rx="250" ry="105" fill="${lg(shade(c,.12),shade(c,-.18))}" stroke="${INK}" stroke-width="8"/>`;
 h+=`<path d="M-240 -330 C-310 -330 -330 -250 -300 -150 C-290 -200 -270 -260 -240 -280Z" fill="#3A2418" stroke="${INK}" stroke-width="6" transform="rotate(${g==null?Math.sin(t*2)*4:Math.sin(g)*14} -240 -320)"/>`;
 h+=`<path d="M290 -510 C250 -470 230 -400 210 -340 L240 -330 C260 -390 280 -450 310 -500Z" fill="#3A2418" stroke="${INK}" stroke-width="5"/>`;
 h+=`<circle cx="372" cy="-500" r="11" fill="${INK}"/><circle cx="369" cy="-503" r="4" fill="#FFF"/><path d="M340 -540 L346 -580 L364 -545Z" fill="${c}" stroke="${INK}" stroke-width="5"/><ellipse cx="408" cy="-462" rx="8" ry="5" fill="${INK}"/>`;
 /* eyer + kilim */
 h+=`<path d="M-90 -385 L90 -385 L100 -250 L-100 -250Z" fill="#C0392B" stroke="${INK}" stroke-width="6"/>${[-60,-20,20,60].map(x=>`<path d="M${x-14} -318 L${x} -340 L${x+14} -318 L${x} -296Z" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>`).join('')}<path d="M-90 -270 H100" stroke="#1F3A6E" stroke-width="10"/>`;
 h+=`<path d="M-70 -390 C-70 -430 70 -430 70 -390Z" fill="#6A3A1A" stroke="${INK}" stroke-width="6"/>`;
 h+=leg(-140,Math.PI*.5,false)+leg(130,Math.PI*1.5,false);
 h+=`<path d="M355 -470 C330 -440 300 -420 250 -395" stroke="#6A3A1A" stroke-width="7" fill="none"/>`;
 h+='</g>';const d=o.dir||1;return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${(o.s*d).toFixed(4)} ${o.s.toFixed(4)})">${h}</g>`}

/* ---------- Çömlek / testi / küp (Avanos) ---------- */
function potSVG(kind,s=1,col='#C2693E',o={}){let h='';const c1=shade(col,.15),c2=shade(col,-.22);
 if(kind==='kup'){h=`<path d="M-70 -300 L70 -300 L76 -280 C170 -240 190 -120 150 -50 C120 -8 70 0 0 0 C-70 0 -120 -8 -150 -50 C-190 -120 -170 -240 -76 -280Z" fill="${lg(c1,c2,0)}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="-300" rx="74" ry="16" fill="${shade(col,-.45)}" stroke="${INK}" stroke-width="7"/>
  <path d="M-160 -170 Q0 -140 160 -170" stroke="#F4E6D0" stroke-width="10" fill="none"/>${[...Array(9)].map((_,i)=>`<path d="M${-140+i*35} -150 l12 -20 l12 20" stroke="#F4E6D0" stroke-width="6" fill="none"/>`).join('')}<path d="M-120 -230 C-150 -170 -150 -110 -120 -60" stroke="#FFF" stroke-width="14" fill="none" opacity=".35" stroke-linecap="round"/>`}
 else if(kind==='testi'){h=`<path d="M-26 -170 L26 -170 L30 -150 C80 -130 90 -60 66 -20 C50 -2 24 0 0 0 C-24 0 -50 -2 -66 -20 C-90 -60 -80 -130 -30 -150Z" fill="${lg(c1,c2,0)}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M30 -150 C80 -170 96 -120 70 -90" stroke="${INK}" stroke-width="20" fill="none"/><path d="M30 -150 C80 -170 96 -120 70 -90" stroke="${col}" stroke-width="10" fill="none"/><ellipse cx="0" cy="-170" rx="30" ry="8" fill="${shade(col,-.45)}" stroke="${INK}" stroke-width="5"/><path d="M-70 -80 Q0 -66 70 -80" stroke="#F4E6D0" stroke-width="7" fill="none"/><path d="M-56 -120 C-70 -90 -70 -60 -54 -36" stroke="#FFF" stroke-width="9" fill="none" opacity=".35"/>`}
 else {h=`<path d="M-60 -110 L60 -110 C80 -70 74 -20 50 0 L-50 0 C-74 -20 -80 -70 -60 -110Z" fill="${lg(c1,c2,0)}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="-110" rx="62" ry="12" fill="${shade(col,-.45)}" stroke="${INK}" stroke-width="5"/><path d="M-66 -60 Q0 -48 66 -60" stroke="#F4E6D0" stroke-width="6" fill="none"/>`}
 return `<g transform="scale(${s})">${h}</g>`}
function pepperString(x,y,len,s=1,t=0){let h=`<path d="M0 0 V${len}" stroke="#8A6A3A" stroke-width="3"/>`;for(let i=0;i<len/26;i++){const a=(i%2?1:-1)*(20+Math.sin(t*2+i)*4);h+=`<path transform="translate(0 ${12+i*26}) rotate(${a})" d="M0 0 C10 6 12 26 2 44 C-8 26 -10 6 0 0Z" fill="#D9241C" stroke="${INK}" stroke-width="2.5"/>`}
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function kilim(x,y,w,hh,s=1,c=['#B03A2E','#1F3A6E','#E8B23A']){let h=`<rect x="0" y="0" width="${w}" height="${hh}" fill="${c[0]}" stroke="${INK}" stroke-width="5"/>`;
 for(let i=0;i<4;i++){const cx=w*(i+.5)/4,cy=hh/2;h+=`<path d="M${cx} ${cy-hh*.32} L${cx+w*.09} ${cy} L${cx} ${cy+hh*.32} L${cx-w*.09} ${cy}Z" fill="${c[2]}" stroke="${INK}" stroke-width="3"/><path d="M${cx} ${cy-hh*.16} L${cx+w*.045} ${cy} L${cx} ${cy+hh*.16} L${cx-w*.045} ${cy}Z" fill="${c[1]}"/>`}
 h+=`<rect x="0" y="0" width="${w}" height="${hh*.1}" fill="${c[1]}"/><rect x="0" y="${hh*.9}" width="${w}" height="${hh*.1}" fill="${c[1]}"/>`;for(let i=0;i<w;i+=12)h+=`<path d="M${i} ${hh} v14" stroke="${c[2]}" stroke-width="3"/>`;
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function nazarTree(x,y,s,t=0){let h=`<path d="M-10 0 C-14 -80 -30 -150 -80 -200 M-6 -90 C20 -140 60 -170 90 -190 M-12 -40 C-40 -70 -90 -90 -120 -100" stroke="#6A4A2A" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-10 0 C-14 -80 -30 -150 -80 -200" stroke="#6A4A2A" stroke-width="26" fill="none" stroke-linecap="round"/>`;
 const B=[[-80,-200],[90,-190],[-120,-100],[40,-150],[-50,-150],[-95,-120],[60,-175]];B.forEach(([bx,by],i)=>{const sw=Math.sin(t*2+i)*6;h+=`<path d="M${bx} ${by} L${bx+sw} ${by+40}" stroke="#555" stroke-width="2"/><g transform="translate(${bx+sw} ${by+54})"><circle r="15" fill="#1E5BC6" stroke="${INK}" stroke-width="3"/><circle r="10" fill="#FFF"/><circle r="6" fill="#5FB8FF"/><circle r="3" fill="${INK}"/></g>`});
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function stoneHouse(x,y,w,hh,s=1,o={}){/* taş köy evi: kemerli kapı, mavi pencere kapakları, ahşap balkon */let h=`<rect x="${-w/2}" y="${-hh}" width="${w}" height="${hh}" fill="${lg('#F2DDB8','#D9B98A')}" stroke="${INK}" stroke-width="7"/>`;
 for(let r=0;r<hh/40;r++)for(let c=0;c<w/70;c++){const xx=-w/2+c*70+(r%2)*35,yy=-hh+r*40;h+=`<rect x="${xx+3}" y="${yy+3}" width="64" height="34" rx="6" fill="none" stroke="#B8956A" stroke-width="2.5" opacity=".55"/>`}
 h+=`<rect x="${-w/2-14}" y="${-hh-20}" width="${w+28}" height="24" rx="6" fill="#C9A878" stroke="${INK}" stroke-width="6"/>`;
 h+=`<path d="M-50 0 V-130 A50 50 0 0 1 50 -130 V0Z" fill="${o.door||'#2E6FB0'}" stroke="${INK}" stroke-width="7"/><path d="M0 -175 V0" stroke="${INK}" stroke-width="4"/><circle cx="18" cy="-70" r="6" fill="#FFD23F" stroke="${INK}" stroke-width="2"/>`;
 for(const sx of [-1,1]){const wx=sx*w*.3;h+=`<rect x="${wx-34}" y="${-hh+50}" width="68" height="80" fill="#3A4A6A" stroke="${INK}" stroke-width="6"/><rect x="${wx-62}" y="${-hh+48}" width="28" height="84" fill="#2E6FB0" stroke="${INK}" stroke-width="5"/><rect x="${wx+34}" y="${-hh+48}" width="28" height="84" fill="#2E6FB0" stroke="${INK}" stroke-width="5"/><path d="M${wx-30} ${-hh+60} L${wx-10} ${-hh+60}" stroke="#FFF" stroke-width="4" opacity=".5"/><rect x="${wx-44}" y="${-hh+130}" width="88" height="18" rx="4" fill="#C9A878" stroke="${INK}" stroke-width="5"/>${[-22,0,22].map(d=>`<circle cx="${wx+d}" cy="${-hh+122}" r="10" fill="#E8413C" stroke="${INK}" stroke-width="3"/>`).join('')}`}
 if(o.balcony){h+=`<rect x="${-w/2+10}" y="${-hh*.52}" width="${w-20}" height="16" fill="#8A5A30" stroke="${INK}" stroke-width="5"/>${[...Array(Math.floor((w-20)/30))].map((_,i)=>`<rect x="${-w/2+16+i*30}" y="${-hh*.52-60}" width="8" height="60" fill="#8A5A30" stroke="${INK}" stroke-width="2"/>`).join('')}<rect x="${-w/2+10}" y="${-hh*.52-66}" width="${w-20}" height="12" fill="#8A5A30" stroke="${INK}" stroke-width="5"/>`}
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function kiln(x,y,s,t=0,heat=0){let h=`<path d="M-160 0 C-170 -150 -100 -250 0 -255 C100 -250 170 -150 160 0Z" fill="${lg('#C8744A','#8A4A2A')}" stroke="${INK}" stroke-width="9"/>`;
 for(let r=0;r<6;r++)for(let c=0;c<8;c++){const xx=-140+c*38+(r%2)*19,yy=-30-r*38;if(Math.abs(xx)>150-(r*r*3))continue;h+=`<rect x="${xx}" y="${yy}" width="34" height="34" rx="5" fill="none" stroke="#5A2A18" stroke-width="3" opacity=".5"/>`}
 const gl=.6+.4*Math.sin(t*9)*Math.sin(t*5.3);h+=`<path d="M-60 0 V-70 A60 60 0 0 1 60 -70 V0Z" fill="#2A1008" stroke="${INK}" stroke-width="8"/><path d="M-44 0 Q-30 -60 0 -${60+30*gl} Q30 -60 44 0Z" fill="#FF8A2A"/><path d="M-24 0 Q-14 -40 0 -${40+20*gl} Q14 -40 24 0Z" fill="#FFE96A"/>`;
 h+=`<rect x="-30" y="-290" width="60" height="44" fill="#8A4A2A" stroke="${INK}" stroke-width="7"/>`;
 for(let i=0;i<3;i++){const k=((t*.5+i/3)%1);h+=`<circle cx="${Math.sin(k*5+i)*20}" cy="${-300-k*200}" r="${20+k*40}" fill="#E8E2D8" opacity="${.45*(1-k)}"/>`}
 if(heat>0)for(let i=0;i<4;i++){const k=((t*1.2+i/4)%1);h+=`<path d="M${-40+i*26} ${-300-k*120} q14 -20 0 -40 q-14 -20 0 -40" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="${.5*heat*(1-k)}"/>`}
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${h}</g>`}
function wheelSVG(spin,clay=1,col='#B9774A'){/* çömlek tezgâhı (yan-üst) */return `<g><rect x="-110" y="-150" width="220" height="150" rx="16" fill="${lg('#9A6A3A','#6A4422')}" stroke="${INK}" stroke-width="8"/><ellipse cx="0" cy="-150" rx="120" ry="30" fill="#7A5230" stroke="${INK}" stroke-width="7"/><ellipse cx="0" cy="-158" rx="80" ry="18" fill="#C9CED8" stroke="${INK}" stroke-width="6"/>${[0,1,2].map(i=>{const a=spin+i*2.09;return `<circle cx="${Math.cos(a)*60}" cy="${-158+Math.sin(a)*12}" r="6" fill="${INK}" opacity="${Math.sin(a)>0?.8:.25}"/>`}).join('')}${clay>0?`<path d="M${-40*clay} -165 C${-46*clay} -200 ${-26*clay} -230 ${-20*clay} -250 L${20*clay} -250 C${26*clay} -230 ${46*clay} -200 ${40*clay} -165Z" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M${-26*clay} -180 Q0 ${-188} ${26*clay} -180" stroke="#8A4A2A" stroke-width="3" fill="none"/>`:''}</g>`}

/* ---------- Yeraltı şehri ---------- */
function rockWall(x0,y0,x1,y1,seed,c1='#8A6448',c2='#5A3E2C'){let h=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="${lg(c1,c2)}"/>`;
 for(let i=0;i<60;i++){const xx=x0+hsh(seed+i)*(x1-x0),yy=y0+hsh(seed+i*3.7)*(y1-y0),r=8+hsh(seed+i*1.9)*22;h+=`<path d="M${f1(xx-r)} ${f1(yy)} Q${f1(xx)} ${f1(yy-r*.5)} ${f1(xx+r)} ${f1(yy+2)}" stroke="#3A2618" stroke-width="3" fill="none" opacity=".35"/>`}
 for(let i=0;i<25;i++){const xx=x0+hsh(seed*2+i)*(x1-x0),yy=y0+hsh(seed*2+i*3.1)*(y1-y0);h+=`<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${3+hsh(i)*4}" fill="#B08868" opacity=".35"/>`}
 return h}
function archway(x,y,w,hh,dark='#140A06',rim='#6A4A34'){return `<path d="M${x-w/2-16} ${y} V${y-hh+w/2} A${w/2+16} ${w/2+16} 0 0 1 ${x+w/2+16} ${y-hh+w/2} V${y}Z" fill="${rim}" stroke="${INK}" stroke-width="6"/><path d="M${x-w/2} ${y} V${y-hh+w/2} A${w/2} ${w/2} 0 0 1 ${x+w/2} ${y-hh+w/2} V${y}Z" fill="${dark}"/>`}
function oilLamp(x,y,s,t){const fl=1+.15*Math.sin(t*13+x);return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-70 10 V-60 A70 60 0 0 1 70 -60 V10Z" fill="#3A2214" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="-40" rx="${90*fl}" ry="${70*fl}" fill="url(#lampGlow)" opacity=".8"/><path d="M-30 0 Q-30 -18 0 -18 Q30 -18 34 -10 L46 -14 L40 0Z" fill="#C2693E" stroke="${INK}" stroke-width="4"/><path d="M40 -12 Q${36} ${-30*fl} 44 ${-44*fl} Q${52} ${-30*fl} 48 -12Z" fill="#FFB43A" stroke="#C8701A" stroke-width="2"/></g>`}
function millstone(x,y,r,rot=0){let h=`<circle r="${r}" fill="${rg('#B8A48A','#7A6650')}" stroke="${INK}" stroke-width="${r*.06}"/><circle r="${r*.22}" fill="#2A1A10" stroke="${INK}" stroke-width="${r*.04}"/>`;
 for(let i=0;i<10;i++){const a=i/10*6.283;h+=`<path d="M${Math.cos(a)*r*.35} ${Math.sin(a)*r*.35} L${Math.cos(a+.15)*r*.85} ${Math.sin(a+.15)*r*.85}" stroke="#5A4A38" stroke-width="${r*.03}" opacity=".6"/>`}
 h+=`<path d="M${-r*.7} ${-r*.4} A${r*.8} ${r*.8} 0 0 1 ${-r*.1} ${-r*.78}" stroke="#FFF" stroke-width="${r*.06}" fill="none" opacity=".3"/>`;
 return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})">${h}</g>`}

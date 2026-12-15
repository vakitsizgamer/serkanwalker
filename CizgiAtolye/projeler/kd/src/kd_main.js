/* ===================== ANA: çizim + efekt + kurulum ===================== */
L.forEach(l=>{LINES_TXT[l.lbl]=l.caps.map(c=>c[2]).join(' ')});
function setBack(t){const sc=scn(t);return BACKS[sc]?BACKS[sc](t):''}
function items(t,o){const sc=scn(t);return ITEMS[sc]?ITEMS[sc](t,o):[]}
function lightsSVG(t){return ''}
/* ---------- ses efekti yazıları (sahneye bağlı) ---------- */
/* [olay zamanı, yazı, konum fn(o), renk, açı, boy, süre] */
const hd=k=>o=>{const h=headTop(o,k);return [h[0],h[1]-50]};
const WORDS=[
 [.12,'FÜÜŞ!',o=>[1150,250],'#FF8A2A',-8,90,.9],
 [EV.PJUMP+.3,'HOP!',hd('P'),'#FFE14D',-6,80,.7],
 [EV.LIFT,'FÜÜŞ!',o=>wp(BAL.X,1100+LIFTY(EV.LIFT),BAL.Z),'#FF8A2A',8,90,.9],
 [EV.PGRAB,'HAP!',hd('P'),'#FFFFFF',-8,76,.7],
 [EV.BURN,'FÜÜÜŞ!',o=>[960,240],'#FF8A2A',-6,100,1],
 [EV.DROP,'TOK!',o=>[1000,520],'#FFE14D',8,90,.7],
 [EV.DROP2,'TOK!',o=>[900,520],'#FFE14D',-8,100,.7],
 [EV.PIGEON+.3,'PIR PIR!',o=>[1250,380],'#FFFFFF',6,70,1],
 [EV.SNAG,'CIRT!',o=>[960,300],'#E8413C',-6,100,.8],
 [EV.FALL+.2,'VIIIN!',o=>[960,420],'#FFFFFF',4,90,1],
 [EV.DINOJUMP+.1,'HOPPA!',o=>wp(HOLEP.X,500,HOLEP.Z),'#FFE14D',-6,80,.8],
 [EV.UG+.25,'PAT!',o=>wp(120,500,1750),'#FFE14D',-8,90,.7],
 [EV.STANDUP+.05,'POP!',hd('P'),'#5FE3CF',8,70,.6],
 [EV.LICK,'ŞLAP!',hd('P'),'#FF8FA3',-6,70,.7],
 [EV.SNEEZE1,'HAPŞU!',hd('N'),'#FFFFFF',-8,90,.8],
 [EV.PUSH+.2,'GIRRR!',o=>wp(DOOR.X,700,DOOR.Z),'#E8D8C0',6,70,.9],
 [EV.ROLL+.2,'GUR GUR!',o=>wp(doorPos(TNOW).X,750,DOOR.Z),'#FFE14D',-6,90,1.1],
 [EV.SQUEEZE+.3,'TONK!',o=>[1100,380],'#FFE14D',8,110,.8],
 [EV.SPLAT,'ŞLAP!',hd('P'),'#B8743E',-8,90,.8],
 [EV.DJUMP+.5,'ŞLOP!',o=>wp(TUB.X,450,TUB.Z),'#B8743E',6,90,.8],
 [EV.DSHAKE+.05,'ŞAK ŞAK!',hd('D'),'#FFE14D',-6,80,.9],
 [EV.TRY1+.6,'VIZZZ!',hd('B'),'#C9A8FF',6,70,1.2],
 [EV.LEAK,'FISSS!',o=>wp(KUP.X+260,KH+700,KUP.Z),'#FFFFFF',-8,90,1.2],
 [EV.LEAK+1.1,'GÜM!',o=>wp(KUP.X,KH+100,KUP.Z),'#FFE14D',6,90,.7],
 [EV.PEPPER,'HAPŞU!',hd('N'),'#FFFFFF',-6,90,.8],
 [EV.ACHOO,'HAAAPŞUUU!',o=>[960,300],'#FFE14D',-4,120,1.3],
 [EV.STEER1,'HAPŞU!',hd('N'),'#FFFFFF',-6,70,.7],
 [EV.STEER2,'HAPŞU!',hd('N'),'#FFFFFF',6,70,.7],
 [EV.LAND,'TOK!',o=>[960,700],'#FFE14D',-6,100,.7],
 [EV.GALLOP+.2,'DIGIDIK!',o=>wp(horseX(TNOW),700,1980),'#FFFFFF',-6,80,1.2],
];
/* yankılar */
const ECHOES=[[EV.ECHO1,'...var mı... var mı...'],[EV.ECHO2,'...Pıtır... Pıtır...']];
/* ---------- karanlık oda ---------- */
function darkSVG(t,o){if(scn(t)!=='UG'||!DARK(t))return '';let h=`<rect x="-500" y="-500" width="3000" height="2200" fill="#050304"/>`;
 const bl=Math.floor(t*10)%23===0;/* ara sıra kırpış */
 if(o.P.vis){const f=faceOf(o,'P'),s=o.P.s;for(const dx of [-58,58])h+=`<ellipse cx="${f[0]+dx*s}" cy="${f[1]-10*s}" rx="${30*s}" ry="${bl?4:40*s}" fill="#FFF"/><circle cx="${f[0]+dx*s+6*s}" cy="${f[1]-4*s}" r="${bl?0:13*s}" fill="#111"/>`}
 if(o.T.vis){const f=faceOf(o,'T'),s=o.T.s;h+=`<ellipse cx="${f[0]}" cy="${f[1]}" rx="${50*s}" ry="${bl?5:56*s}" fill="#FFF"/><circle cx="${f[0]+8*s}" cy="${f[1]+6*s}" r="${bl?0:20*s}" fill="#111"/>`}
 if(o.D.vis){const f=faceOf(o,'D'),s=o.D.s;for(const dx of [-26,26])h+=`<circle cx="${f[0]+dx*s}" cy="${f[1]}" r="${bl?0:12*s}" fill="#FFF"/>`}
 if(o.C.vis&&!inR(t,SLEEP,LICK)){const c=catHead(o),s=o.C.s;for(const dx of [-24,24])h+=`<ellipse cx="${c[0]+dx*s}" cy="${c[1]}" rx="${14*s}" ry="${18*s}" fill="#C8FF6A" filter="url(#glowF)"/><ellipse cx="${c[0]+dx*s}" cy="${c[1]}" rx="${3*s}" ry="${14*s}" fill="#111"/>`}
 if(inR(t,SLEEP,LICK)){const c=catHead(o);for(let i=0;i<3;i++){const k=((t*.7+i/3)%1);h+=`<text x="${c[0]+30+k*70}" y="${c[1]-40-k*120}" font-size="${40+k*30}" fill="#FFFFFF" opacity="${1-k}">Z</text>`}}
 return h}
/* ---------- dünya efektleri ---------- */
function fxWorld(t,o){const sc=scn(t);let h=FXS[sc]?FXS[sc](t,o):'';
 if(sc==='UG'){const g=wp(120,0,1750);h+=dustFX(g[0],g[1],EV.UG+.2,t,10,50)}
 if(sc==='HOLE'){const p=wp(HOLEP.X,0,HOLEP.Z);h+=dustFX(p[0],p[1],EV.DINOJUMP+.6,t,8,40)}
 if(sc==='TUN'&&o.N.vis){const n=o.N;h+=puffBurst(n.x+90*n.s,n.y-170*n.s,EV.SNEEZE1,t,1)}
 if(sc==='UG2'||sc==='CHASE'){const d=sc==='UG2'?doorPos(t):cdoor(t);const p=wp(d.X,0,sc==='UG2'?DOOR.Z:d.Z);if(t>EV.ROLL)for(let i=0;i<4;i++){const ph=((t*3+i/4)%1);h+=puffS(p[0]+(i%2?1:-1)*(150+ph*120),p[1]-ph*30,24+ph*30,.6*(1-ph),'#C8B090')}}
 if(sc==='NARROW'){const p=[1100,380];h+=burstFX(p[0],p[1],EV.SQUEEZE+.3,t,200,'#FFE14D')}
 if(sc==='FIN'){const p=wp(FPOT.X,0,FPOT.Z);h+=dustFX(p[0],p[1],EV.FIN+.05,t,10,60)}
 if(sc==='UGK'){for(const [a,txt] of ECHOES){for(let i=0;i<2;i++){const k=(t-a-i*.7)/1.6;if(k>0&&k<1){const ar=faceOf(o,'KARCH');h+=`<text x="${ar[0]+40+i*30}" y="${ar[1]-90-i*70-k*40}" font-size="${46-i*10}" fill="#E8D8C0" text-anchor="middle" font-style="italic" opacity="${(1-k)*(1-i*.4)}" stroke="${INK}" stroke-width="5" paint-order="stroke">${txt}</text>`}}}}
 let w='';for(const [a,txt,pf,col,rot,fs,dur] of WORDS){const k=(t-a)/dur;if(k<0||k>1)continue;if(scn(a)!==sc)continue;let p;try{p=pf(o)}catch(e){continue}w+=word(p[0],p[1],txt,k,col,rot,fs)}
 return h+w}
/* ---------- ekran katmanı ---------- */
function overlay(t,o){let h=`<g transform="${cam2(t)}">${darkSVG(t,o)}${fxWorld(t,o)}</g>`;
 /* kanca yazısı: izleyiciye soru */
 if(t<3.4&&t>.5){const k=ramp(t,.5,.9),q=1-ramp(t,3,3.4);const s2=back(ramp(t,.5,.95));h+=`<g transform="translate(960 150) scale(${s2})" opacity="${q}"><text y="0" font-size="74" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="14" paint-order="stroke">PITIR'IN İLK BALON TURU</text><text y="86" font-size="58" text-anchor="middle" fill="#FFFFFF" stroke="${INK}" stroke-width="12" paint-order="stroke">Ne ters gidebilir ki?</text></g>`}
 /* darbe flaşları */
 for(const [t0,a0] of [[EV.SPLAT,.3],[EV.ACHOO,.45],[EV.SQUEEZE+.3,.3],[EV.UG+.25,.25]]){const k=(t-t0)/.12;if(k>0&&k<1)h+=`<rect width="1920" height="1080" fill="#FFFFFF" opacity="${a0*(1-k)}"/>`}
 h+=transSVG(t);
 if(t>=EV.END-2.2){const k=ramp(t,EV.END-2.2,EV.END-1.8);const s2=back(ramp(t,EV.END-2.2,EV.END-1.6));h+=`<g transform="translate(1500 160) scale(${s2})" opacity="${k}"><rect x="-230" y="-56" width="460" height="104" rx="52" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="52" text-anchor="middle" fill="#FFF">ABONE OL</text></g>`}
 return h}
/* ---------- kurulum ---------- */
function setupBackArms(){const bk=$('Tback');const mk=(id,src)=>{const e=$(src).cloneNode(false);e.id=id;e.setAttribute('d','');return e};
 const g=document.createElementNS(NS,'g');['TbArmLo','TbArmRo','TbArmLi','TbArmRi'].forEach((id,i)=>g.appendChild(mk(id,['TarmLo','TarmRo','TarmLi','TarmRi'][i])));bk.insertBefore(g,bk.firstChild)}
function setupDefs(){document.querySelectorAll('rect').forEach(r=>{const f=r.getAttribute('fill')||'';if(f.includes('vigG')||f==='#1A2250')r.setAttribute('opacity',0);if(f==='url(#vig)')r.setAttribute('opacity',.25)});
 document.querySelector('defs').insertAdjacentHTML('beforeend',`<linearGradient id="fcG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE6CC"/><stop offset="1" stop-color="#E9B98E"/></linearGradient><linearGradient id="capG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A7460"/><stop offset="1" stop-color="#5E4234"/></linearGradient><linearGradient id="popG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5FAE45"/><stop offset="1" stop-color="#2E7A3A"/></linearGradient><radialGradient id="sunG"><stop offset="0" stop-color="#FFF6C8"/><stop offset="1" stop-color="#FFC24A"/></radialGradient><radialGradient id="leafG2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8ED46A"/><stop offset="1" stop-color="#3E9A3E"/></radialGradient><radialGradient id="lampGlow"><stop offset="0" stop-color="#FFD27A" stop-opacity=".7"/><stop offset="1" stop-color="#FFB040" stop-opacity="0"/></radialGradient><filter id="clayF" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".25 .35 .1 0 .32  .2 .3 .08 0 .16  .12 .2 .05 0 .06  0 0 0 1 0"/></filter>`)}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;$('dofB').setAttribute('stdDeviation',0);const sc=scn(t);
 const CT=cam2(t);$('world').setAttribute('transform',CT);
 const lst=[];
 const p=PS(t,o);drawPofi(t,p,o);if(amp('P',t)>.1)applyVisPofi(t);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').setAttribute('cx',o.P.x);$('shP').style.display=o.P.air?'none':'';
 const q=TS(t,o);drawPitir(t,q,o);backArms(q,t,o);
 if(amp('T',t)>.12){const s=visShape('T',t);if(s){$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',540+s.ry*.2)}}
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').setAttribute('cx',o.T.x);$('shT').style.display=o.T.air?'none':'';
 const d=DS(t,o);drawDog(d);
 const c=CS(t,o);drawCat(t,c);
 CAM=camFor(sc);POSC=o;
 $('slotD').setAttribute('filter',sc==='VIL'&&clayD(t)?'url(#clayF)':'');
 $('bg').innerHTML=setBack(t);$('fxBack').innerHTML='';
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);CAM=camFor(sc);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)" style="display:${o.B.air||o._3.B.fly?'none':''}"/><g transform="translate(${b.x} ${b.y}) rotate(${b.rot||0} 0 ${-200*b.s}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${110*n.s}" ry="${16*n.s}" fill="url(#shadowG)" style="display:${o.N.air?'none':''}"/><g transform="translate(${n.x} ${n.y}) scale(${n.s*(n.sx<0?-1:1)} ${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const stg=$('stageChars');for(const k in vis)lst.push([o[k].z||o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...stg.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>stg.appendChild(e));
 $('heldP').innerHTML='';
 $('LS').innerHTML='';$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',t>D-.5?ramp(t,D-.5,D):0);$('glow').innerHTML='';
 drawCap(t)}
setupBackArms();setupDefs();setupPofiTurn();setupPitirTurn([]);setupDog();setupCat();render(0);

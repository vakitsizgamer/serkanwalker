/* ===================== SAHNE SEÇİCİ + ÇİZİM ===================== */
const _cache={};
function sceneOut(t){const key=t.toFixed(4);if(_cache.k===key)return _cache.v;const s=sceneAt(t);let v;CAMLOCK=0;EL=440;
 if(s==='room'||s==='room2')v=roomScene(t);else if(s==='lobby')v=lobbyScene(t);else if(s==='plat')v=platScene(t);else if(s==='maze')v=mazeScene(t);else if(s==='race')v=raceScene(t);else if(s==='ice')v=iceScene(t);else if(s==='boss')v=bossScene(t);else v=bonusScene(t);
 if(s!=='room'&&s!=='room2'&&s!=='maze'&&!v.zk&&v.A&&v.A.P&&v.A.T&&v.A.P.vis!==false&&v.A.T.vis!==false){const P=v.A.P,T=v.A.T;const need=(v.sep||470)*(P.s+T.s)/2;const d=Math.abs(P.x-T.x);if(d<need){const sg=P.x<=T.x?-1:1;const m=(need-d)/2;P.x+=sg*m;T.x-=sg*m}}
 v.name=s;v.C2=Object.assign({},C2);_cache.k=key;_cache.v=v;return v}
function bonusTitle(t){if(!inR(t,T_BONUS-.2,T_BPLAY+.3))return '';const u=ramp(t,T_BONUS-.2,T_BONUS+.3)*(1-ramp(t,T_BPLAY,T_BPLAY+.3));const k=back(ramp(t,T_BONUS+.1,T_BONUS+.6));
 return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${u}"/><g transform="translate(960 470) scale(${k})" opacity="${u}"><text y="-60" font-size="80" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold">★ BONUS ★</text><text y="70" font-size="96" text-anchor="middle" fill="#FF8FC0" stroke="${INK}" stroke-width="12" paint-order="stroke" font-weight="bold">MIRMIR'IN BLOK MACERASI</text></g>`}
function endCard(t){if(t<T_BEND)return '';const k=back(ramp(t,T_BEND,T_BEND+.5));return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${.75*ramp(t,T_BEND,T_BEND+.4)}"/><g transform="translate(960 470) scale(${k})"><text y="-40" font-size="64" text-anchor="middle" fill="#FFF" font-weight="bold">Mırmır'ı kurtarma macerası yakında!</text><g transform="translate(0 90)"><rect x="-230" y="-60" width="460" height="120" rx="60" fill="#E8413C" stroke="#FFF" stroke-width="8"/><text y="22" font-size="60" text-anchor="middle" fill="#FFF" font-weight="bold">ABONE OL</text></g></g>`}
function tenAgo(t){if(!inR(t,T_TITLE10[0],T_TITLE10[1]))return '';const u=ramp(t,T_TITLE10[0],T_TITLE10[1]);const op=u<.2?u/.2:(u>.85?(1-u)/.15:1);
 return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${op}"/><g transform="translate(960 540) scale(${back(Math.min(1,u*4))})" opacity="${op}"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="10" paint-order="stroke" font-weight="bold">10 DAKİKA ÖNCE...</text></g>`}
function subBtn(t){if(!inR(t,W('P33','abone')-.1,T_STORYEND+.3))return '';const k=back(ramp(t,W('P33','abone')-.1,W('P33','abone')+.3));return `<g transform="translate(1500 820) scale(${k})"><rect x="-200" y="-55" width="400" height="110" rx="55" fill="#E8413C" stroke="#FFF" stroke-width="8"/><text y="20" font-size="54" text-anchor="middle" fill="#FFF" font-weight="bold">ABONE OL</text></g>`}
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;const sc=o.sc;const is3d=sc.mode==='3d';
 $('dofB')&&$('dofB').setAttribute('stdDeviation',is3d?1.2:0);
 const C2s=sc.C2;$('world').setAttribute('transform',C2s&&C2s.rot&&!is3d?`rotate(${C2s.rot} 960 540)`:'');
 if(is3d)CAM=roomCam(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;if(is3d)CAM=roomCam(t);TNOW_L=t;drawDog(d);drawCat(t,c);
 if(!is3d){C2=Object.assign({},sc.C2)}
 $('bg').innerHTML=sc.bg;
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 if(o.B.vis&&sc.B){const s=o.B.s*.82;const tg=faceOf(o,sc.B.look);$('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*s}" ry="${20*s}" fill="url(#shadowG)"/><g transform="translate(${o.B.x} ${o.B.y}) scale(${s})">${BSVG(t,o,sc.B.a,tg,o.B,s)}</g>`}else $('slotB').innerHTML='';
 if(o.N.vis&&sc.N){const s=o.N.s*.8;$('slotN').innerHTML=`<g transform="translate(${o.N.x} ${o.N.y}) scale(${s})">${NSVG(t,o,sc.N.a)}</g>`}else $('slotN').innerHTML='';
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 if(sc.clipT){$('slotT').setAttribute('clip-path','url(#tvClip)');let cp=document.getElementById('tvClip');if(!cp){cp=document.createElementNS(NS,'clipPath');cp.setAttribute('id','tvClip');cp.innerHTML='<path clip-rule="evenodd"/>';$('stage').appendChild(cp)}cp.firstChild.setAttribute('d',sc.clipT)}else $('slotT').removeAttribute('clip-path');
 const sg=$('stageChars');const lst=[];for(const k in vis)lst.push([sc.zk?(sc.zk[k]!=null?sc.zk[k]:1e9):o[k].s,$(vis[k])]);
 (sc.items||[]).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sg.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sg.appendChild(e));
 $('heldP').innerHTML='';sg.appendChild($('heldP'));
 $('stageFront').innerHTML=sc.fg?sc.fg(o):'';
 $('LS').innerHTML='';$('dark').innerHTML='';
 $('ttl').innerHTML=(sc.hud||hudSVG(t))+pipSVG(t)+titleSVG(t)+tenAgo(t)+subBtn(t)+bonusTitle(t)+endCard(t);
 $('fade').setAttribute('opacity',Math.max(ramp(t,END-.5,END),inR(t,T_STORYEND-.1,T_BONUS+.1)?1-Math.abs((t-(T_STORYEND+T_BONUS)/2)/((T_BONUS-T_STORYEND)/2+.1)):0));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);

const BIYD='M0 -10 C-20 -26 -55 -22 -70 -6 C-83 8 -100 6 -113 -16 C-117 24 -87 43 -55 36 C-25 30 -7 16 0 6 C7 16 25 30 55 36 C87 43 117 24 113 -16 C100 6 83 8 70 -6 C55 -22 20 -26 0 -10Z';
/* HOPPO DAYI ve ÇİKOLATA DEV: Pofi rig'inin kendisi + kasket, pala bıyık, önlük (Pofi'nin tasarımına dokunmaz) */
const HOP=id=>id==='PH'||id==='PC';const BIY=(id,t)=>id==='PC'||(id==='PH'&&(typeof BIYIK==='undefined'||BIYIK(t)));
{const s0=setupPofiTurn;setupPofiTurn=function(){const P=$('Ppofi');
 const ap=el('g',{id:'Hapr','clip-path':'url(#Pbclip)'});ap.innerHTML=`<path d="M150 566 Q400 532 650 566 V680 H150Z" fill="#FFF3DC" stroke="${INK}" stroke-width="11"/><path d="M188 520 Q200 556 226 562 M612 520 Q600 556 574 562" fill="none" stroke="${INK}" stroke-width="11"/><path d="M150 590 Q400 556 650 590" fill="none" stroke="#FF8FB8" stroke-width="9"/>`;P.insertBefore(ap,$('PeyesOpen'));
 const m=el('g',{id:'Hmust'},P);m.innerHTML=`<path transform="translate(405 462) scale(1.02 1.05)" d="${BIYD}" fill="#33211A" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
 s0([{el:m,bx:405,by:462}]);
 const cp=el('g',{id:'Hcap'});cp.innerHTML=`<g stroke="${INK}" stroke-width="12" stroke-linejoin="round"><path d="M254 246 C232 160 312 112 408 112 C508 112 574 160 556 240 Q404 176 254 246Z" fill="#9A6A3F"/><path d="M322 128 Q330 160 318 208 M408 113 V190 M492 130 Q480 160 496 204" fill="none" stroke="#7A4F2B" stroke-width="8"/><circle cx="408" cy="112" r="15" fill="#7A4F2B"/><path id="HbrimP" d="M244 252 Q400 178 566 244 Q592 274 548 268 Q400 214 262 276 Q222 282 244 252Z" fill="#7A4F2B"/></g>`;P.insertBefore(cp,$('PfaceClip'));
 P.appendChild($('PfaceClip'))}}
{const ps=PS;PS=(t,o)=>{const c=ps(t,o);if(HOP(CUR)){c.sx*=1.07;c.brow=Math.max(-8,c.brow*.6)+20;c.HOP=1}return c}}
{const d0=drawPofi;drawPofi=function(t,p,o){const h=HOP(CUR);show('Hapr',h);show('Hcap',h);show('Hmust',BIY(CUR,t));d0(t,p,o);$('Phair').style.display=h?'none':'';if(h){const th=p.yaw||0;$('Hcap').setAttribute('transform',`translate(${Math.sin(th)*26} 0)`);$('HbrimP').setAttribute('transform',`translate(${Math.sin(th)*34} 0)`)}}}
/* renkler: Hoppo daha koyu/mavi turkuaz, dev = çikolata */
const RENK={PH:[['#3EC7B6','#38A9C4'],['#2DA594','#2B86A3'],['stroke-width="13"','stroke-width="21"']],
 PC:[['#3EC7B6','#8E4E2B'],['#2DA594','#6B3519'],['#FF8FA3','#C9824F'],['stroke-width="13"','stroke-width="21"'],['#FFF3DC','#FFE6BF'],['#9A6A3F','#6B3519'],['#7A4F2B','#4F2611'],['#33211A','#FFF1DC'],['#FF8FB8','#D9A066']]};
{const r0=render;render=function(T){r0(T);if(typeof RENKZ!=='undefined')Object.assign(RENK,RENKZ(TNOW));for(const id in RENK){const g=$('slot_'+id);if(!g||g.style.display==='none')continue;let h=g.innerHTML;for(const [a,b] of RENK[id])h=h.split(a).join(b);g.innerHTML=h}}}
{const c0=drawCap;drawCap=function(t){c0(t);for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<c[1]&&'HK'.includes(l.who)){const nm=l.who==='H'?'HOPPO DAYI':'???',nw=nm.length*19+34,x=+$('capPill').getAttribute('x');$('capName').textContent=nm;$('capPill').setAttribute('fill',l.who==='H'?'#7FD0EE':'#E0A874');$('capPill').setAttribute('width',nw);$('capName').setAttribute('x',x+nw/2)}}}

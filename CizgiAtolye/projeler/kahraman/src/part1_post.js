SPK.Z='ZR';
/* hayvanların gölgesi kendi zemininde, uçan Bıdık'ın gölgesi yerde küçülür */
{const r0=render;render=function(T){r0(T);const t=TNOW,o=POSC;if(CAST.D&&o.D){$('shD').setAttribute('cy',o.D.y+4);$('shD').setAttribute('rx',70*o.D.s*.6)}
 const n=$('slotN').querySelector('ellipse.shd');if(n){n.setAttribute('cy',o.N.y+4);n.setAttribute('rx',56*o.N.s*.85)}const b=$('slotB').querySelector('ellipse.shd');if(b){const k=1-clamp(track('B',t).y/500);b.setAttribute('rx',b.getAttribute('rx')*k);b.setAttribute('opacity',.3*k)}
 if(BURST(t))for(const e of document.querySelectorAll('.shd'))e.style.display='none';else if($('slotB'))for(const e of document.querySelectorAll('#slotB .shd,#slotN .shd'))e.style.display=''}}
{const c0=drawCap;drawCap=function(t){c0(t);let son=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<c[1])son=l;if(son&&son.who==='Z'){const nm='ZORGON',nw=nm.length*19+34,x=+$('capPill').getAttribute('x');$('capName').textContent=nm;$('capPill').setAttribute('fill','#C79BF0');$('capPill').setAttribute('width',nw);$('capName').setAttribute('x',x+nw/2)}}}

/* Hoppo'nun altyazısı Bıdık kartına taşmasın */
{const c1=drawCap;drawCap=function(t){c1(t);if(t>=20.72&&t<20.98&&$('capName').textContent==='HOPPO DAYI')$('cap').style.opacity=0;else if($('cap').style.opacity==='0'&&!(t>=20.72&&t<20.98))$('cap').style.opacity=''}}

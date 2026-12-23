SPK.Z='ZR';
{const c0=cam0;cam0=function(t){const c=c0(t),k=KAM(t);return k?{...c,...k}:c}}
/* Fıstık koşusu + Zorgon'un elindeyken */
{const k0=track;track=function(id,t){const w=k0(id,t);if(id!=='D')return w;const kos=(t>.95&&t<2.62)||(t>=2.62&&t<5.74)||(t>5.78&&t<7.3)||(t>21.35&&t<22.4);if(kos)return {...w,y:w.y+Math.abs(Math.sin(t*15))*44};
 if(t>=33.9&&t<41.02&&!(t>40.98)){const p=zP(ZEL(t).L,t);return {...w,x:p[0]+Math.sin(t*3)*5,y:p[1]-120}}return w}}
{const b0=bodyCommon;bodyCommon=function(id,t,o,d){const b=b0(id,t,o,d);if(id==='D'){if((t>.95&&t<5.74)||(t>5.78&&t<7.3)||(t>21.35&&t<22.4))b.rot+=Math.sin(t*30)*11+6;if(t>41.05&&t<41.75)b.rot+=(t-41.05)*-514;if(t>34&&t<41)b.rot+=Math.sin(t*3)*7}return b}}
/* Mırmır: minik dünyada dev */
{const c0=CSt;CSt=function(t,o){const c=c0(t,o),k=t>=49?13:1.35;c.sc*=k;if(t>KEDI){c.look=[clamp((gazeAt('C',t,o)[0]-c.x)/60,-8,8),t>PAT?9:7];const w=t>61?Math.sin(t*11)*2.2:0;c.tilt=t>58.6?KF([[58.6,0],[59.2,-11],[60.8,-11],[61.1,6]],t)+w:0;if(t<58.24){c.x+=Math.sin(t*90)*2;}}return c}}
{const d0=drawCat;drawCat=function(t,c){d0(t,c);const k=t<MIN?0:clamp((t-59.6)/.25)*.55+clamp((t-61)/.2)*.45;for(const e of ['cEyeL','cEyeR']){const p=$(e).querySelectorAll('.pp ellipse')[1];p.setAttribute('rx',5+6.5*k)}}}
/* gölgeler + Hoppo'nun elleri */
{const r0=render;render=function(T){r0(T);const t=TNOW,o=POSC;if(o.D){$('shD').setAttribute('cy',o.D.y+4);$('shD').setAttribute('rx',70*o.D.s*.6*DSC(t));$('shD').style.display=t>33.9&&t<41.7?'none':''}
 const n=$('slotN').querySelector('ellipse.shd');if(n){n.setAttribute('cy',o.N.y+4)}const b=$('slotB').querySelector('ellipse.shd');if(b){const k=1-clamp(track('B',t).y/700);b.setAttribute('rx',b.getAttribute('rx')*k);b.setAttribute('opacity',.3*k)}
 const hk=HND(t);if(hk!==1){for(const c of document.querySelectorAll('#slot_PH circle')){const x=+c.getAttribute('cx'),y=+c.getAttribute('cy');if(KST.el.PH.some(e=>Math.hypot(e[0]-x,e[1]-y)<2)){c.setAttribute('r',c.getAttribute('r')*hk)}}}}}
{const c0=drawCap;drawCap=function(t){c0(t);let son=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<c[1])son=l;$('cap').style.opacity=son&&t<cek(t).t+.02&&son.e<cek(t).t?0:'';if(son&&son.who==='Z'){const nm='ZORGON',nw=nm.length*19+34,x=+$('capPill').getAttribute('x');$('capName').textContent=nm;$('capPill').setAttribute('fill','#C79BF0');$('capPill').setAttribute('width',nw);$('capName').setAttribute('x',x+nw/2)}
 if(son&&cek(t).t>son.e+.0)$('cap').style.opacity=0}}

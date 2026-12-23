SPK.Z='ZR';
{const c0=cam0;cam0=function(t){const c=c0(t),k=KAM(t);return k?{...c,...k}:c}}
/* binicilik: karakterler Mırmır'ın başında; koşuda zıplar */
const KOS=t=>ICI(t,[13.62,15.6])?Math.abs(Math.sin(t*9.5))*95:0;
{const k0=track;track=function(id,t){const w=k0(id,t);if(id==='C'){let y=w.y+KOS(t);if(ICI(t,[SIC,YAP])){const u=(t-SIC)/(YAP-SIC);y=lerp(-40,500,u)+Math.sin(u*PI)*330}else if(t>=YAP&&t<16.75)y=500;if(ICI(t,[HA2+.05,20.55])){const u=clamp((t-HA2-.05)/.8);y=500*(1-u*u)+Math.sin(u*PI)*260}return {...w,y}}
 if(BIN(t)&&t>9&&'PA PH T B'.split(' ').includes(id)){const c=track('C',t),k=CSC(t),ox={T:-235,PA:-75,PH:115,B:265}[id];const g=KOS(t-.05)*.35;return {...w,x:c.x+ox,y:c.y+71*k+Math.sqrt(Math.max(0,(36*k)**2-ox*ox))-16+g+(id==='B'?250+Math.sin(t*4)*12:0)}}
 if(ICI(t,[ATL,8.6])&&'PA PH T B'.split(' ').includes(id)){const t0=ATL+{PA:0,PH:.05,T:.1,B:.15}[id],u=clamp((t-t0)/.34);return {...w,y:w.y+lerp(0,id==='B'?640:1180,u)+Math.sin(u*PI)*160}}
 if(ICI(t,[HAP,6.12])&&id!=='D'){const u=(t-HAP)/.7;return {...w,y:w.y+Math.sin(clamp(u)*PI)*(420+({PA:0,PH:120,T:230,B:60}[id]||0))}}return w}}
{const b0=bodyCommon;bodyCommon=function(id,t,o,d){const b=b0(id,t,o,d);if(ICI(t,[HAP,6.12]))b.rot-=(t-HAP)*640;if(ICI(t,[13.62,15.6]))b.rot+=Math.sin(t*19)*4;if(id==='D'&&t>60.62)b.rot+=Math.sin(t*24)*1.6;return b}}
/* Mırmır'ın oyunculuğu */
{const c0=CSt;CSt=function(t,o){const c=c0(t,o),k=CSC(t);c.sc*=k;const g=gazeAt('C',t,o);c.look=[clamp((g[0]-c.x)/60,-8,8),clamp((c.y-90*k*.8-g[1])/-60,-7,8)];c.tilt=Math.sin(t*1.6)*2;c.mouth='w';c.eyes='open';
 if(t<GID)c.look=[-6,3];else if(t<HAP){const u=clamp((t-GID)/.8);c.look=[Math.sin(t*30)*2,6];c.tilt=KF([[GID,0],[4.9,8],[HAP-.05,17]],t)+Math.sin(t*50)*1.5;c.mouth=t>4.85?'meow':'w';c.eyes=t>4.95?'closed':'open'}
 else if(t<6.12){c.tilt=KF([[HAP,17],[HAP+.07,-22,YVS],[6.1,-6]],t);c.mouth=t<HAP+.5?'yawn':'w';c.eyes=t<5.95?'closed':'open';c.sy*=1-.1*Math.exp(-(t-HAP)*6)}
 else if(t<8.6){c.eyes=t>6.5?'happy':'open';c.mouth=t>6.5?'open':'w';c.tilt=Math.sin(t*4)*6}
 else if(ICI(t,[11.42,13.62])){c.look=[2,-7]}
 else if(ICI(t,[13.62,15.6])){c.mouth='open';c.look=[8,0];c.yaw=.45;c.tilt=Math.sin(t*9.5*2)*3+5;c.sy=1+.06*Math.cos(t*19)}
 else if(ICI(t,[15.6,YAP])){c.mouth='meow';c.yaw=.4;c.tilt=14}
 else if(ICI(t,[YAP,HA2])){c.eyes='happy';c.mouth='w';c.yaw=.25;c.tilt=16+Math.sin(t*7)*7;c.x+=Math.sin(t*7)*14}
 else if(ICI(t,[HA2,20.55])){c.eyes='open';c.mouth='meow';c.tilt=-(t-HA2)*300}
 else if(ICI(t,[22.5,28.28])){c.look=t<KON?[4,-8]:[8,-1];c.tilt=t<KON?0:8+Math.sin(t*2)*3;if(t>26.6)c.mouth='open'}
 else if(ICI(t,[28.28,28.85])){c.look=[8,-1];c.tilt=9;c.eyes=t>SNP?'happy':'open'}
 else if(ICI(t,[28.85,30.75])){c.eyes='happy';c.mouth=Math.sin(t*14)>0?'yawn':'open';c.tilt=Math.sin(t*5)*8}
 else if(ICI(t,[33.25,35.52])){c.look=[0,7]}else if(ICI(t,[41.08,43.1])){c.look=[8,-3];c.mouth='meow';c.tilt=-4}
 else if(ICI(t,[51.02,53])){c.mouth='open';c.yaw=-.4;c.look=[-8,5];c.tilt=-8+Math.sin(t*12)*4}
 else if(ICI(t,[53,55.05])){c.look=[6,7];c.eyes=Math.sin(t*2)>0?'happy':'open'}else if(t>60.6){c.look=[8,-6];c.mouth='meow'}return c}}
{const d0=drawCat;drawCat=function(t,c){d0(t,c);show('Kczr',false);show('Kmgf',false);const kos=ICI(t,[13.62,15.6],[51.02,53]);if(kos){$('cPawL').setAttribute('transform',`translate(${Math.sin(t*19)*9} ${-22*Math.max(0,Math.sin(t*19))})`);$('cPawR').setAttribute('transform',`translate(${-Math.sin(t*19)*9} ${-22*Math.max(0,-Math.sin(t*19))})`)}
 if(ICI(t,[PTT-.35,PTT+.35])){const u=Math.sin(clamp((t-PTT+.35)/.35)*PI*.5);$('cPawL').setAttribute('transform',t<PTT?`translate(-26 ${-34*u}) rotate(${46*u} -30 -60)`:'translate(-22 6) rotate(14 -30 -60)')}
 const bg=ICI(t,[1.98,GID],[22.5,28.4])?.8:ICI(t,[YAP,HA2])?1:.2;for(const e of ['cEyeL','cEyeR'])$(e).querySelectorAll('.pp ellipse')[1].setAttribute('rx',5+6.5*bg);$('shC').style.display=ICI(t,[SIC,20.55])?'none':''}}
/* gölgeler, Zorgon etiketi, çekim değişince kalan altyazı */
{const r0=render;render=function(T){r0(T);const t=TNOW,o=POSC,sak=BIN(t)||ICI(t,[1.98,6.12],[ATL,8.6],[20.55,22.5],[39.02,41.08]);if(o.D){$('shD').setAttribute('cy',o.D.y+4);$('shD').setAttribute('rx',70*o.D.s*.6*DSC(t))}
 const n=$('slotN').querySelector('ellipse.shd');if(n)n.setAttribute('cy',o.N.y+4);for(const e of document.querySelectorAll('.shd'))e.style.visibility=sak?'hidden':'';
 const b=$('slotB').querySelector('ellipse.shd');if(b&&!sak){const k=1-clamp(track('B',t).y/700);b.setAttribute('rx',b.getAttribute('rx')*k);b.setAttribute('opacity',.3*k)}}}
{const c0=drawCap;drawCap=function(t){c0(t);let son=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<c[1])son=l;$('cap').style.opacity='';if(son&&son.who==='Z'){const nm='ZORGON',nw=nm.length*19+34,x=+$('capPill').getAttribute('x');$('capName').textContent=nm;$('capPill').setAttribute('fill','#C79BF0');$('capPill').setAttribute('width',nw);$('capName').setAttribute('x',x+nw/2)}
 if(son&&cek(t).t>son.e)$('cap').style.opacity=0}}

SPK.Z='ZR';
/* bakış yönü değişince gövde eğimi ve tepki yönü bir karede ters dönmesin: son 8 karenin ortalaması */
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px}b.rot=r/8;b.px=x/8;return b}}
/* tünel, araba ve ip salınımı: bedenler nesneye bağlı */
{const tr0=track,TN=[[tT,tS],[tT2,tG],[tT3,tN]];track=(id,t)=>{const w=tr0(id,t);
 if(TN.some(q=>t>=q[0]&&t<q[1])){const j=id.charCodeAt(id.length-1);return {...w,x:w.x+Q(t*2.2+j)*60,y:w.y+CS(t*1.8+j)*46}}
 if(t>=tC&&t<tB){let s=SEAT[id];if(id==='D'&&t>DIR-.25)s=[520,185];const p=carP(s[0]*1.02,s[1],t);return {...w,x:p[0],y:p[1]}}
 if(id==='T'&&t>=SAL&&t<aR(85,.95)){const e=aR(85,.95),g=t<KAP,u=easeIO(g?RP(t,SAL,KAP):1-RP(t,KAP,e)),x=lerp(g?90:190,1040,u);return {...w,x,y:470*u*u+120*Q(u*Math.PI)}}return w};
const b0=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b0(id,t,o,d),j=id.charCodeAt(id.length-1);if(TN.some(q=>t>=q[0]&&t<q[1]))b.rot+=(j%2?1:-1)*(t*70)%360+Q(t*3+j)*20;if(t>=tC&&t<tB)b.rot+=ARC(t).r;for(const [a,e] of [[EMI,tT],[aR(63,.12),tT2],[aR(88,.05),tT3]])if(t>=a&&t<e)b.rot+=(j%2?1:-1)*620*((t-a)/(e-a))**2;
 if(id==='T'&&t>=SAL&&t<aR(85,.95))b.rot+=20*Q(clamp((t-SAL)/(aR(85,.95)-SAL))*2*Math.PI);if(id==='PH'&&t>=SIK&&t<EMI)b.rot+=Q(t*7)*(IC(t,[sA(28),eA(28)])?5:2);return b}}
/* kedi ölçeği (çekilme ve araba) */
{const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);c.sc*=KCK(t);if(t>=tC&&t<tB)c.tilt+=ARC(t).r;return c}}
/* kule dışı: yukarıdan aşağı kamera */
{const c0=cam0;cam0=t=>{const c=c0(t);if(t>=tKu&&t<tDi){const u=easeIO(RP(t,tKu+.25,tKu+1.75));return {...c,gs:lerp(840+c.z*2960,1720,u)}}return c}}
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<Math.min(c[1],l.e+.12))cp=[c[0],c[1],c[2],l.who];const cg=$('cap');if(!cp){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const nm={P:'POFİ',T:'PITIR',B:'BIDIK',H:'HOPPO DAYI',Z:'ZORGON'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',B:'#C9A8FF',H:'#7FD0EE',Z:'#C79BF0'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};
if(location.hash==='#temiz')drawCap=()=>{$('cap').style.display='none'};
{const r0=render;render=T=>{r0(T);const no=IC(T,[EMI,tV],[aR(63,.1),tG],[aR(88,0),tN],[tC,tB],[tDi,tTe]);for(const e of document.querySelectorAll('.shd'))e.style.visibility=no?'hidden':''}}

SPK.Z='ZR';
/* bakış yönü değişince gövde eğimi ve tepki yönü bir karede ters dönmesin: son 8 karenin ortalaması */
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b1(id,t,o,d);let r=b.rot,x=b.px;for(let k=1;k<8;k++){const q=b1(id,t-k/60,o,d);r+=q.rot;x+=q.px}b.rot=r/8;b.px=x/8;return b}}
/* tünel, araba ve ip salınımı: bedenler nesneye bağlı */
{const tr0=track,TN=[[tT,tS],[tT2,tG],[tT3,tN]];track=(id,t)=>{const w=tr0(id,t);
 if(TN.some(q=>t>=q[0]&&t<q[1])){const j=id.charCodeAt(id.length-1);return {...w,x:w.x+Q(t*2.2+j)*60,y:w.y+CS(t*1.8+j)*46}}
 if(t>=tC&&t<tB){let s=SEAT[id];if(id==='D'&&t>DIR-.25)s=[520,185];const p=carP(s[0]*1.02,s[1],t);return {...w,x:p[0],y:p[1]}}
 if(id==='T'&&t>=SAL&&t<aR(85,.95)){const e=aR(85,.95),g=t<KAP,u=easeIO(g?RP(t,SAL,KAP):1-RP(t,KAP,e)),x=lerp(g?90:60,925,u);return {...w,x,y:545*u*u+330*Q(u*Math.PI)}}
 if(id==='T'&&t>=PST-.05&&t<KSS(174))return {...w,x:PASX(t)+318,y:-46+Math.abs(Q(t*13))*10*(1-RP(t,PST+1.1,PST+1.3))};
 if(id==='N'){if(t>=NKY&&t<sA(61)+2.05){const k=RP(t,NKY+.1,NKY+.5)*(1-YO(RP(t,sA(61)+1.7,sA(61)+2)));return {...w,y:w.y+k*(116+KYS(t)*2.1)}}if(t>=KOS+.62&&t<SOK)return {...w,x:w.x+30*Math.abs(Q((t-KOS)*7.5))}}return w};
const b0=bodyCommon;bodyCommon=(id,t,o,d)=>{const b=b0(id,t,o,d),j=id.charCodeAt(id.length-1);if(TN.some(q=>t>=q[0]&&t<q[1]))b.rot+=(j%2?1:-1)*(t*70)%360+Q(t*3+j)*20;if(t>=tC&&t<tB)b.rot+=ARC(t).r+180*ARC(t).k;for(const [a,e] of [[EMI,tT],[aR(63,.12),tT2],[aR(88,.05),tT3]])if(t>=a&&t<e)b.rot+=(j%2?1:-1)*620*((t-a)/(e-a))**2;
 if(id==='T'&&t>=SAL&&t<aR(85,.95))b.rot+=20*Q(clamp((t-SAL)/(aR(85,.95)-SAL))*2*Math.PI);if(id==='PH'&&t>=SIK&&t<EMI)b.rot+=Q(t*7)*(IC(t,[sA(28),eA(28)])?5:2);return b}}
/* kedi ölçeği (çekilme ve araba) */
{const c0=CSt;CSt=(t,o)=>{const c=c0(t,o);c.sc*=KCK(t);if(t>=tC&&t<tB)c.rt=ARC(t).r+180*ARC(t).k;if(t>wA(74,3)+.3&&t<YKL)c.tail=30*Q(t*20);return c};
const d0=drawCat;drawCat=(t,c)=>{d0(t,c);if(c.rt)$('cat').setAttribute('transform',`translate(${c.x} ${c.y}) rotate(${c.rt}) scale(${c.sc})`)}}
/* köpek ayaklarının çevresinde döner (takla) */
{const d0=DS;DS=(t,o)=>{const d=d0(t,o),r=d.rot*Math.PI/180;d.px+=130*d.S*Math.sin(r);d.py+=130*d.S*(1-Math.cos(r));return d}}
/* Dino'nun gerçek temasları: sarılma, kuyruk, yayı çekme; takla */
{const d0=DinoS;DinoS=(id,t,o)=>{const n=d0(id,t,o),b=bodyCommon(id,t,o,DNA.dino),S=(q,w)=>{n.svg=w?`<g transform="rotate(${w})">${dinoSVG({flash:false,look:[0,2],eyes:'open',mouth:'smile',arm:-30,tail:0,rot:0,...q})}</g>`:dinoSVG({flash:false,look:[0,2],eyes:'open',mouth:'smile',arm:-30,tail:0,rot:0,...q})};
 if(t>=tC&&t<tB)S({mouth:'open',tail:Q(t*8)*14},b.rot);
 else if(t>aR(36,.45)&&t<YAK)S({eyes:'happy',arm:-96+Q(t*3)*8,tail:Q(t*13)*22,rot:9+Q(t*2.2)*2});
 else if(t>NKY+.4&&t<sA(61)+1.7)S({eyes:t<sA(61)?'happy':'open',look:[-7,2],arm:-70,tail:Q(t*3)*8,rot:KYS(t)*.5,mouth:'smile'});
 else if(t>KOS+.6&&t<SOK){const k=Math.abs(Q((t-KOS)*7.5));S({look:[8,3],arm:-60,tail:-20+Q(t*20)*14,rot:-7-14*k,mouth:'open'});n.svg=`<g transform="scale(-1 1)">${n.svg}</g>`}return n}}
/* çamaşır makinesine sıkışan Hoppo kapı halkasının içinde kalır */
{const r0=render;render=T=>{r0(T);const on=T>=SIK&&T<tT;let c=$('mkC');if(!c){const q=el('clipPath',{id:'mkC'},$('stage').querySelector('defs'));c=q;el('circle',{id:'mkCc',r:10},q)}const e=$('slot_PH');if(on){const p=scr(1230,270,T);$('mkCc').setAttribute('cx',p[0]);$('mkCc').setAttribute('cy',p[1]);$('mkCc').setAttribute('r',181*cam(T).z);e.setAttribute('clip-path','url(#mkC)')}else e.removeAttribute('clip-path')}}
/* kule dışı: yukarıdan aşağı kamera */
{const c0=cam0;cam0=t=>{const c=c0(t);if(t>=tKu&&t<tDi){const u=easeIO(RP(t,tKu+.25,tKu+1.75));return {...c,gs:lerp(840+c.z*2960,1720,u)}}return c}}
drawCap=function(t){let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<Math.min(c[1],l.e+.12))cp=[c[0],c[1],c[2],l.who];const cg=$('cap');if(!cp){cg.style.display='none';return}cg.style.display='';const [l1,l2]=cp[2].split('|');const two=!!l2;$('capA').textContent=l1;$('capB').textContent=l2||'';
 for(const e of ['capA','capB'])$(e).setAttribute('font-size',46);const h=two?138:82,top=1896-h;$('capA').setAttribute('y',top+58);$('capB').setAttribute('y',top+112);const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+64;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);const nm={P:'POFİ',T:'PITIR',B:'BIDIK',H:'HOPPO DAYI',Z:'ZORGON'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',B:'#C9A8FF',H:'#7FD0EE',Z:'#C79BF0'}[cp[3]];$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+22);$('capPill').setAttribute('y',top-26);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+22+nw/2);$('capName').setAttribute('y',top+3);cg.removeAttribute('transform');cg.setAttribute('opacity',clamp((t-cp[0])/.08))};
if(location.hash==='#temiz')drawCap=()=>{$('cap').style.display='none'};
{const r0=render;render=T=>{r0(T);const no=IC(T,[EMI,tV],[aR(63,.1),tG],[aR(88,0),tN],[tC,tB],[tDi,tTe]);for(const e of document.querySelectorAll('.shd'))e.style.visibility=no?'hidden':''}}

import {T} from './ortak.js';import {yap,Kar} from './karakter.js';import {kur,orgu,par3,rkutu,MT,tup} from './dunya.js';import {demlik,bardak,kubo,gecegoz,yanki,sokucu,kilim,moloz} from './yeni.js';
const q=new URLSearchParams(location.search),W=+q.get('w')||1920,H=+q.get('h')||1080,NE=q.get('s')||'koy';
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);document.body.appendChild(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,300),ge=NE!=='koy';
S.fog=new T.Fog(ge?0x5a6cc0:0xcfeaf8,42,130);const gun=new T.DirectionalLight(ge?0xc6d2ff:0xfff0d0,ge?2.3:2.6);gun.position.set(-9,17,14);gun.castShadow=true;gun.shadow.mapSize.set(4096,4096);Object.assign(gun.shadow.camera,{left:-17,right:17,top:17,bottom:-14,near:1,far:70});gun.shadow.bias=-.0005;gun.shadow.normalBias=.035;gun.target.position.set(0,0,-3);S.add(gun,gun.target,new T.HemisphereLight(ge?0xb9b6ff:0xe2f6ff,ge?0x4d5a86:0x93a878,ge?1.7:1.8));
const koy=(c,x,y,z,ry,yy,s={})=>{c.kok.position.set(x,y,z);c.kok.rotation.y=ry;c.ic.position.y=yy;c.sekil(0);const o={gz:[0,0],lid:0,ky:0,ka:0,ag:'gul',aa:1,pk:1,...s};if(c.yuz)c.cizYuz(g=>c.yz(g,o),0);if(c.kol.length)c.kolCiz(s.kol||[[c.om[0]+.18,c.om[1]-.18,c.om[2]+.2],[c.om[0]+.18,c.om[1]-.18,c.om[2]+.2]],c.om);return c};
const buhar=(x,y,z,n=5)=>{const m=new T.MeshLambertMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.35,transparent:true,opacity:.85});for(let i=0;i<n;i++){const o=new T.Mesh(new T.SphereGeometry(.1+i*.055,14,10),m);o.position.set(x+.13*i+Math.sin(i*1.7)*.1,y+i*.26,z);S.add(o)}};
let DU;const bos=(x,z)=>z>-1.5&&z<5&&Math.abs(x)<9.5;if(NE==='koy'){DU=kur(S,{yol:1,bos,baca:(x,y,z)=>buhar(x,y,z,6)});
 const O=yap(S);
 const m=demlik(S,{c1:0xF5B63E,c2:0xC9362F,muhtar:1});koy(m,-.35,0,1.6,.05,.86,{ag:'kah',kol:[[.95,.35,.62],[.8,-.38,.75]]});buhar(.95,1.75,1.6);
 koy(demlik(S,{c1:0x4FB6E3,c2:0x24508F}),-2.75,0,-.4,.25,.86,{ag:'ac',gz:[.5,0]});koy(demlik(S,{c1:0xF08FB0,c2:0x9B2F5E}),2.15,0,-.8,-.15,.86,{ag:'gul',gz:[-.4,0]});koy(demlik(S,{c1:0x7CC96B,c2:0x2F6B3F}),-5.4,0,-2.4,.35,.86,{ag:'o',ky:.06});
 koy(bardak(S),-1.85,0,2.9,.2,.62,{ag:'kah'});koy(bardak(S),1.3,0,3.0,-.2,.62,{ag:'gul',gz:[-.5,.4]});
 const k=kubo(S);koy(k,3.45,0,1.7,-.25,1.1,{lid:.22,ky:.02,ka:.2,gz:[-.5,.1],kol:[[.98,-.42,.62],[.98,-.42,.62]]});k.ac(.75);
 koy(O.P,-4.6,0,1.3,.4,.95,{ag:'kah',gz:[.4,0],kol:[[1.0,-.3,.35],[1.15,.55,.3]]});koy(O.T,-7.0,0,1.2,.45,.82,{ag:'kah',gz:[.4,.1],kol:[[1.0,.4,.3],[1.0,.5,.3]]});koy(O.H,6.05,.0,.2,-.4,1.1,{ag:'ac',gz:[-.4,0]});koy(O.B,7.6,0,1.0,-.45,.92,{ag:'gul',gz:[-.4,0]});koy(O.D,-3.35,0,3.2,.3,.575,{ag:'gul'});koy(O.N,5.9,0,3.4,-.3,.76,{ag:'gul'});koy(O.C,-5.35,0,3.6,.3,.67,{lid:1,ag:'w',uyku:1});
 cam.fov=39.5;cam.updateProjectionMatrix();cam.position.set(0,3.5,15.5);cam.lookAt(0,1.75,-1)}
else if(NE==='canavar'){DU=kur(S,{gece:1,yol:1,bos,gok:['#8FA6E8','#4A5DB8','#1E2A6E'],gunes:[24,34,-120],baca:(x,y,z)=>buhar(x,y,z,5)});
 const O=yap(S);for(const k in O)O[k].kok.visible=false;
 const g=gecegoz(S);koy(g,-4.75,0,-.2,.28,1.62,{kol:[[.75,.05,.75],[.8,.3,.8]]});g.gz[0].ciz(.95,.5,-.2);g.gz[1].ciz(.95,.5,-.2);g.gz[2].ciz(0);
 const y=yanki(S);koy(y,-1.65,0,.6,.15,1.38,{kol:[[.85,-.25,.55],[.95,-.1,.8]]});y.mas.position.set(.95,.78,.85);y.mas.rotation.set(0,-.1,-.12);y.hal.forEach((h,i)=>{h.position.x=0});
 const k=kilim(S);koy(k,1.75,0,.3,-.12,0,{gz:[-.2,0]});
 const s=sokucu(S,{tas:[.0,1.62,.2]});koy(s,4.45,0,1.0,-.25,1.2);s.tig[0].rotation.set(.1,0,.08);s.tig[1].rotation.set(.1,0,-.08);
 cam.fov=28.5;cam.updateProjectionMatrix();cam.position.set(0,2.7,14.8);cam.lookAt(-.1,1.85,-1)}
else{DU=kur(S,{gece:1,ev:[],gok:['#FFC79A','#E58AA0','#5A56A8'],gunes:[-34,36,-120]});const O=yap(S);for(const k in O)O[k].kok.visible='PTBHDNC'.includes(k);const m=moloz(S);koy(m,0,0,-5.5,-.08,5.02);
 koy(O.P,-1.2,0,6.4,.1+Math.PI*.86,.95,{});koy(O.T,.6,0,6.9,Math.PI,.82,{});koy(O.H,2.7,0,6.2,-Math.PI*.86,1.1,{});koy(O.B,-3.1,0,6.7,Math.PI*.82,.92,{});koy(O.D,1.6,0,7.7,Math.PI*1.1,.575,{});koy(O.N,-2.2,0,7.8,Math.PI*.9,.76);koy(O.C,4.2,0,7.4,-Math.PI*.8,.67,{lid:1,ag:'w',uyku:1});const k=kubo(S);koy(k,-5.0,0,6.0,Math.PI*.8,1.1,{});
 cam.position.set(.6,3.0,19);cam.lookAt(0,4.0,-3)}
window.kamera=(p,h,f)=>{cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...h);R.render(S,cam)};
document.fonts.ready.then(()=>{R.render(S,cam);window.hazir=true});

/* bosluk testi: bloklarin arka yuzu gorunurse mor yanar */
window.bosluk=(p,h,f)=>{const eski=[];S.traverse(o=>{if(o.isMesh||o.isInstancedMesh){if(o.userData.blok){eski.push([o,o.material]);const a=new T.Mesh(o.geometry,new T.MeshBasicMaterial({color:0xff00ff,side:T.BackSide,fog:false,toneMapped:false}));a.userData.gec=1;eski.push([o,null,a])}else{eski.push([o,'gor',o.visible]);o.visible=false}}});for(const e of eski)if(e[2]&&e[1]===null)S.add(e[2]);const bg=S.background;S.background=new T.Color(0x000000);const fg=S.fog;S.fog=null;cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...h);R.shadowMap.autoUpdate=false;R.render(S,cam);const gl=R.getContext(),w=gl.drawingBufferWidth,hh=gl.drawingBufferHeight,b=new Uint8Array(w*hh*4);gl.readPixels(0,0,w,hh,gl.RGBA,gl.UNSIGNED_BYTE,b);let n=0,d=0;for(let i=0;i<b.length;i+=4){if(b[i]>250&&b[i+1]<5&&b[i+2]>250)n++;else if(b[i]+b[i+1]+b[i+2]>0)d++}for(const e of eski){if(e[1]==='gor')e[0].visible=e[2];else if(e[1]===null)S.remove(e[2])}S.background=bg;S.fog=fg;R.shadowMap.autoUpdate=true;return [n,d]};window.DU=DU;
window.boyut=(w,h)=>{R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};

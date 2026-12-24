import {T,rnd,clamp,lerp,ss,doku} from './ortak.js';
/* ---- dokular (kendi cizimimiz) ---- */
const pal=(L,s,ek)=>{const r=rnd(s),M=[...Array(256)].map(()=>L[Math.floor(r()*L.length)]);return doku((x,y)=>(ek&&ek(x,y,r))||M[y*16+x])};
const G=['#5fc24a','#68cc50','#74d658','#59b845','#6fd054'],D=['#9b6a43','#a8744a','#8d5f3c','#a36f46'],S=['#8f95a3','#9aa0ae','#858b99','#a3a9b6'];
const cevher=(a,b)=>(x,y)=>{const p=[[4,4],[11,6],[6,11],[12,12]];for(const [q,w] of p){const d=Math.abs(x-q)+Math.abs(y-w);if(d<=1)return a;if(d===2)return b}};
export const DK={
 cimT:pal(G,1),cimY:pal(D,2,(x,y)=>{const e=4+[0,1,0,2,1,0,1,2,0,1,0,2,1,0,1,0][x];if(y<e)return G[(x*7+y*3)%5]}),top:pal(D,3),tas:pal(S,4,(x,y)=>(y===5&&x>2&&x<9)||(y===11&&x>8)?'#7b8190':0),
 altin:pal(S,5,cevher('#ffe063','#f0a81f')),mavi:pal(S,6,cevher('#8ff0ff','#2fb7e6')),pembe:pal(S,7,cevher('#ffc0ea','#ec5fb4')),
 govY:pal(['#8a5a34','#7c4f2c','#956339'],8,(x)=>x%5===0?'#6b4325':0),govT:pal(['#c99a63','#d3a56d'],9,(x,y)=>{const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5))|0;return d===7?'#7c4f2c':d%3===2?'#b18350':0}),
 yap:pal(['#3da64a','#48b554','#369741','#54c25e','#2f8a3a'],10),yapP:pal(['#ff9ecf','#ff8ac4','#ffb3da','#f777b6'],11),kar:pal(['#ffffff','#f2f8ff','#e6f1ff'],12),kum:pal(['#f3dc97','#ecd189','#f8e4a6'],13),
 tahta:pal(['#d49a57','#cb914f','#dba363'],14,(x,y)=>y%5===4?'#a8703a':0),catiB:pal(['#e2574c','#d64b41','#ec665a'],15,(x,y)=>y%4===3?'#b23a32':0),cam:doku((x,y)=>x<2||y<2||x>13||y>13?'#a8703a':(x+y)%9<2?'#eafcff':'#9be2ff'),
 kris:pal(['#3fe0ff','#6aeaff','#28c8f0','#a5f4ff'],16,(x,y)=>x===0||y===0?'#c9faff':x===15||y===15?'#1597c9':0),bulut:pal(['#ffffff','#fafdff'],17)};
const AD=['','cim','top','tas','altin','mavi','pembe','gov','yap','yapP','kar','kum','tahta','cati','cam','kris'];
const YUZ=(b,f)=>b===1?(f===2?'cimT':f===3?'top':'cimY'):b===7?(f===2||f===3?'govT':'govY'):b===13?'catiB':AD[b];
const X0=-28,X1=28,Y0=-8,Y1=26,Z0=-46,Z1=8,NX=X1-X0+1,NY=Y1-Y0+1,NZ=Z1-Z0+1;
const n2=(x,z)=>Math.sin(x*.23+1.3)*Math.cos(z*.19+.4)+.5*Math.sin(x*.51-z*.37)+.35*Math.cos(z*.71+x*.13);
export const BOM=[0,0,1.6];
export function kur(scene){
 const V=new Uint8Array(NX*NY*NZ),at=(x,y,z)=>(x-X0)+NX*((y-Y0)+NY*(z-Z0)),get=(x,y,z)=>x<X0||x>X1||y<Y0||y>Y1||z<Z0||z>Z1?0:V[at(x,y,z)],set=(x,y,z,b)=>{if(!(x<X0||x>X1||y<Y0||y>Y1||z<Z0||z>Z1))V[at(x,y,z)]=b};
 const r=rnd(77),HM={};
 for(let x=X0;x<=X1;x++)for(let z=Z0;z<=Z1;z++){
  let h=0;if(z>4)h=z===5&&Math.abs(x)%5!==2?-3:-6;else{const yan=Math.max(0,Math.abs(x)-5),ar=Math.max(0,-z-8);h=Math.round(clamp(yan*.55+ar*.2,0,5)*(.75+.4*n2(x,z))*.6+(ar>0?clamp(ar*.12,0,2)*n2(x*1.4,z)*.6:0));if(yan<1&&ar<1)h=0;const m=Math.max(0,-z-22);if(m>0)h=Math.max(h,Math.round(clamp(m*1.25,0,15)*(.55+.45*Math.abs(Math.sin(x*.21+.8)))+n2(x,z)*1.5));h=Math.max(h,z>-9?0:-1);if(z<=-1)h+=1}if(z===5&&x>=-1&&x<=3)h=-1;if(z===6&&x>=0&&x<=2)h=-3;
  HM[x+','+z]=h;
  for(let y=Y0;y<h;y++){const d=h-1-y,yk=h>9;let b=d===0?(yk?10:h>7?3:1):d<3&&!(h>7)?2:3;if(z>4)b=d===0?11:d<2?11:3;if(b===3&&z>2){const q=r();b=q<.06?4:q<.11?5:q<.16?6:3}set(x,y,z,b)}}
 const agac=(x,z,b=8,bo=4,g=2)=>{const h=HM[x+','+z];for(let i=0;i<bo;i++)set(x,h+i,z,7);for(let a=-g;a<=g;a++)for(let c=-g;c<=g;c++)for(let e=0;e<4;e++){const k=e<2?g:e===2?g-1:Math.max(0,g-2)+.5;if(Math.abs(a)>k||Math.abs(c)>k)continue;if(Math.abs(a)===g&&Math.abs(c)===g&&r()<.75)continue;if(!get(x+a,h+bo-2+e,z+c))set(x+a,h+bo-2+e,z+c,b)}};
 agac(-5,-6,8,4);agac(5,-8,9,5);agac(-8,-11,9,4);agac(9,-12,8,5);agac(-4,-15,8,4);agac(6,-17,8,4);agac(-11,-4,8,4);agac(10,-4,9,4);agac(1,-19,9,4);agac(-9,-20,8,5);
 /* minik ev */{const ox=-7,oz=-13,h=Math.max(HM['-7,-13'],0);for(let a=0;a<5;a++)for(let c=0;c<4;c++)for(let e=-2;e<3;e++){if(a===0||a===4||c===0||c===3||e<0)set(ox+a-1,h+e,oz-c,(e===1&&c===0&&(a===1||a===3))?14:12)}for(let e=0;e<3;e++)for(let a=e-1;a<6-e;a++)for(let c=-1;c<5;c++)set(ox+a-1,h+3+e,oz-c,13)}
 /* ucan ada */{const cx=6,cy=13,cz=-19;for(let a=-4;a<=4;a++)for(let c=-3;c<=3;c++)for(let e=0;e<5;e++){const k=4.3-e*1.05+n2(a*3,c*3)*.3;if(a*a+c*c*1.5<k*k)set(cx+a,cy-e,cz+c,e===0?1:e<2?2:(r()<.15?5:3))}HM[cx+1+','+cz]=cy+1;agac(cx+1,cz,9,3);}
 {const cx=-6,cy=16,cz=-27;for(let a=-3;a<=3;a++)for(let c=-2;c<=2;c++)for(let e=0;e<4;e++){const k=3.4-e;if(a*a+c*c*1.4<k*k)set(cx+a,cy-e,cz+c,e===0?1:e<2?2:3)}HM[cx+','+cz]=cy+1;agac(cx,cz,8,3,1)}
 /* kedi kaidesi + kenar bloklari */
 set(-4,0,3,1);set(-4,0,2,3);set(-5,0,2,1);set(-4,0,1,1);set(4,0,2,1);set(4,1,-2,1);set(4,1,-3,1);set(4,2,-3,5);
 /* portal cercevesi */const pr=[];for(let a=-3;a<=3;a++)for(let e=0;e<7;e++){const d=Math.hypot(a,e-3);if(d>2.55&&d<3.45)set(a,e+1,-6,15)}
 const mats={},ag=new T.Group();
 const yuzler=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]],UV=[[0,0],[1,0],[1,1],[0,1]];
 const orgu=()=>{const B={};for(let z=Z0;z<=Z1;z++)for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const b=get(x,y,z);if(!b)continue;const ton=.94+.1*(((x*73856093^y*19349663^z*83492791)>>>0)%97/97);
   for(let f=0;f<6;f++){const [n,c]=yuzler[f];if(get(x+n[0],y+n[1],z+n[2]))continue;if(f===5||(f===3&&y<5))continue;const q=B[YUZ(b,f)]??={p:[],n:[],u:[],c:[],i:[]},v=q.p.length/3,ao=[];
    for(let k=0;k<4;k++){const o=c[k],s=o.map((w,j)=>n[j]?0:w?1:-1),ax=[0,1,2].filter(j=>!n[j]),e=[x+n[0],y+n[1],z+n[2]],A=[...e],C=[...e],E=[...e];A[ax[0]]+=s[ax[0]];C[ax[1]]+=s[ax[1]];E[ax[0]]+=s[ax[0]];E[ax[1]]+=s[ax[1]];const a=!!get(...A),d=!!get(...C),g=!!get(...E),w=(a&&d)?0:3-a-d-g;ao.push(w);const l=[.5,.68,.85,1][w]*ton;q.p.push(x+o[0]-.5,y+o[1],z+o[2]-.5);q.n.push(...n);q.u.push(...UV[k]);q.c.push(l,l,l)}
    if(ao[0]+ao[2]>ao[1]+ao[3])q.i.push(v,v+1,v+2,v,v+2,v+3);else q.i.push(v+1,v+2,v+3,v+1,v+3,v)}}
  const g=new T.Group();for(const k in B){const q=B[k],e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));e.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));e.setAttribute('color',new T.Float32BufferAttribute(q.c,3));e.setIndex(q.i);const m=mats[k]??=new T.MeshLambertMaterial({map:DK[k],vertexColors:true,...(k==='kris'?{emissive:0x1fa8d8,emissiveIntensity:.55}:{})});const o=new T.Mesh(e,m);o.castShadow=k!=='tas';o.receiveShadow=true;g.add(o)}return g};
 const A=orgu();for(let x=-3;x<=3;x++)for(let y=-3;y<0;y++)for(let z=-1;z<=4;z++){const d=Math.hypot(x-BOM[0],(y+.6)*1.25,z-BOM[2]);if(d<1.72)set(x,y,z,0)}
 for(let x=-3;x<=3;x++)for(let z=0;z<=4;z++)for(let y=-1;y>-5;y--)if(get(x,y,z)){if(Math.hypot(x-BOM[0],z-BOM[2])<2.0&&!get(x,y+1,z)&&y<0)set(x,y,z,y===-1?1:3);break}
 const Bb=orgu();Bb.visible=false;ag.add(A,Bb);scene.add(ag);
 /* bitkiler */
 const box=new T.BoxGeometry(1,1,1),dm=new T.Object3D(),cic=[],r3=rnd(9);for(let i=0;i<230;i++){const x=(r3()-.5)*15,z=4.3-r3()*15,ix=Math.round(x),iz=Math.round(z),h=HM[ix+','+iz];if(h===undefined||z>4.35||(z>1.2&&z<3.95&&Math.abs(x)<3.6)||(z>-3.6&&z<=1.2&&Math.abs(x)<3.7)||get(ix,h,iz)||Math.abs(x)<3.2&&z<-4.6&&z>-7)continue;cic.push([x,h,z,r3()])}
 const ot=new T.InstancedMesh(box,new T.MeshLambertMaterial({color:0xffffff}),cic.length*3+cic.length*2);let ii=0;const cl=new T.Color(),RC=['#ff6fa3','#ffd84a','#ffffff','#b48cff','#ff8a4a'];
 for(const [x,h,z,q] of cic){if(q<.45){const c=RC[(q*100|0)%5];dm.position.set(x,h+.22,z);dm.scale.set(.07,.44,.07);dm.updateMatrix();ot.setMatrixAt(ii,dm.matrix);ot.setColorAt(ii++,cl.set('#3f9a3c'));dm.position.y=h+.5;dm.scale.set(.3,.13,.3);dm.updateMatrix();ot.setMatrixAt(ii,dm.matrix);ot.setColorAt(ii++,cl.set(c));dm.position.y=h+.58;dm.scale.set(.12,.12,.12);dm.updateMatrix();ot.setMatrixAt(ii,dm.matrix);ot.setColorAt(ii++,cl.set(c==='#ffd84a'?'#d9772a':'#ffe14a'))}else for(let k=0;k<3;k++){const hh=.2+.22*((q*37+k*.31)%1);dm.position.set(x+(k-1)*.13,h+hh/2,z+(k%2)*.1);dm.scale.set(.075,hh,.075);dm.updateMatrix();ot.setMatrixAt(ii,dm.matrix);ot.setColorAt(ii++,cl.set(['#4fb243','#7fdc5e','#5cc04c'][k]))}}ot.count=ii;ot.receiveShadow=true;scene.add(ot);
 /* su + selale */
 const suD=doku((x,y)=>(x*3+y*5+(y%4)*2)%13<2?'#c9f6ff':(x+y*3)%7<2?'#58c8f5':'#3fb4ec');suD.repeat.set(40,14);const su=new T.Mesh(new T.PlaneGeometry(60,20),new T.MeshLambertMaterial({map:suD,transparent:true,opacity:.88}));su.rotation.x=-Math.PI/2;su.position.set(0,-4.4,14.6);scene.add(su);
 const sD=doku((x,y)=>(x*5+((y+x*3)%8))%7<2?'#e9fcff':x%3?'#7fdcff':'#55c6f7');sD.repeat.set(1,9);const sel=new T.Mesh(new T.BoxGeometry(1.5,13,.35),new T.MeshLambertMaterial({map:sD,transparent:true,opacity:.92,emissive:0x2a7fb0,emissiveIntensity:.3}));sel.position.set(5.3,7,-15.4);scene.add(sel);
 /* gok, gunes, bulut */
 const gok=new T.Mesh(new T.SphereGeometry(140,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=clamp(p.y*2.1+.05,0.,1.);vec3 a=vec3(.80,.95,1.),b=vec3(.30,.70,.98),c=vec3(.13,.42,.90);vec3 k=h<.45?mix(a,b,h/.45):mix(b,c,(h-.45)/.55);gl_FragColor=vec4(k,1.);}'}));gok.material.toneMapped=false;scene.add(gok);
 const gn=new T.Group();for(const [s,c,z] of [[15,0xfff0a0,0],[11,0xffe05a,.2],[8,0xfff6c4,.4]]){const m=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({color:c,fog:false,transparent:s===15,opacity:s===15?.45:1,toneMapped:false}));m.position.z=z;gn.add(m)}gn.position.set(-1.5,33,-90);scene.add(gn);
 const bl=[],r2=rnd(5);for(let i=0;i<9;i++){const g=new T.Group();for(let k=0;k<6;k++){const m=new T.Mesh(box,new T.MeshLambertMaterial({color:0xffffff,emissive:0xbfdcf5,emissiveIntensity:.45,fog:false}));m.scale.set(3+r2()*4,1.2+r2()*1.1,3+r2()*2);m.position.set((k-3)*1.7,(k%2)*.8,(r2()-.5)*2);g.add(m)}const o={g,x:(i%2?1:-1)*(9+r2()*26),y:17+r2()*16,z:-45-r2()*32,v:.5+r2()*.4};g.position.set(o.x,o.y,o.z);bl.push(o);scene.add(g)}
 /* portal girdabi */
 const pu={t:{value:0},g:{value:1}},por=new T.Mesh(new T.CircleGeometry(2.75,40),new T.ShaderMaterial({uniforms:pu,transparent:true,side:T.DoubleSide,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float t,g;void main(){vec2 q=floor(u*22.)/22.;float r=length(q),a=atan(q.y,q.x);float s=sin(a*3.+r*11.-t*9.)*.5+.5;float w=sin(a*5.-r*15.+t*6.)*.5+.5;vec3 c=mix(vec3(.45,.26,.88),vec3(.86,.42,.86),s);c=mix(c,vec3(.45,.95,1.),w*w*.7);c=mix(vec3(1.,1.,.92),c,smoothstep(0.,.55,r));if(r>g)discard;gl_FragColor=vec4(c,.96);}`}));por.position.set(0,4.5,-6);scene.add(por);
 return {HM,get,krater:b=>{A.visible=!b;Bb.visible=b},tik:t=>{suD.offset.set(t*.05,t*.12);sD.offset.y=t*1.1;pu.t.value=t;pu.g.value=1.02*(1-ss(2.35,2.75,t));por.visible=t<2.76;for(const o of bl)o.g.position.x=o.x+t*o.v;gn.rotation.z=Math.sin(t*.5)*.04},pu,A,Bb};
}

/* YARIŞMA: motor üstü bağlar (dir.js + usta.js + hoppo.js + dino.js'den sonra) */
const KST={el:{}};
const gorun=(id,t)=>cek(t).v.includes(id);
{const k0=track;track=function(id,t){const w=k0(id,t);return YK[id]?{...w,y:YK[id](t)+w.mvx.dy*0}:w}}
/* çekim odağı: belirli yükseklik ekranda sabit; platform/vinç/düşüş kayması eklenir */
{const c0=cam0;cam0=function(t){const c=c0(t),s=SHOTS[c.i];return {...c,gs:s.y0+(s.a0+(s.sp?s.sp(t):0))*c.z}}}
/* durağan katmanlar bir kez çizilir */
const SETK={};for(const [k,f] of [['gok',YRS.gok],['arena',YRS.arena],['s0',()=>YRS.seyirci(0)],['s1',()=>YRS.seyirci(1)],['s2',()=>YRS.seyirci(2)],['kenar',YRS.kenar]]){const g=el('g',{id:'SETK_'+k});g.innerHTML=f();$('L2').parentNode.insertBefore(g,$('L2'));SETK[k]=g}
const COS=t=>{let v=0;for(const [a,b,g] of [[0,1.6,.8],[10.2,12,1],[17.5,20.4,1],[25.7,26,1],[42.4,48.1,1],[55.2,55.75,1]])v=Math.max(v,g*clamp((t-a)/.15)*clamp((b-t)/.3));return v};
for(const w in DATA.VIS||{}){const v=DATA.VIS[w],N=v.length,on=i=>v[i]&&v[i]!=='X';for(let i=1;i<N;i++)if(!on(i)&&on(i-1)){let j=i;while(j<N&&!on(j))j++;if(j<N&&j-i<=3)for(let k=i;k<j;k++)v[k]='A';i=j}
 for(let i=1;i<N-1;i++)if(on(i)&&!on(i-1)&&!on(i+1))v[i]='X'}
{const a0=amp;amp=(w,t)=>{const a=a0(w,t);return a>0&&a<.13?.13:a}}
const DSM={B:[OL.B0,OL.B1],T:[OL.T0,OL.T1],PA:[OL.P0,OL.P1],PH:[OL.H0,OL.H1]};
{const b1=bodyCommon;bodyCommon=(id,t,o,d)=>{const c=BLKT(t),b=b1(id,t,o,d);let r=b.rot,x=b.px-o[id].x,n=1;for(let k=1;k<7;k++){const u=t-k/60+1e-6;if(u<c)break;const O=POS(u),q=b1(id,u,O,d);r+=q.rot;x+=q.px-O[id].x;n++}b.rot=r/n;b.px=o[id].x+x/n;
 const D_=DSM[id];if(D_&&t>D_[0]&&t<D_[1]+1.4&&(id!=='B'||t<5)){const u=t-D_[1];if(u<0){const q=clamp((t-D_[0])/.12);b.sy*=1+.09*q;b.sx*=1-.06*q;b.rot+=7*Math.sin((t-D_[0])*13)*q}else{const w=Math.exp(-4.2*u)*Math.sin(13*u+1.2);const g=clamp(u/.066);b.sy*=lerp(1.09,1-.17*w,g);b.sx*=lerp(.94,1+.13*w,g)}}
 if(JOL(id,t)){b.rot+=2.2*Math.sin(t*1.9+id.charCodeAt(0));if(o[id])b.sy*=1+.012*Math.sin(t*4.2)}return b}}
/* gölge yalnız basılan yerde */
{const d0=drawPofi;drawPofi=function(t,p,o){show('JcapP',CUR==='PA'&&JOL('PA',t-.05));show('JcapH',CUR==='PH'&&JOL('PH',t-.05));d0(t,p,o);KST.el[CUR]=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')])}}
{const d0=drawPitir;drawPitir=function(t,q,o){show('JcapT',JOL('T',t-.05));d0(t,q,o)}}
const N_YON=t=>{const k=tkv('N','look',t,'CAM').v,x=track('N',t).x;const h=k==='PH'?400:k==='PA'?290:k==='T'?track('T',t).x:k==='C'?552:k==='CAM'?x:k==='EK'?545:k==='ROW'?560:Array.isArray(k)?k[0]:x;return clamp((h-x)/330,-1,1)*.8};
{const D0=dinoSVG,d1=DinoS;DinoS=(id,t,o)=>{let yw=0;for(let k=0;k<10;k++)yw+=N_YON(Math.max(BLKT(t)+1e-4,t-k*.02))/10;const e=tkv(id,'emo',t,'neutral').v;dinoSVG=p=>D0({...p,yaw:yw,el:[.05,LEV(t)],kas:0,mouth:e==='excited'?'open':'smile'});const n=d1(id,t,o);dinoSVG=D0;return n}}
const BKAS={anger:-1,focus:-.8,suspicion:-.75,effort:-1,deadpan:-.35,proud:-.3,mischief:-.55,sad:1,fear:1,nervous:.9,disappointed:.75,shock:.55,surprise:.3,relief:.45,confusion:.4,curiosity:.1},BYUK={shock:-16,surprise:-14,excited:-12,happy:-7,awe:-14,fear:-10,curiosity:-9,proud:-5,confusion:-6,deadpan:7,sleep:4,anger:4,focus:4},BAGZ={sad:'huz',disappointed:'huz',fear:'dal',nervous:'dal',anger:'duz',focus:'duz',suspicion:'duz',deadpan:'duz',effort:'dis',shock:'o',surprise:'o',awe:'o',confusion:'dal'};
const KASR=/<path d="M[-\d.]+ [-\d.]+ Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+" fill="none" stroke="#[0-9A-Fa-f]+" stroke-width="9" stroke-linecap="round"\/>/g;
let BIDT=0;
const BDY=t=>tkv('B','emo',t,'neutral').v,BORT=(M,t)=>{let s=0;const b=BLKT(t);for(let k=0;k<10;k++)s+=M[BDY(Math.max(b+1e-4,t-k/60))]||0;return s/10};
{const b0=bidikSVG;bidikSVG=function(o){const t=BIDT,kas=BORT(BKAS,t),yk=BORT(BYUK,t),ag=BAGZ[BDY(t)]||'gul';let h=b0({...o,prop:t*7,mouth:'smile',brow:0,worry:0});
 const EY=-262,kb=(x,s)=>{const d=kas*13*s,y=EY-64+yk;return `<path d="M${x-34} ${y+d} Q${x} ${y-14+Math.abs(kas)*6} ${x+34} ${y-d}" fill="none" stroke="${INK}" stroke-width="9.01" stroke-linecap="round"/>`};
 h=h.replace(KASR,'');if(!(o.amp>.1)){const m={gul:null,duz:'<path d="M-20 -178 H20"',huz:'<path d="M-26 -168 Q0 -190 26 -168"',dal:'<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0"'}[ag];if(m)h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"/,m);else if(ag==='o')h=h.replace(/<path d="M-24 -184 Q0 -164 24 -184"[^>]*>/,`<ellipse cy="-176" rx="13" ry="16" fill="#8A2A3E" stroke="${INK}" stroke-width="7"/>`)}
 const j=h.indexOf('<path d="M-4 -98');h=h.slice(0,j)+kb(-58,1)+kb(58,-1)+h.slice(j);if(JOL('B',t-.05)){const i=h.lastIndexOf('</g>');h=h.slice(0,i)+YRS.jB+h.slice(i)}return h}}
{const b1=BS;BS=(id,t,o)=>{BIDT=t;return b1(id,t,o)}}
/* ---- MIRMIR'IN OYUNU (iskelet: motor2d/src/kedi.js) ----
   Hep uyur ama durmaz: nefes, uyku balonu, seslere kulak/kuyruk tepkisi, mırıldarken hamur yoğurma, düğmeye uykuda uzanıp ıskalama, sonunda basma, taç, tek gözle kurnaz bakış. */
{const c0=CSt;CSt=function(t,o){const c=c0(t,o);c.sc*=CSC;c.pose='loaf';c.eyes='closed';c.crown=false;return c}}
const MSES=[[5.4,1,.7],[7.0,-1,.5],[7.45,1,.6],[9.72,-1,1],[10.26,1,1],[12.02,-1,.6],[13.7,1,.6],[15.55,1,.6],[16.7,-1,1.3],[17.56,1,1],[19.3,-1,.6],[20.7,1,.6],[22.4,-1,.5],[23.44,1,1.1],[24.56,-1,1],[25.3,1,1.4],[25.76,-1,1.2],[27.9,1,.6],[29.0,-1,.8],[30.3,1,.5],[34.2,1,.8],[36.2,-1,.6],[37.2,1,.7],[38.5,-1,.6],[39.3,-1,1.2],[40.0,1,.7],[40.86,1,1],[41.36,-1,1.1],[43.24,1,1.2],[43.24,-1,1.2],[45.3,1,1],[45.9,-1,.7],[50.4,1,.6],[52.0,-1,.6],[53.7,1,1],[54.62,-1,1.3],[55.22,1,1.3],[56.0,-1,.6],[57.0,1,.9]];/* an, kulak (-1 sol, 1 sağ), güç */
const BPOP=[16.7,25.3,31.36,39.3,41.36,43.0,45.2,54.62];/* uyku balonu patlar */
const KUYV=[[7.4,.7],[10.26,.9],[13.2,.6],[16.72,1.2],[19.0,.6],[22.0,.6],[25.32,1.2],[28.1,.7],[30.0,.6],[34.6,.8],[36.6,.7],[38.1,.7],[39.32,1.1],[40.3,.7],[43.24,1.3],[45.4,1],[47.6,.8],[50.0,.6],[53.72,.8],[55.24,1.1],[57.0,.8]];
const KSC=DNA.cat.base*CSC,PDR=[101,-8],PDG=[52/KSC,(30-14-3.5)/KSC-15],PDB=[52/KSC,(30-14+13-3.5)/KSC-13];/* sağ pati: tabla kenarı, düğmenin üstü, basılı */
/* sağ patinin yolu [x,y]; av: avuç görünür, ac: parmaklar açık */
const PYOL=t=>{const c=KR(CT.v),z=KR(CT.w);if(t>=OL.PATI)return {x:PDB[0],y:lerp(PDG[1],PDB[1],clamp((t-OL.PATI)/.05))-5*MRM.dalga(t,OL.PATI+.05,30,9),av:0,ac:0,sq:1-.2*Math.exp(-(t-OL.PATI)*7)};
 if(t>=c-1e-6){/* basış: kalk → en tepede dur → hızla in */const u=KF([[c-.02,.52],[c+.12,1,easeOut],[OL.PATI-.1,1.03],[OL.PATI,0,v=>v*v]],t);return {x:lerp(PDG[0],128,Math.sin(Math.min(1,u)*PI/2)),y:lerp(PDG[1],-124,u),av:clamp((u-.25)*3),ac:clamp((u-.5)*2.2),sq:1}}
 /* uykuda düğmeyi arar: iki kez uzanır, değmeden döner */
 const a=KF([[37.85,0],[38.3,1],[38.62,1],[38.95,0],[39.5,0],[39.72,.55],[39.95,.05],[40.1,.62],[40.34,.05],[40.55,.3],[40.74,.3]],t),b=KF([[37.85,0],[38.3,0],[38.62,0],[38.95,1],[39.36,1],[39.5,.9],[41.0,.9]],t);
 if(t>37.85&&t<41.8){const w=clamp((t-38.1)/.2)*clamp((38.75-t)/.2);return {x:lerp(lerp(PDR[0],134,a),PDG[0],b*(1-a))+7*Math.sin(t*15)*w,y:lerp(lerp(PDR[1],-96,a),-3,b*(1-a)),av:clamp((a-.3)*3),ac:.5*w*(1+Math.sin(t*15)),sq:1}}
 return {x:PDR[0],y:PDR[1],av:0,ac:0,sq:1}};
const TACT=46.84,GOZT=[47.34,47.92];
MIRMIR=function(t,p){const N=MRM.nefes(t),Ng=MRM.nefes(t-.22),D=MRM.dalga,mr=ICI(t,[34.9,37.64])?clamp((t-34.9)/.4):ICI(t,[37.64,40.74])?.7:t>43.35&&t<49?.8:0,cb=KR(CT.v),kal=KF([[31.3,0],[31.5,1],[33.0,.75],[33.6,0]],t);/* kal: yükselirken basınç */
 p.nef=N;let y=2,x=0,r=0,yw=.12,pt=.55;
 /* baş: yavaşça düşer, irkilip kalkar */const P=6.1,u=((t+1.3)%P)/P,dus=u<.86?easeIO(u/.86):1-back(clamp((u-.86)/.09)),sus=clamp((t-37.7)/.4)*clamp((43.9-t)/.4)||0;const du=dus*(1-Math.max(sus,ICI(t,[42.9,49])?1:0));
 y+=7*du;r+=6.5*du;pt+=.25*du;x+=3*du;y+=-2.5*(Ng-.5);r+=1.3*Math.sin(t*.9);
 /* mırıltı titremesi */x+=.9*mr*Math.sin(t*52);
 p.kul=[4*Ng,4*Ng];for(const [a,s,g] of MSES){const q=D(t,a,34,8.5)*24*g;p.kul[s<0?0:1]+=q;p.kul[s<0?1:0]+=q*.25;r+=D(t,a+.03,20,7)*2.6*g*s;y-=Math.abs(D(t,a,12,9))*5*g}
 p.biy=.35*Math.sin(t*2.3)+D(t,16.7,30,5)*1.4+D(t,25.76,30,5)*1.4+kal*.5;
 const [b,pa]=MRM.bal(t,BPOP);p.bal=b*clamp((kal-.02)*-9+1);p.pat=pa;
 p.agiz='o';p.ag=1-N;if(mr>0){p.agiz='gul';p.bal*=ICI(t,[34.9,37.64])?1-clamp((t-34.9)/.3):0}
 p.kas=0;/* sese kaş çatar */for(const a of [16.7,25.3,39.3,54.62])p.kas=Math.min(p.kas,-1*clamp((t-a)/.06)*clamp((a+.9-t)/.4));
 if(p.kas<-.05&&!mr)p.agiz='w';
 /* Pıtır bağırınca başını öbür yana çevirir */yw-=.55*KF([[16.7,0],[16.95,1],[17.48,1]],t)*(t<17.481?1:0);
 /* pat pat hamur yoğurma (sol pati) */const yg=ICI(t,[34.9,37.64])?clamp((t-34.9)/.4):t>43.5?clamp((t-43.5)/.3)*clamp((46.7-t)/.3):0,yp=Math.max(0,Math.sin((t-34.9)*7.4));p.L=[-18-5*yg*yp,-8-17*yg*yp,{sy:1-.13*yg*Math.max(0,-Math.sin((t-34.9)*7.4)),rot:-8*yg*yp}];y+=-2*yg*yp;r-=1.6*yg*yp;
 /* yükselirken ezilir, durunca havalanır */p.sy=1-.13*kal+.09*D(t,33.55,14,4.5);p.sx=1+.07*kal-.05*D(t,33.55,14,4.5);p.yas=.75*kal;y+=5*kal;
 /* kuyruk */const ruz=ICI(t,[31.4,34.1])?1:0;p.kuyT=[-84,-20];/* kuyruk yalnız kendi kürsüsünün önünde sarkar */p.kuy=MRM.kuyruk(t,{b:[164,106,86,80,84,98,120],A:.36+.12*ruz,w:2.1,v:KUYV.map(e=>[e[0],e[1]*.26])}).map((a,i)=>a-i*kal*2);
 /* sağ pati */const q=PYOL(t);p.R=[q.x,q.y,{avuc:q.av,ac:q.ac,sy:q.sq,sx:2-q.sq,rot:q.av>0?8+10*q.ac:0}];
 const kal2=clamp(-q.y/110);if(q.av>0){r-=5*kal2;x-=5*kal2;y-=4*kal2;yw+=.45*kal2}
 if(t>37.8&&t<41.8&&q.av>.1)p.agiz='gul';
 /* basış */if(t>=cb-1e-6&&t<CT.w){const g=clamp((t-cb)/.1)*(t<OL.PATI?1:0);p.agiz=t<OL.PATI+.02?'o':'gul';p.ag=.9;p.kas=t<OL.PATI?1:0;p.yas=.25*g;const e=t-OL.PATI;if(e>=0){const v=easeIO(clamp((e+.017)/.067)),z=1-v;p.sy*=1-.14*v*Math.exp(-7*e)*Math.cos(22*e)+.05*z;p.sx*=1+.085*v*Math.exp(-7*e)*Math.cos(22*e);y+=17*v*Math.exp(-6.5*e)*Math.cos(19*e)-9*z;r+=7*v*Math.exp(-6*e)*Math.cos(17*e+.5);p.yas+=.38*v*Math.exp(-6*e)+.25*z}else{p.sy*=1+.05*g;y-=9*g}}
 /* taç: düşer, kulakları ezer, yaylanır */if(t>=TACT&&t<KR(CT.z)||t>=KR(CT.z)-1e-6){const u=t-TACT,d=.2,v=u<d?-150*(1-Math.pow(u/d,2)):-9*Math.abs(Math.sin((u-d)*13))*Math.exp(-(u-d)*6);p.tac={dy:v,rot:u<d?-9:-9*Math.exp(-(u-d)*5)*Math.cos((u-d)*15)+(1-Math.exp(-(u-d)*5))*4};if(u>d){const e=u-d,v=clamp((e+.01)/.05);y+=10*v*Math.exp(-7*e)*Math.cos(20*e);p.sy*=1-.05*v*Math.exp(-7*e)*Math.cos(20*e);p.yas=.45*v*Math.exp(-5*e)}}
 /* tek göz: "uyuyor muydu acaba?" */const go=KF([[GOZT[0],0],[GOZT[0]+.12,.62],[GOZT[1]-.1,.62],[GOZT[1],0]],t);if(go>0&&t<KR(CT.y)){p.goz=[0,go];p.kas=-1;p.agiz='yan';p.pir=Math.sin(PI*clamp((t-GOZT[0]-.06)/.34));yw+=.0;pt-=.35*clamp(go*2);p.bak=[-3,1]}
 /* uzak planda yalnız büyük hareketler; kürsüden düşene kulak kabartır */
 p.bas={x,y,rot:r,yaw:clamp(yw,-1,1),pit:pt,sx:1,sy:1}};
/* ---- FISTIK'IN OYUNU (iskelet: motor2d/src/fistik.js) ----
   Bıdık düşünce burnuna jöle sıçrar: gözünü yumar, silkelenir, havlar. Geniş planda heyecandan pati vurur. Düşeni gözüyle izler. "Çilekliymiş" denince burnundakini yalar. Mırmır basınca pati sallar. */
const DHAV=[2.75,28.7];/* hav anları (ağız, zıplama, kulak) */
FISTIK=function(t,p){const D=FST.dalga,w=(a,b,g=.1,c=.1)=>clamp((t-a)/g)*clamp((b-t)/c),q=cek(t).t;let ek='';
 if(q===KR(CT.b)){/* burunda jöle → silkelenme → sersem → merak */const sl=w(1.6,2.14,.1,.14),o=2*PI*5.2,fz=t-1.6;p.jole=1-clamp((t-1.93)/.05);if(t<2.12){p.sik=1;p.agiz='sik'}else{const u=t-2.12;p.sasi=0;p.bas.rot+=D(t,2.12,13,5)*9;p.bas.x+=D(t,2.12,13,5)*5}
  p.bas.rot=p.bas.rot*(1-sl)+17*sl*Math.sin(o*fz);p.bas.x+=7*sl*Math.sin(o*fz);p.kul=[0,1].map(i=>{const s=i?1:-1;return [p.kul[i][0]+sl*(34-s*46*Math.sin(o*fz-.7)),p.kul[i][1]+sl*(14-s*58*Math.sin(o*fz-1.6))]});p.per+=30*sl*Math.sin(o*fz-1.2);p.tag+=26*sl*Math.sin(o*fz-1);p.bas.yaw*=1-sl;
  for(let i=0;i<9;i++){const t0=1.68+i*.045,u=(t-t0)/.42;if(u<=0||u>=1)continue;const s=i%2?1:-1,A=(.35+.5*RND2(i*5+1))*s,vx=250*Math.sin(A*1.5),x=s*92+vx*u,y=-205-150*u*(1.1+.5*RND2(i+9))+300*u*u,r=(i===5?17:9+5*RND2(i*3))*Math.min(1,(1-u)*2.6);ek+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(-150+600*u,vx)*180/PI-90).toFixed(0)})"><path d="M0 ${-r*1.5} Q${r} ${-r*.2} ${r} ${r*.4} A${r} ${r} 0 1 1 ${-r} ${r*.4} Q${-r} ${-r*.2} 0 ${-r*1.5}Z" fill="#FF4F7E" stroke="#A80F36" stroke-width="5" stroke-linejoin="round"/><circle cx="${-r*.3}" cy="${r*.2}" r="${r*.25}" fill="#FFF" opacity=".8"/></g>`}
  const me=w(2.3,2.68,.16,.12);p.bas.rot+=-13*me;p.kul[0][0]+=20*me;if(t>2.14&&t<2.7){p.agiz='w';p.kalk=.6*me;p.goz=[1,1]}}
 if(q===KR(CT.c)){/* pati pati: heyecandan yerinde duramaz */const g=.4+.6*w(3.3,5.2,.3,.1),a=Math.sin(t*15);p.L=[-27,-10-17*g*Math.max(0,a),{rot:-6*Math.max(0,a)}];p.R=[27,-10-17*g*Math.max(0,-a),{rot:6*Math.max(0,-a)}];p.bas.y-=3*Math.abs(a)*g;p.bas.pit=Math.min(p.bas.pit,-.5)}
 if(q===KR(CT.l)){/* düşeni izler, sıçrayınca kulaklar uçar */const u=clamp((t-OL.T0)/(OL.T1-OL.T0));p.bas.pit=lerp(-.9,.35,u*u);p.bak=[p.bak[0],lerp(-6,5,u*u)];const e=t-OL.T1;if(e>=0){const z=clamp(e/.06)*Math.exp(-4.5*e);p.kul=p.kul.map((k,i)=>[k[0]+62*z,k[1]+30*clamp((e-.03)/.07)*Math.exp(-4*e)]);p.bas.x-=16*z;p.bas.rot-=9*z;p.bas.y-=6*z;p.agiz=e<.14?'o':'pant';p.jole=clamp((e-.03)/.05);p.sy=1+.06*D(t,OL.T1,24,7)}}
 if(q===KR(CT.n)){/* burnundaki jöleye şaşı bakar, yalar, bayılır */p.jole=1-clamp((t-27.98)/.1);const b=w(27.42,27.86,.1,.08),y=t>=27.84&&t<28.24?Math.sin(PI*clamp((t-27.84)/.4)):0;p.sasi=7*b;if(b>.02||t<27.42){p.agiz='o';p.ag=.2+.4*b;p.bas.rot+=12*w(27.34,27.9,.2,.12);p.bas.pit=.1;p.bak=[p.bak[0]*(1-b),lerp(p.bak[1],7,b)]}
  if(y>0||ICI(t,[27.84,28.24])){p.agiz='yala';p.dil=y;p.dils=8*Math.sin((t-27.84)*16);p.bas.pit=-.3*y;p.bas.y-=5*y}
  const m=w(28.24,28.62,.05,.05);if(m>0){const v=clamp(1-m*1.5);p.goz=[v,v];p.mutlu=1;p.agiz='pant';p.ag=.7;p.bas.rot+=8*Math.sin((t-28.24)*13);p.bas.y-=4*Math.abs(Math.sin((t-28.24)*13))}}
 if(q===KR(CT.w)){/* sağ pati havada: "O yaptı!" */const g=KF([[43.8,0],[44.08,1,back],[44.98,1],[45.14,0]],t),sl=Math.sin((t-44)*15);if(g>.01)p.R=[lerp(27,112+6*sl,g),lerp(-10,-132-4*Math.abs(sl),g),{avuc:clamp((g-.35)*3),ac:.45,rot:g*(14+13*sl),on:g>.5?1:0}];p.bas.rot-=5*g;p.bas.x-=4*g;p.bas.pit=Math.min(p.bas.pit,-.25)}
 for(const a of DHAV){const e=t-a;if(e<-.12||e>.55)continue;const h=e<0?-.35*easeIO((e+.12)/.12):e<.2?Math.sin(PI*clamp((e+.02)/.22)):0,kap=e>=-.02&&e<.2;if(kap){p.agiz='hav';p.ag=Math.sin(PI*clamp((e+.03)/.25));p.goz=[1,1];p.sik=0}p.bas.pit-=.8*Math.max(0,h);p.bas.y-=10*h;p.bas.rot+=-6*Math.max(0,h);if(q!==KR(CT.w)){const z=Math.max(0,h);p.L=[-29,-10-15*z,{}];p.R=[29,-10-15*z,{}]}p.sy=1+.06*h+(e>.2?-.05*Math.sin(PI*clamp((e-.2)/.12)):0);p.sx=2-p.sy;p.kul=p.kul.map(k=>[k[0]+44*Math.max(0,h),k[1]+D(t,a+.04,20,6)*34])}
 if(ek)p.ek=(p.ek||'')+ek};
for(const id in TL)for(const e of TL[id])if(!e.x&&!e.move)for(const q of SHOTS){const f=Math.ceil(q.t*60-1e-6)/60;if(e.t>q.t-.003&&e.t<=f+.0175){e.t=q.t-.002;break}}
for(const id in TL)TL[id].sort((a,b)=>a.t-b.t);
for(const id in TL)for(let i=1;i<SHOTS.length;i++){const c=SHOTS[i].t,gor=gorun(id,c-.03);if(!gorun(id,c+.03))continue;const A=TL[id].filter(e=>e.emo&&e.t<=c+.005);const e=A[A.length-1];if(e&&e.t>=c-(gor?.016:.3))for(const q of A)if(q.t>=c-(gor?.016:.3))q.ani=1}
{const r0=render;render=function(T){const t=T;TNOW=t;TNOW_C=t;initShots();const c=cam(t),yo=1500,L=(dy=0,dx=0)=>`translate(${540-c.x*c.z+dx} ${c.gs-1500*c.z+dy}) scale(${c.z})`;const alt=(c.gs-0)/c.z,ust=alt-1920/c.z<1100,k=COS(t);/* görünür yükseklik aralığı: alt sınır (gs-1920)/z */const taban=(c.gs-1920)/c.z;
 for(const q in SETK){const g=SETK[q],on=q==='gok'||taban<1500;g.style.display=on?'':'none';if(!on)continue;const j=q==='s0'?0:q==='s1'?1:q==='s2'?2:-1;g.setAttribute('transform',L(j<0?0:-(3+k*15)*c.z*Math.abs(Math.sin(t*(3+k*6)+j*1.1)),j<0?0:4*c.z*Math.sin(t*1.4+j)))}
 r0(T);const G=(e,ok)=>{if(e)e.style.display=ok?'':'none'};
 /* gölgeler: ayak tablanın üstündeyken tablada, havada/jölede yok */
 const z=c.z;for(const [id,e] of [['PA',$('slot_PA')&&$('slot_PA').querySelector('ellipse')],['PH',$('slot_PH')&&$('slot_PH').querySelector('ellipse')],['T',$('shT')],['B',$('slotB').querySelector('.shd')],['N',$('slotN').querySelector('.shd')],['D',$('shD')],['C',$('shC')]]){if(!e)continue;const w=track(id,t),yer={PA:620+RZ(t),PH:1190+PB(t),T:620,B:620,N:1190+PB(t),C:620+RZ(t),D:w.y}[id],ok=gorun(id,t)&&Math.abs(w.y-yer)<3&&!JOL(id,t);G(e,ok&&id!=='C');if(ok&&id!=='C'){e.setAttribute('cy',scr(0,w.y,t)[1]+5*z);e.setAttribute('rx',{PA:96,PH:118,T:92,B:78,N:62,D:62}[id]*z);e.setAttribute('ry',10*z);e.setAttribute('opacity','.28')}}}}
drawCap=function(t){let cp=null;const b=cek(t);for(const l of L)for(const c of l.caps){const n=SHOTS.find(z=>z.t>l.e-.12&&z.t<l.e+.5),e=Math.min(l.e+.3,n?n.t-1e-4:9e9,...[OL.T0,OL.P0,OL.H0].filter(z=>z>c[0]));if(t>=c[0]&&t<e&&!(b.t>l.e-.12))cp=[c[0],c[1],c[2],l.who,l.e]}const cg=$('cap');if(!cp||ICI(t,[KR(CT.q)-1e-6,KR(CT.r)-1e-6])){cg.style.display='none';return}cg.style.display='';
 if(cp[2].includes('|')&&b.tek!==0){const q=cp[2].split('|');cp[2]=t<cp[0]+(cp[4]-cp[0])*q[0].length/(q[0].length+q[1].length)?q[0]:q[1]}const [l1,l2]=cp[2].split('|'),two=!!l2,h=two?160:96,top=b.cy-h/2,yA=top+62;$('capA').textContent=l1;$('capB').textContent=l2||'';$('capA').setAttribute('y',yA);$('capB').setAttribute('y',yA+64);
 const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+70;$('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);
 const nm={P:'POFİ',T:'PITIR',B:'BIDIK',H:'HOPPO DAYI'}[cp[3]],col={P:'#5FE3CF',T:'#FF9EC4',B:'#C9A8FF',H:'#7FD0EE'}[cp[3]],nw=nm.length*19+34;$('capName').textContent=nm;$('capPill').setAttribute('x',540-w/2+24);$('capPill').setAttribute('y',top-22);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+24+nw/2);$('capName').setAttribute('y',top+7);
 const k=clamp((t-cp[0])/.12);cg.setAttribute('transform',`translate(540 ${top+h/2}) scale(${.88+.12*easeOut(k)}) translate(-540 ${-(top+h/2)})`);cg.setAttribute('opacity',k)};
$('zzz').setAttribute('visibility','hidden');

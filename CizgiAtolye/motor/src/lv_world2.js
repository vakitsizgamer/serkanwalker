const lerp3=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
/* ===== DÜNYA 4: BUZ ===== */
const CHASM=[2600,3100];
function iceScene(t){const t0=T_ICE;const sledIn=S('T22')-.9,ride=S('T22')+.6,jump=W('T23','hop')-.2,land=jump+1.0;
 const SLK=[[t0,0],[ride,0],[jump,CHASM[0]-50],[land,CHASM[1]+250],[land+1.2,CHASM[1]+650],[T_BOSS,CHASM[1]+650]];
 let sx=kpx(t,SLK),sy=0;if(t<sledIn)sy=99999;else if(t<sledIn+.7){const u=ramp(t,sledIn,sledIn+.7);sy=(1-u*u)*900}
 if(inR(t,jump,land))sy=hop(t,jump,land,420);
 const onSled=t>=ride-.3;
 const PK=[[t0,-150],[S('T20'),-150],[E('T20'),200],[S('P22'),200],[E('P22')+.2,600],[ride-.5,600],[ride-.2,-40]];
 const TK=[[t0,150],[S('T20'),150],[E('T20'),900],[ride-.5,900],[ride-.2,90]];
 let PX=kpx(t,PK),TX=kpx(t,TK),PY=0,TY=0;if(onSled){PX=sx-140;TX=sx+150;PY=sy+40;TY=sy+40}
 if(inR(t,ride-.5,ride-.2)){PY=hop(t,ride-.5,ride-.2,120);TY=PY}
 C2={x:(PX+TX)/2+200,y:-50,k:.9,rot:0};if(inR(t,S('T24')-.2,T_BOSS))C2={x:CHASM[1]+1100,y:-20,k:.8,rot:0};
 const A={P:A2(PX,PY,1,{air:PY>5,walk:0}),T:A2(TX,TY,1,{air:TY>5,walk:0})};
 let bg=sky('#9FD8FF','#EAF7FF');
 for(let i=0;i<7;i++){const X=i*1500-2600,Z=3200+RND2(i)*900,H=1300+RND2(i+4)*900,W=1100+RND2(i+2)*500;const ap=[X,H,Z+400];const c=(p,k)=>[lerp(ap[0],p[0],k),lerp(ap[1],p[1],k),lerp(ap[2],p[2],k)];const bl=[X-W,0,Z],bm=[X+W*.15,0,Z-500],br=[X+W,0,Z+200];
  bg+=`<polygon points="${_pp([bl,ap,bm])}" fill="#CFE6F7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><polygon points="${_pp([bm,ap,br])}" fill="#9CC6E8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><polygon points="${_pp([c(bl,.32),ap,c(bm,.32),c(lerp3(bl,bm,.5),.42)])}" fill="#FFFFFF"/><polygon points="${_pp([c(bm,.32),ap,c(br,.3),c(lerp3(bm,br,.5),.38)])}" fill="#E4F2FF"/>`}
 {syncCAM();bg+=`<polygon points="${_pp([[CHASM[0],0,-320],[CHASM[1],0,-320],[CHASM[1],0,1300],[CHASM[0],0,1300]])}" fill="#1E3A66"/>`;bg+=slab3(-1800,CHASM[1]+3800,-320,1300,'#F4FBFF','#BFE8FF',[CHASM],120,260,'#D6ECFA')}
 for(const [X,Zt] of [[1300,1150],[-200,1100],[4000,1100],[700,900],[3600,700],[-600,600],[1800,500],[4300,450]]){const q=S3(X,0,Zt);bg+=shadow3(X,Zt,110)+`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-16" y="-60" width="32" height="60" fill="#8A5A3A" stroke="${INK}" stroke-width="5"/><path d="M-110 -60 L0 -340 L110 -60Z" fill="#2E8F5A" stroke="${INK}" stroke-width="6"/><path d="M-80 -150 L0 -340 L80 -150 Z" fill="#FFF" opacity=".85"/></g>`}
 /* kapı + ayak izleri */{const [x,y]=S2(CHASM[1]+1300,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-170 0 V-380 Q0 -520 170 -380 V0Z" fill="#3A1060" stroke="${INK}" stroke-width="8"/><path d="M-60 -520 L-60 -600 L-20 -560 L0 -620 L20 -560 L60 -600 L60 -520Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`;for(let i=0;i<4;i++){const [fx,fy]=S2(CHASM[1]+400+i*220,-10);bg+=`<ellipse cx="${fx}" cy="${fy}" rx="${70*C2.k}" ry="${22*C2.k}" fill="#7BA8D6" opacity=".8"/>`}}
 let fg='';/* kızak */if(t>=sledIn){const [x,y]=S2(sx,sy);fg+=`<g transform="translate(${x} ${y}) scale(${C2.k*1.55} ${C2.k})"><path d="M-220 -10 H200 Q250 -10 250 -60" fill="none" stroke="${INK}" stroke-width="14"/><path d="M-220 -10 H200 Q250 -10 250 -60" fill="none" stroke="#9AA6BE" stroke-width="7"/><rect x="-200" y="-70" width="400" height="44" rx="12" fill="#E8413C" stroke="${INK}" stroke-width="7"/></g>`}
 /* kar topu Pofi */const snow=inR(t,W('P22','pıtır'),land);if(snow&&A.P.vis){const k=clamp((t-W('P22','pıtır'))/.6);const r=165*A.P.s*k;fg+=`<circle cx="${A.P.x}" cy="${A.P.y-150*A.P.s}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="6" opacity=".95"/><circle cx="${A.P.x-50*A.P.s}" cy="${A.P.y-200*A.P.s}" r="${16*A.P.s}" fill="${INK}"/><circle cx="${A.P.x+50*A.P.s}" cy="${A.P.y-200*A.P.s}" r="${16*A.P.s}" fill="${INK}"/>`}
 for(let i=0;i<50;i++){const ph=((t*.25+RND2(i))%1);fg+=`<circle cx="${(RND2(i+1)*2100+Math.sin(t+i)*30-t*20)%2100}" cy="${ph*1080}" r="${4+RND2(i+2)*6}" fill="#FFF"/>`}
 if(inR(t,t0,S('P22')))for(let k of ['P','T']){const a=A[k];const ph=(t*1.2+(k==='P'?0:.5))%1;fg+=`<circle cx="${a.x+40*a.s+ph*60}" cy="${a.y-260*a.s-ph*60}" r="${(20+ph*40)*a.s}" fill="#FFF" opacity="${.7*(1-ph)}"/>`}
 const act={P:{},T:{}};
 if(inR(t,S('P21'),E('P21')))act.P={rot:Math.sin(t*40)*3,closed:'flat',H:{m:'cup'},look:'CAM'};
 if(inR(t,S('T20'),E('T20')))act.T={H:{m:'up'},rot:-8,look:'CAM'};
 if(inR(t,S('P22'),E('P23')))act.P={wide:1,closed:'flat',H:{m:'up'}};
 if(inR(t,S('T21'),E('T21')))act.T={look:'P',H:{m:'point',tg:'P',len:200}};
 if(inR(t,ride,land))act.P={wide:1,closed:'flat',H:{m:'up'},rot:-10},act.T={H:{m:'point',tg:'CAM',len:200},rot:-10};
 if(inR(t,land,S('T24')))act.P={H:{m:'up'},look:'CAM'};
 if(t>=S('T24'))act.T={look:'DOOR',wide:1,H:{m:'point',tg:'DOOR',len:220}},act.P={look:'DOOR',wide:1,closed:'flat',H:{m:'cup'}};
 return {A,act,bg,mode:'2d',fg:o=>fg+squareHands(o),TG:{DOOR:S2(CHASM[1]+1300,300)}}}
/* ===== FİNAL: CANAVAR ===== */
function bossScene(t){const t0=T_BOSS;const t1=W('P28','tacına'),t2=W('T27','ben'),t3=S('P30')+.15;
 let MX=500,MY=0,mrot=0;if(inR(t,S('T26'),t1-.8)){MX=500+Math.sin((t-S('T26'))*2.2)*180;MY=Math.abs(Math.sin((t-S('T26'))*4.4))*60}
 const crownOff=t>=t3+.1;const cry=t>=S('T29');
 const PK=[[t0,-600],[S('P28')-.2,-600],[t1-.5,MX-90],[t1+.8,MX-90],[t1+1.4,-380],[S('T28'),-380],[t3-.4,-380],[t3,MX-60],[t3+.9,-450]];
 const TK=[[t0,-330],[S('T26'),-330],[S('T26')+.5,-100],[t2-.6,-100],[t2-.1,MX+80],[t2+.6,MX+80],[t2+1.3,-180],[t3-.4,-180],[t3,MX+60],[t3+.9,-200]];
 let PX=kpx(t,PK),TX=kpx(t,TK),PY=0,TY=0;
 if(inR(t,t1-.5,t1+1.4))PY=t<t1?hop(t,t1-.5,t1+.1,620)+lerp(0,520,ramp(t,t1-.5,t1)):(t<t1+.8?560:hop(t,t1+.8,t1+1.4,100)*0+lerp(560,0,ramp(t,t1+.8,t1+1.4)));
 if(inR(t,t2-.6,t2+1.3))TY=t<t2?lerp(0,560,ramp(t,t2-.6,t2-.1)):(t<t2+.6?560:lerp(560,0,ramp(t,t2+.6,t2+1.3)));
 if(inR(t,t3-.4,t3+.9)){const u=ramp(t,t3-.4,t3+.9);const y=Math.sin(u*Math.PI)*640;PY=y;TY=y}
 if(inR(t,S('T26'),t2-.6))TX+=Math.sin(t*5)*120;
 C2={x:0,y:-40,k:.8,rot:0};if(inR(t,t1-.6,t3+1.2))C2={x:MX-100,y:60,k:.72,rot:0};
 const shake=inR(t,S('T26'),t1-.8)&&Math.abs(Math.sin((t-S('T26'))*4.4))<.15?10:0;C2.x+=Math.sin(t*60)*shake;
 const A={P:A2(PX,PY,1,{air:PY>5}),T:A2(TX,TY,1,{air:TY>5})};
 let bg=sky('#2A1040','#6A3FA0');
 for(let i=0;i<9;i++){const X=-1800+i*450,Z=1500;bg+=box3(X,0,Z,300,1000,300,'#3B2A7A','#5A48A0','#2A1E5C');for(const dx of [0,220])bg+=box3(X+dx,1000,Z,80,70,80,'#3B2A7A','#5A48A0','#2A1E5C');const q=S3(X+150,620,Z);bg+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-40" y="-90" width="80" height="140" rx="40" fill="#FFB03A" stroke="${INK}" stroke-width="6" opacity="${.75+.25*Math.sin(t*7+i)}"/></g>`}
 bg+=slab3(-2800,2800,-320,1500,'#6A5AB0','#4A3A86',[],150,260,'#5A4AA0');for(const X of [-1900,1700])bg+=box3(X,0,300,200,200,200,'#4A3A86','#7A6AC0');
 /* canavar */const [mx,my]=S2(MX,MY);const glow=[t1,t2,t3].reduce((g,tt)=>Math.max(g,inR(t,tt,tt+.4)?.6*(1-(t-tt)/.4):0),0);
 const crownY=crownOff?Math.min(600,(t-t3-.1)*900):0;
 const mon=`<g transform="translate(${mx} ${my}) scale(${C2.k*1.35})">${monSVG(t,{cute:cry?1:0,cry:cry?1:0,crown:!crownOff,glow})}</g>`+(crownOff?`<g transform="translate(${mx+ (t-t3)*300*C2.k} ${my-630*C2.k*1.35+crownY*C2.k*1.35}) rotate(${(t-t3)*400}) scale(${C2.k*1.35})"><path d="M-120 0 L-120 -90 L-60 -40 L0 -110 L60 -40 L120 -90 L120 0Z" fill="#FFD23F" stroke="${INK}" stroke-width="9"/></g>`:'');
 const items=[[A.P.s-.0002,mon]];
 let fg='';const cnt=[[t1,'1'],[t2,'2'],[t3,'3']];for(const [tt,n] of cnt)fg+=word(960,300,n,(t-tt)/0.9,'#FFD23F',0,220);
 if(t>=S('B19')){const b19=LB['B19'].w;const ws=b19.filter(w=>/^(üç|iki|bir)/i.test(w[2]));ws.forEach((w,i)=>{fg+=word(1500,380,['3','2','1'][i],(t-w[0])/0.7,'#FFFFFF',0,260)})}
 if(t>=T_EXIT-.5)fg+=`<rect width="1920" height="1080" fill="#FFF" opacity="${ramp(t,T_EXIT-.5,T_EXIT)}"/>`;
 const act={P:{look:'MON'},T:{look:'MON'}};
 if(inR(t,S('P26'),E('T25')))act.P={look:'MON',wide:1,closed:'flat',H:{m:'cup'}},act.T={look:'MON',wide:1,closed:'flat',H:{m:'cup'}};
 if(inR(t,S('P27'),E('P27')))act.P={look:'T',H:{m:'point',tg:'MON',len:220}};
 if(inR(t,S('T26'),t2-.6))act.T={look:'MON',H:{m:'wave2'}};
 if(inR(t,t1-.5,t1+1.4))act.P={H:{m:'up'},look:'MON'};if(inR(t,t2-.6,t2+1.3))act.T={H:{m:'up'},look:'MON'};
 if(inR(t,S('P29'),E('B18')+.2))act.P={wide:1,closed:'flat',H:{m:'head'},look:'CAM'};
 if(inR(t,t3-.4,t3+.9))act.P={H:{m:'up'}},act.T={H:{m:'up'}};
 if(t>=S('T29'))act.T={look:'MON',H:{m:'up'}},act.P={look:'MON',H:{m:'hips'}};
 const crownS=S2(MX,MY+600*1.35);
 return {A,act,bg,mode:'2d',items,fg:o=>fg+squareHands(o),TG:{MON:[mx,my-420*C2.k*1.35]}}}

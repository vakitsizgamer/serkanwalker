/* DÜNYANIN SON SAATİ — sahneye bağlı çizimler, çekimler, tutuşlar */
const SDK=h=>`<g transform="translate(420 -570)">${h}</g>`,G2=SF.g_,WX=x=>x+420,HY=a=>930-a;
const sabit=(t,K)=>{let v=K[0][1];for(const k of K)if(t>=k[0])v=k[1];return v};
const DLG_=(t,a,b,h,x0,y0,x1,y1)=>ZPB(t,a,b-a,x0,y0,x1,y1,h);
/* ---------- zaman: sahne içinde gerçek zamanlı akar, sahne aralarında atlar ---------- */
const SNA=[[-9,3599],[TIK0,3599,1],[t4,2700+(sA(35)+3.9-t4),1],[t5,2322,1],[t6c,1905,1],[t5r,1862,1],[t6,1540,1],[t7,1200+(sA(64)+2.6-t7),1],[t7b,1042,1],[t8,744,1],[t8a,702,1],[t8b,548,1],[t8c,371,1],[t9,120+(wA(110,4)-t9),1],[AL1+.05,86,4],[t12r,41.6,(40-20)/(sA(143)-t12r)],[sA(143),20.9,(20.9-10.9)/(sA(147)-sA(143))],[sA(147),10.9,(10.9-5.9)/(sA(150)-sA(147))],[sA(150),5.9,1/(wA(150,1)-sA(150))],[wA(150,1),4.9,1/(wA(150,2)-wA(150,1))],[wA(150,2),3.9,1/(wA(150,3)-wA(150,2))],[wA(150,3),2.9,1/(PAR-wA(150,3))],[PAR,1.5]];
const SNY=t=>{let s=SNA[0];for(const q of SNA)if(t>=q[0])s=q;return Math.max(0,s[1]-(s[2]||0)*(t-s[0]))};
/* ---------- gökyüzü ---------- */
const HK=(i,j)=>[-880+(i+.5)*176,-880+(j+.5)*176],HKW=(i,j,cx)=>[cx+HK(i,j)[0]-960,930-HK(i,j)[1]];
const DUS=[[5,4,CTL+.25],[15,3,CTL+.7],[3,5,CTL+1.25],[17,5,CTL+1.75],[PRK[0],PRK[1],PRC0],[6,3,sA(9)+.4],[2,3,t2-9],[4,3,t2-8.5],[16,4,t2-8],[18,3,t2-7],[1,5,t2-6]];
const HF=[[t4,.32],[t7,.46],[t7a,.5],[t7e,0],[t7f,.46],[t9r,.74],[t12r,.86],[t12u,.9],[t12w,.92],[g1,.96]];
const DLKS=t=>{const ad=setAt(t)[1],o=[];
 if(t>=t13)return t<PRB+.2||t>0?[[...PRK,1]]:[];
 if(t<t4){for(const [i,j,a] of DUS)if(t>=a)o.push([i,j,1]);if(t>=DSP-.3&&t<t4)o.push([HK3[0],HK3[1],1]);return o}
 if(IC(t,[t7e,t7f])){const k=RP(t,KNK,KNK+.3),k2=q=>1-easeIO(RP(t,KNK+.25+q*.16,KNK+.7+q*.16));return [[12,3,1-k],[11,3,k2(0)],[13,3,k2(1)],[12,2,k2(2)],[13,2,k2(3)],[10,3,k2(4)],[4,4,1],[6,2,1],[16,4,1],[2,3,1]].filter(q=>q[2]>.02)}
 const f=sabit(t,[[-9,.3],...HF]);for(let j=1;j<=6;j++)for(let i=2;i<=18;i++){const r=SF.R(i*7+j*13+3);let k=clamp((f-r)*24+.0);if(t>=PAR){const d=Math.hypot(i-10,j-7);k*=1-easeIO(RP(t,g5-.1+d*.07,g5+.3+d*.07));if(i===PRK[0]&&j===PRK[1])k=1}if(k>.02)o.push([i,j,k])}
 return o};
const SEAM=CZ.dikis(1,19,1,6);
const SYP=t=>{const a=setAt(t)[1];return a==='cati'?[1500,60,.72]:[960,-20,.95]};
const GOKC=(t,v)=>{const ad=setAt(t)[1];if(v===1)return FNLG(t);let h='';
 const sm=t<CTL?0:t<t4?.3+.6*Math.exp(-(t-CTL)*1.4)+.05*Q(t*3):t<PAR?.32:.32*(1-RP(t,g5+.4,g5+1.2));if(sm>.01)h+=`<path d="${SEAM}" fill="none" ${STR(8,'#EAF9FF')} opacity="${sm}"/>`;
 h+=CZ.delikler(DLKS(t),t);
 if(t>=g5-.2&&t<t14b+3){const u=RP(t,g5-.05,g5+1.1);if(u>0&&u<1)h+=`<circle cx="960" cy="420" r="${u*1900}" fill="none" ${STR(60*(1-u)+10,'#FFE27A')} opacity="${1-u}"/>`}
 /* düşen parçalar evlerin arkasına iner */
 if(t<t4)for(const [i,j,a] of DUS){if(i===PRK[0]&&j===PRK[1])continue;const T=t-a;if(T<0||T>1.5)continue;const p=HK(i,j);h+=G2(p[0]+T*30*(i%2?1:-1),p[1]+60*T+620*T*T,1-.25*T,CZ.parca(i,j),T*(i%2?120:-90))}
 if(IC(t,[t7a,t7c],[t7d,t7e],[t7g,t7b],[t9r,t9s],[t12r,t12s],[t12w,t12x]))h+=[0,1,2].map(k=>{const T=((t*.42+k*.37)%1)*2,n=Math.floor(t*.42+k*.37),i=4+Math.floor(SF.R(n*3+k)*13),p=HK(i,2);return G2(p[0],p[1]+100+260*T+240*T*T,.8,CZ.parca(i,2),T*120*(k%2?1:-1))}).join('');
 /* sayaç */
 if(t<t13){const s=SNY(t),f=s%1,[x,y,q]=SYP(t),kir=t>=AL1&&t<PAR,dur=t>=PAR;let o=1;if(t>=g7)o=t<t14+1.9?1:1-RP(t,t14+1.9,t14+2.8);if(t>=t14b)o=0;if(o>0)h+=CZ.sayac(x,y,q*(t<.5?back(clamp(t/.45)):1),dur?1:Math.floor(s),t,{kir:kir?1:0,o,vur:t<TIK0?(t>.5?Math.max(0,Q(t*3))*.5:0):dur?0:Math.exp(-(1-f)*6)*(kir?1.6:.8)})}
 return h};
/* final gökyüzü: tek eksik parça (önünden bulut geçer), yıldız, gerçek yılbaşı sayacı, havai fişek */
const FSK=[[300,-330,'#FFD23F'],[1560,-300,'#4FD7F0'],[960,-420,'#FF6FA8'],[620,-80,'#7FE07A'],[1880,-120,'#C78BFF'],[1180,-60,'#FFB347'],[80,-60,'#FF6FA8'],[1420,-460,'#FFD23F']];
const fisek=(T,x,y,c,i)=>{if(T<0)return '';const P=1.9;T=T%(P+.3);if(T<.35){const u=T/.35;return `<path d="M${x} ${lerp(700,y,u)} v${50*(1-u)+14}" ${STR(12,'#FFF3C0')}/>`}const u=(T-.35)/(P-.35);if(u>1)return '';const r=300*YVS(Math.min(1,u*1.25)),o=1-u*u;return `<g opacity="${o}">${N_(16,k=>{const a=k/16*2*DI,q=k%2?.66:1;return `<path d="M${x+CS(a)*r*q*.72} ${y+Q(a)*r*q*.72+90*u*u} L${x+CS(a)*r*q} ${y+Q(a)*r*q+110*u*u}" ${STR(15*(1-u*.5),k%2?'#FFFFFF':c)}/>`})}<circle cx="${x}" cy="${y}" r="${60*(1-u)}" fill="#FFFFFF"/></g>`};
const YLDS=[WX(300)+220,930-1350];
const yildizB=(x,y,s,t)=>`<g transform="translate(${x} ${y}) scale(${s*(1+.07*Q(t*3))})"><circle r="120" fill="url(#zIsk)"/><path d="M0 -92 L15 -18 L88 0 L15 18 L0 92 L-15 18 L-88 0 L-15 -18Z" fill="#FFF8D8" ${STR(7,'#FFC83A')}/><circle r="17" fill="#FFF"/></g>`;
const FNLG=t=>{let h=N_(34,k=>`<circle cx="${-300+SF.R(k)*2500}" cy="${-600+SF.R(k+40)*620}" r="${3+SF.R(k+7)*5}" fill="#FFF6D0" opacity="${.35+.3*Q(t*1.4+k)}"/>`);
 h+=CZ.delikler(DLKS(t),t);
 {/* deliğin önündeki bulut 163'te çekilir */const p=HK(...PRK),k=easeIO(RP(t,sA(163),HVF+1.2));if(k<1)h+=SF.bulut(p[0]-20+k*260+Q(t*.3)*8,p[1]+60-k*70,1.25-.2*k,'#FFE3EE','#E9A9D0',3,1-RP(t,HVF+.4,HVF+1.2))}
 if(t>=YLD1-.1)h+=yildizB(...YLDS,.9+.5*Math.exp(-(t-YLD1)*2),t);
 for(let i=0;i<3;i++){const a=SY3[i],T=t-a;if(T>-.02&&T<.86){const k=T<.16?back(clamp(T/.16)):1;h+=`<g transform="translate(960 -90) scale(${Math.max(.02,k)*(1-.12*RP(T,.6,.86))})" opacity="${1-RP(T,.72,.86)}"><circle r="330" fill="url(#zIsk)"/>${CZ.rakam(String(3-i),430)}</g>`}}
 if(t>=HVF){FSK.forEach((f,i)=>{h+=fisek(t-HVF-(i<3?i*.12:.35+i*.22),f[0],f[1],f[2],i)});if(t<t13b){const k=YAY(RP(t,HVF+.1,HVF+.45));h+=`<g transform="translate(960 -120) scale(${Math.max(.02,k)})" text-anchor="middle"><text font-family="LG" font-size="190" fill="#FFFFFF" stroke="#3A1450" stroke-width="44" paint-order="stroke" stroke-linejoin="round">MUTLU YILLAR</text><text y="190" font-family="LG" font-size="210" fill="#FFD23F" stroke="#3A1450" stroke-width="44" paint-order="stroke" stroke-linejoin="round">2027</text></g>`}}
 return h};
/* ---------- KORVAN: şehirde evlerin arkasında dev, tapınakta diz çökmüş ---------- */
const KNK=lerp(t7e,t7f,.42),HK3=[13,3];
const KS_=1.25,K2X=1590,K3X=690,KFX=1890;
const KRK=t=>/* titrek yükseliş: her adımda bir basamak */KF([[KRY0,-1240],[KRY0+.55,-860,YVS],[KRY0+1.1,-520,YVS],[KRY1-.4,-240,YVS],[KRY1,0,YVS]],t);
const KEL=t=>/* şehirde uzanan sağ el (dünya) */IC(t,[t3b,t3c])?KF([[ELU0,[1190,560]],[ELU0+.9,[1330,860]],[eA(21)+.05,[1300,800]],[TUT_-.22,[1250,760]],[TUT_,[1250,640]],[sA(22)+.5,[1250,660]],[wA(22,4),[1330,900]],[t3c,[1360,1120]]],t):[0,0];
const KRHN=t=>KEL(t);
const KV=t=>{/* {x,y,s,o}: dünya */const am=amp('K',t),ad=setAt(t)[0];
 if(IC(t,[KRY0,t3b])){const y=KRK(t);return {x:K2X,y,s:KS_,o:{em:t<KRY1?'huzun':t<sA(18)?'huzun':'telas',bk:[-.8,.65],amp:am,ct:.8,el:t<sA(18)?null:KF([[sA(18),[[-372,-300],[372,-300]].flat()],[sA(18)+.6,[-470,-560,372,-300]]],t),avuc:[.7,.35]}}}
 if(IC(t,[t3b,t3c])){const e=KEL(t),lx=(e[0]-K3X)/KS_,ly=-e[1]/KS_;return {x:K3X,y:0,s:KS_,o:{em:t<DSP?'telas':'huzun',bk:[.8,.5],amp:am,ct:.9,elg:[lx,ly],eg:0,avuc:[.35,t<TUT_?1:.15]}}}
 if(IC(t,[t7e,t7f])){const c=HKW(12,3,700),u=easeIO(RP(t,t7e+.1,KNK)),e=[lerp(1010,c[0],u),lerp(700,c[1]-70,u)+(t>KNK?-RP(t,KNK+.3,KNK+.9)*180:0)];return {x:660,y:0,s:KS_,o:{em:'yumusak',bk:[.75,-.7],amp:0,ct:.9,elg:[(e[0]-660)/KS_,-e[1]/KS_],ely:e,avuc:[.35,.8]}}}
 if(IC(t,[t13,t13d],[t13e,t13f])){const k=RP(t,YLD0,YLD1-.45);if(t>=YLD1-.4)return null;return {x:KFX,y:-60*0,s:KS_*(1-.0*k),k,o:{em:t<sA(161)?'mutlu':'yumusak',bk:[-.85,.6],amp:am,ct:.25+.75*k,kp:1,elg:t>eA(160)-.1&&t<YLD1?[KF([[eA(160)-.1,372],[eA(160)+.35,-120],[eA(161),-120],[YLD0,-160]],t),KF([[eA(160)-.1,-300],[eA(160)+.35,-420],[eA(161),-420]],t)]:null,elt:IC(t,[sA(162)-.2,YLD0])?[-470,-700+Q(t*9)*30]:null,avuc:[.8,.7]}}}
 if(IC(t,[t11,t11b])){const x=KF([[PTL,-1560],[PTL+.55,-900,LIN],[PTL+1.0,-640,LIN],[DIZ,-500,YVS]],t),d=easeIO(RP(t,DIZ-.25,DIZ+.2));const el0=[-330,-150],uz=easeIO(RP(t,wA(119,0),wA(119,0)+.6))*(1-easeIO(RP(t,sA(121)+.2,sA(121)+.9))),kal=easeIO(RP(t,sA(121)+1.2,sA(121)+1.8))*(1-easeIO(RP(t,sA(122),sA(122)+.6)));return {x,y:-205*1.1*d+(t<DIZ-.25?Math.abs(Q((t-PTL)*9))*26:0),s:1.12,o:{bacak:d<.98?1:0,em:t<sA(121)?'aci':t<tm4?'huzun':t<HCL?'huzun':'kararli',bk:t<HCL+.1?[.85,.45]:[1,.05],amp:am,ct:.85+.15*Q(t*3),kir:RP(t,sA(119),sA(119)+1)*.75,kp:0,elg:[lerp(lerp(360,430,uz),70,kal),lerp(lerp(-190,-360,uz),-470,kal)],elt:el0,avuc:[.2,lerp(.35,.9,uz)]}}}
 if(t>=t11b&&t<g5||IC(t,[g7,t14])){const z=[t12k,t12v,t12x,g3,g7].some(a=>1),yo=clamp((t-t11b)/20),don=t>=g7?1:0,al=RP(t,sA(144),sA(145));const d=t>=t12v&&t<g7+.6?1:0,d2=t>=t12v?(t<g7+.9?1:1-easeIO(RP(t,g7+.9,g7+1.6))):0;const it=[Q(t*19)*4*(t<PAR?1:0),Q(t*23)*3*(t<PAR?1:0)];return {x:KX4+it[0],y:-205*1.12*d2+it[1],s:1.12,o:{bacak:d2>.98?0:1,em:t<t12k?'telas':t<t12v?'kararli':t<PAR?'aci':'mutlu',bk:t<PAR?(am>.05&&t>t12v?[-.85,.4]:[.9,0]):[-.85,.5],amp:am,ct:t<g7?1:1-.75*easeIO(RP(t,g7+1.0,g7+1.9)),kir:t<g7?.35+.65*RP(t,t11b,t12v):1-easeIO(RP(t,g7+1.0,g7+1.9)),kp:t<KPV?0:Math.min(1,RP(t,KPV,KPV+.4)),eg:0,el4:t<g7+.7?[[410,-640+Q(t*3)*8],[452,-380+Q(t*3+1)*8]]:null,avuc:[1,1]}}}
 return null};
const KX4=1010;
const KRVY=t=>{const k=KV(t);return k?[k.x,k.y+850*k.s]:[540,900]};
const KCZ=(t,X,Y,f)=>{/* X,Y: ayak (katman koordinatı) */const k=KV(t);if(!k)return '';const o={...k.o};let el=[[-372,-300],[372,-300]],ds=[[-440,-500],[440,-500]],er=[8,-8];
 if(Array.isArray(o.el)&&o.el.length===4)el=[[o.el[0],o.el[1]],[o.el[2],o.el[3]]];
 if(o.elg){el[1]=o.elg;const om=[268,-650],m=[(om[0]+o.elg[0])/2,(om[1]+o.elg[1])/2],d=Math.hypot(o.elg[0]-om[0],o.elg[1]-om[1]),b=Math.sqrt(Math.max(900,210*210-d*d/4))*.9;const nx=(o.elg[1]-om[1])/(d||1),ny=-(o.elg[0]-om[0])/(d||1),q=nx*1>0||d<60?1:-1;ds[1]=[m[0]+Math.abs(nx)*b*.8+20,m[1]+Math.abs(ny)*b*.6];er[1]=clamp(Math.atan2(o.elg[0]-ds[1][0],-(o.elg[1]-ds[1][1]))*180/DI-180+ (0),-360,360)}
 if(o.elt){el[0]=o.elt;ds[0]=o.elt[1]<-500?[-430,-520]:[-440,-420]}
 if(o.el4){el=o.el4;ds=[[70,-520],[400,-520]];er=[-90,-90]}
 return `<g transform="translate(${X} ${Y}) scale(${k.s})">${KRVN.krv(t,{...o,el,ds,er})}</g>`};
const KRVA=t=>{const k=KV(t);if(!k||k.y<-1200)return '';const cx=SHN(t).fix.x,X=k.x+420-(cam(t).x-540)*.5;let h=KCZ(t,X,930-k.y);
 if(k.k>0){/* ışığa dönüşür */const c=[X,930-620*k.s],u=k.k;h=`<g opacity="${1-RP(u,.55,.95)}">${h}</g><circle cx="${c[0]}" cy="${c[1]}" r="${300+500*Q(u*DI)}" fill="url(#zIsk)" opacity="${Math.min(1,u*2)*(1-RP(u,.8,1))}"/>`+N_(22,i=>{const q=clamp(u*1.5-i*.02);return `<circle cx="${c[0]+CS(i*2.4)*(420*(1-q)+20)}" cy="${c[1]+Q(i*2.4)*(560*(1-q)+20)}" r="${9+6*Q(t*9+i)}" fill="${i%3?'#FFE27A':'#FFF'}" opacity="${Math.min(1,u*4)*(1-RP(u,.9,1))}"/>`})}
 if(IC(t,[t3b,t3c])&&t>=DSP){const p=HP3(t);h+=G2(p[0]+420-(cam(t).x-540)*.5,930-p[1],p[2],CZ.parca(...HK3),p[3])}
 if(IC(t,[t7e,KNK+.02])){const e=k.o.ely;h+=G2(e[0]+420-(cam(t).x-540)*.5,930-e[1]-70,1,CZ.parca(12,3),lerp(-30,0,RP(t,t7e,KNK-.1)))}
 if(IC(t,[KNK,KNK+.5])){const c=HKW(12,3,700);h+=`<circle cx="${c[0]+420-80}" cy="${930-c[1]}" r="${lerp(60,340,RP(t,KNK,KNK+.5))}" fill="none" ${STR(24*(1-RP(t,KNK,KNK+.5))+3,'#FFE27A')} opacity="${1-RP(t,KNK,KNK+.5)}"/>`}
 return h};
/* 21-22: Pıtır'ın üstüne düşen parça, elin içinde durur */
const HP3=t=>{const a=HKW(...HK3,1560);if(t<TUT_){const u=RP(t,DSP,TUT_);return [lerp(a[0],1262,u),lerp(a[1],712,u*u),1,u*130]}const e=KEL(t);return [e[0]+12,e[1]+72,1,130]};
/* yıldıza giden ışık */
const YLDY=t=>{if(!IC(t,[YLD1-.55,YLD1]))return '';const u=easeIO(RP(t,YLD1-.55,YLD1)),a=[KFX,620*KS_],b=[300,1350],x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u)+260*Q(u*DI);return `<circle cx="${x}" cy="${Yw(y)}" r="90" fill="url(#zIsk)"/><circle cx="${x}" cy="${Yw(y)}" r="26" fill="#FFF" ${STR(7,'#FFC83A')}/>`+N_(9,k=>{const v=Math.max(0,u-.03*(k+1));return `<circle cx="${lerp(a[0],b[0],v)}" cy="${Yw(lerp(a[1],b[1],v)+260*Q(v*DI))}" r="${20-k*2}" fill="#FFE27A" opacity="${.8-k*.08}"/>`})};
const SAAT=t=>{const g=t<t13?17:23.98,m=t<t13?17*60+ (3599-SNY(t))/60:t<HVF?1439+RP(t,SY3[0],HVF):1440;return [m/60,m%60]};
const ELK=(t,w)=>{const kk=w?.0:.12;if(t<TIK0+.3)return 1;if(t<t13){if(t>=g5+.6)return RP(t,g5+.6,g5+1.4);const k=1-RP(t,TIK0+.3,TIK0+.75+(w?.25:0));return t<TIK0+.9?Math.max(0,k):0}return 1};
/* ---------- YARATIKLAR ---------- */
/* no, delik x (dünya), iniş x, yükseklik, başlangıç, süre, boy, kaçışı */
const YTK=[[0,300,415,0,t2+.0,sA(10)+.75-t2,1.05],[1,820,905,0,t2+.25,sA(10)+1.5-t2,1.05],[2,1400,1474,1,sA(11)+2.6,sA(12)-.12-sA(11)-2.6,.62],[3,-420,-250,0,t2+.1,2.7,.95],[4,1700,1760,0,t2+.5,2.9,1],[5,-900,-800,0,t2+.9,3.0,.9],[1,2050,1990,0,t2+1.3,3.1,.9]];
const SAPY=560;/* Bıdık'ın şapkasının tepesi (yerel gözlem) */
const YPOZ=(q,t)=>{const [i,x0,x1,sp,a,d]=q,u=RP(t,a,a+d);const yb=sp?SAPY:0,y=lerp(1560,yb,1-(1-u)*(1-u*.0)),sal=Q((t-a)*1.7+i)*(1-u);return {x:lerp(x0,x1,easeIO(u))+sal*46,y,r:sal*9,in:u>=1,u}};
const semsiye=(i,s)=>`<path d="M-64 -168 L0 -40 M64 -168 L0 -40 M0 -190 V-40" ${STR(5,'#FFFFFF')}/>${G2(0,-232,s,CZ.parca(3+i,2+i%3))}`;
const YCZ=(q,t)=>{if(t<q[4])return '';const p=YPOZ(q,t),s=q[6],kac=t>KCG?RP(t,KCG+q[0]*.06,KCG+q[0]*.06+2.2):0;let x=p.x+kac*kac*2600+(kac>0?kac*300:0);const ini=RP(t,q[4]+q[5],q[4]+q[5]+.45),sq=p.in?Math.exp(-(t-q[4]-q[5])*7)*Q((t-q[4]-q[5])*22)*.12:0;
 const bk=!p.in?[Q(t*2),.6]:t<sA(15)+.8?[Q(t*1.3+q[0])*.5,-.8]:[.6,-1];
 return `<g transform="translate(${x} ${Yw(p.y)})">${ini<1?`<g opacity="${1-ini}" transform="translate(0 ${-60*s+ini*-120}) rotate(${p.r*1.6+ini*40})">${semsiye(q[0],.8)}</g>`:''}<g transform="scale(${1+sq} ${1-sq})">${CZ.yaratik(q[0],0,0,s,t,{kork:1,bak:bk,yuru:kac>0?1:0,yon:kac>0?1:1,r:p.r})}</g></g>`};
const KCG=eA(19)+.1;
/* ---------- HALK ---------- */
const HLKM=[[0,-1190,1.02,0],[3,-1010,.94,.2],[1,1690,1.05,.1],[4,1850,.94,.3]];
const HALKC=t=>{if(t>=t2+0&&t<t3b){const k=KCG;return HLKM.map(([i,x,s,g])=>{const u=t>KRY1-.4+g?RP(t,KRY1-.4+g,KRY1+1.6+g):0;return u>=1?'':CZ.halk(i,x-70*(x<0?1:-3)+u*u*1700*(x<0?-1:1),Yw(6),s,t,{bak:[x<0?.6:-.6,-1],m:t<sA(16)?'o':'kork',kos:u>0?1:0,yon:x<0?-1:1})}).join('')}
 if(t<t2)return HLKM.map(([i,x,s])=>CZ.halk(i,x,Yw(6),s,t,{bak:[x<0?.8:-.8,-.9],m:t<TIK0?(i%2?'gul':'o'):t<CTL?'o':'kork'})).join('');
 if(IC(t,[t3b,t3c]))return [0,1,2].map(k=>{const u=RP(t,t3b-.4+k*.35,t3b+1.8+k*.35);return u<=0||u>=1?'':CZ.halk(k+2,300+u*2900,Yw(16),.9,t,{kos:1,yon:1,bak:[1,0],m:'kork'})}).join('');
 return ''};
/* ---------- MEYDAN ---------- */
const HEDK=()=>G2(-140,936,1,SN.kutu(0,0,240,CY+2,'#58C7A8','#FFD25A',1));
const PRCY=t=>{const a=HKW(...PRK,440),h=[track('T',t).x+CEBX,CEBY];if(t<PRC0)return [...a,1,0];if(t<PRC1){const u=RP(t,PRC0,PRC1),v=u*u*(1.5-.5*u);return [lerp(a[0],h[0],u)+Q(u*DI)*60,lerp(a[1],h[1],v),lerp(1,.62,u),(1-u)*-300]}return [h[0],h[1],.62,0]};
const CEBX=128,CEBY=214;
const MSF=(x,s)=>`<g transform="translate(${x} ${Yw(-6)}) scale(${s})"><path d="M-250 -122 H250 L262 -18 Q236 4 212 -14 Q188 8 164 -12 Q140 8 116 -12 Q92 8 68 -12 Q44 8 20 -12 Q-4 8 -28 -12 Q-52 8 -76 -12 Q-100 8 -124 -12 Q-148 8 -172 -12 Q-196 8 -220 -12 Q-242 4 -262 -18Z" fill="url(#zHal)" ${STR(10,'#5A1530')}/><path d="M-250 -122 H250 L254 -92 H-254Z" fill="#FFF3E0" ${STR(7,'#5A1530')}/></g>`;
const BARK=t=>/* 157: evlerine dönen yaratıklar: deliğe doğru yıldız ışığıyla yükselir */YTK.filter(q=>!q[3]).slice(0,5).map((q,k)=>{const x0=[1290,-1010,-760,1980,2140][k],a=sA(157)-.6+k*.35,u=RP(t,a,a+3.3),v=easeIO(u);if(u>=1)return '';const x=x0+Q(u*6+k)*50*u,y=v*1750;return `<g transform="translate(${x} ${Yw(y)})">${u>0?`<circle cy="-90" r="190" fill="url(#zIsk)" opacity="${Math.min(1,u*5)*.8}"/>`:''}${CZ.yaratik(q[0],0,0,.95,t,{kork:0,bak:[x0<700?.8:-.8,-.3],r:Q(t*2+k)*6*Math.min(1,u*8)})}</g>`}).join('');
const DLM=t=>{/* pastadan bir dilim: Korvan'ın avucuna */const a=eA(160)+.02,b=a+.75;if(t<a||t>=YLD0+.35)return null;const hd=[KFX-120*KS_,420*KS_+76];if(t<b){const p=ZPB(t,a,b-a,1560,330,hd[0],hd[1],360);return [...p,RP(t,a,b)*360]}return [...hd,0]};
const dilim=()=>`<path d="M-62 34 L58 34 L58 -22 L-62 6Z" fill="url(#zPas)" ${STR(8)}/><path d="M-62 6 L58 -22 L40 -44 Z" fill="#FF7A94" ${STR(8)}/><path d="M-62 18 L58 4" ${STR(8,'#FF5A7A')}/><circle cx="26" cy="-46" r="13" fill="#E8354E" ${STR(6)}/>`;
const MEYD=t=>{const k=CY;if(t>=t13)return SDK(HEDS(t)+MSF(1500,1.04)+gW(1580,118,.92,0,CZ.pasta(1,t,1))+BARK(t)+(DLM(t)?(d=>gW(d[0],d[1],1.05,d[2],dilim()))(DLM(t)):''));
 let h=HEDK()+SDK(HALKC(t));if(IC(t,[t2,t3b]))h+=SDK(YTK.filter(q=>!q[3]).map(q=>YCZ(q,t)).join(''));
 if(IC(t,[t3b,t3c])){h+=SDK([0,3,5].map((i,k)=>{const u=RP(t,t3b-.3+k*.5,t3b+2.0+k*.5);return u<=0||u>=1?'':CZ.yaratik(i,150+u*3000,Yw(10),.85,t,{kork:1,yuru:1,bak:[1,-.4]})}).join(''))}
 if(IC(t,[t3c,t4]))h+=SDK(KAPIY(t));if(t>=t14b&&t<t13)h+=SDK(YTK.filter(q=>!q[3]).slice(0,4).map((q,i)=>CZ.yaratik(q[0],[-250,-20,1130,1400][i]-30,Yw(0),.95,t,{kork:0,bak:[0,-1]})).join(''));
 return h};
/* finalde meydanın süsü: hediyeler ve fener ipi */
const HEDS=t=>`<g transform="translate(-420 570)">${SN.kutu(-430-60,936,150,116,'#FF7AA8','#FFF6E6')}</g>`;
/* dükkânın sokak kapısı: girilince kapanır */
const KAPIY=t=>'';
/* ---------- DÜKKÂN ---------- */
const MSX=t=>t<MSA?1180:lerp(1180,1900,easeIO(RP(t,MSA,MSA+.75))),HLK=t=>easeIO(RP(t,HLC,HLC+.6)),KPA_=t=>back(clamp(RP(t,KPG,KPG+.5)));
const KPK=(t)=>{/* tuzak kapı */const X=WX(DLK_[0]),Y=1010,k=KPA_(t);return `<path d="M${X-176} ${Y-46} H${X+176} L${X+206} ${Y+48} H${X-206}Z" fill="#6B3E26" ${STR(10,'#3E2216')}/>${k<=.01?`<path d="M${X-150} ${Y-34} H${X+150} L${X+176} ${Y+36} H${X-176}Z" fill="url(#zAhY)" ${STR(8,'#3E2216')}/><path d="M${X-70} ${Y-34} L${X-84} ${Y+36} M${X+10} ${Y-34} V${Y+36} M${X+84} ${Y-34} L${X+100} ${Y+36}" ${STR(6,'#7E4A2C')}/><circle cx="${X}" cy="${Y+14}" r="17" fill="none" ${STR(9,'#FFD25A')}/>`:`<path d="M${X-150} ${Y-34} H${X+150} L${X+176} ${Y+36} H${X-176}Z" fill="#0F1C3A" ${STR(8,'#3E2216')}/><path d="M${X-140} ${Y-30} H${X+140} L${X+120} ${Y-6} H${X-120}Z" fill="#6FE3F0" opacity="${.5*k}"/><path d="M${X-120} ${Y-20} L${X-190-40*k} ${Y-620} H${X+190+40*k} L${X+120} ${Y-20}Z" fill="#8FF0FF" opacity="${.16*k}"/><path d="M${X-150} ${Y-34} H${X+150} L${X+146+6*k} ${Y-34-190*k} H${X-146-6*k}Z" fill="url(#zAh)" ${STR(9,'#3E2216')}/><path d="M${X-60} ${Y-36} V${Y-34-186*k} M${X+30} ${Y-36} V${Y-34-186*k}" ${STR(6,'#7E4A2C')}/>`}`};
const HLKC=t=>{const k=HLK(t);if(k<=0)return SN.halK(1180,1010,330,74);const xl=lerp(850,1480,k);if(k>=1)return HRUL(1530,1010,1);return `<clipPath id="hlkk"><rect x="${xl}" y="880" width="900" height="260"/></clipPath><g clip-path="url(#hlkk)">${SN.halK(1180,1010,330,74)}</g>${HRUL(xl+20,1010,.35+.65*k)}`};
const HRUL=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s} ${s})"><ellipse cx="0" cy="58" rx="60" ry="12" fill="#2A1008" opacity=".3"/><path d="M-44 -66 Q-58 -76 -50 40 Q-40 62 0 62 Q40 62 50 40 Q58 -76 44 -66 Q0 -46 -44 -66Z" fill="url(#zHal)" ${STR(10,'#5A1530')}/><ellipse cy="-66" rx="46" ry="17" fill="#FFD9C0" ${STR(9,'#5A1530')}/><path d="M-26 -66 Q0 -80 22 -66 Q4 -54 -8 -64" fill="none" ${STR(6,'#9C2442')}/><path d="M-50 -20 Q0 0 50 -20 M-50 14 Q0 34 50 14" fill="none" ${STR(7,'#FFD25A')}/></g>`;
/* aranan çekmeceli dolap (7 ve sonrası) */
const DLP7=t=>{const x=WX(690),y=892,a=(k,f)=>{const o=[.9,.55,.75][k]*(t>=t7?1:0)+(IC(t,[t7,wA(63,2)])?.06*Q(t*9+k*2):0);return `<g transform="translate(0 ${-250+k*82})"><path d="M-112 -34 H112 V34 H-112Z" fill="#4A2818" ${STR(7,'#3E2216')}/><g transform="translate(${-10*o} ${16*o})"><path d="M-118 -30 H118 V38 H-118Z" fill="url(#zAhY)" ${STR(9,'#3E2216')}/><path d="M-104 -20 H104" ${STR(6,'#F0C48E')} opacity=".7"/><circle cy="6" r="12" fill="#FFD25A" ${STR(6,'#3E2216')}/></g></g>`};return `<g transform="translate(${x} ${y})"><ellipse cy="8" rx="170" ry="16" fill="#2A1008" opacity=".3"/><path d="M-132 0 V-306 H132 V0Z" fill="url(#zAh)" ${STR(11,'#3E2216')}/><path d="M-148 -306 H148 V-330 H-148Z" fill="url(#zAhY)" ${STR(9,'#3E2216')}/><path d="M-120 0 V20 M120 0 V20" ${STR(20,'#3E2216')}/>${[0,1,2].map(a).join('')}${SN.cay(60,-330,.8,'#6FC3E8',3)}</g>`};
const corap=`<path d="M-22 -60 H22 V6 Q30 30 62 34 Q76 60 44 66 H-6 Q-26 60 -22 20Z" fill="#E8485A" ${STR(8)}/><path d="M-22 -60 H22 V-40 H-22Z" fill="#FFF6E6" ${STR(7)}/><path d="M-20 -18 H22 M-20 2 H24" ${STR(7,'#FFF6E6')}/>`,kasik=`<path d="M0 60 V-14" ${STR(20)}/><path d="M0 60 V-14" ${STR(9,'#E9EEFA')}/><ellipse cy="-40" rx="22" ry="30" fill="#E9EEFA" ${STR(8)}/>`,makara=`<path d="M-34 -36 H34 V-20 H-34Z M-34 20 H34 V36 H-34Z" fill="#D99A5A" ${STR(8)}/><path d="M-26 -20 H26 V20 H-26Z" fill="#7FC46A" ${STR(8)}/><path d="M-26 -8 H26 M-26 8 H26" ${STR(5,'#2F8A5E')}/>`,canc=`<path d="M-44 30 Q-40 -50 0 -50 Q40 -50 44 30Z" fill="url(#zAlt)" ${STR(8)}/><path d="M-52 30 H52" ${STR(12)}/><circle cy="42" r="11" fill="#8A5A1E" ${STR(5)}/>`,kitap=(c)=>`<path d="M-54 -36 H54 V36 H-54Z" fill="${c}" ${STR(9)}/><path d="M-44 28 H52 V40 H-44Z" fill="#FFF6E6" ${STR(6)}/><path d="M-30 -14 H30" ${STR(7,'#FFE9A8')}/>`;
const ESY=[[corap,-60,0,30],[kasik,980,-40,96],[kitap('#5C6BC8'),1080,0,-8],[makara,60,-60,14],[canc,-190,-30,-16],[kitap('#C8455A'),1240,-50,12],[kasik,190,-90,-80]];
const ESYC=t=>ESY.map(([h,x,a,r],k)=>{const t0=t7-1.0+k*.52,u=RP(t,t0,t0+.95);if(u<=0)return '';const p=ZPB(t,t0,.95,650+k*12,290,x,a+34,520-k*22);return gW(p[0],p[1],.95,u<1?r+(1-u)*(k%2?540:-540):r,h)}).join('');
const ESYF=t=>t<t7?[]:ESY;
const DUKD=t=>{let h='';if(t<t5){h+=KPK(t)+HLKC(t);h+=G2(MSX(t),t<MSA?1010:lerp(1010,936,RP(t,MSA,MSA+.75)),1,SN.cayMasa(0,0,1),t<MSA+.75&&t>MSA?Q((t-MSA)*30)*2:0)}
 else h+=SN.halK(1180,1010,330,74)+DLP7(t)+SN.cayMasa(1900,936,1);
 /* Mırmır'ın altındaki yarım harita: ucu hep görünür */if(t<BLH)h+=SDK(YRHC(-430,132,-8,.42));
 if(t>=t7)h+=SDK(ESYC(t));
 const X=t<t12s?null:t<t12u?KF([[t12s,1900],[t12k,1560]],t,LIN):t<t12v?KF([[t12u,1420],[t12v,1220]],t,LIN):t<t14b?1020:null;if(X&&t<PAR)h+=CZ.hiclik(WX(X),t,{yon:-1});return h};
const YRHC=(x,a,r,s)=>gW(x,a,s,r,`<g transform="translate(-105 0)">${CZ.harita(2)}</g>`);
/* halının altındaki deliğe inen kişinin önünde kalan zemin */
let DZM=null;const DUKZ=t=>{if(!IC(t,[AT1+.3,t5]))return '';if(!DZM)DZM=SN.dukkan()[3].s();const X=WX(DLK_[0]),Y=1010;return `<g transform="translate(-420 570)"><clipPath id="dzmk"><path d="M${X-176} ${Y+34} H${X+176} L${X+420} ${Y+40} V2400 H${X-420} V${Y+40}Z"/></clipPath><g clip-path="url(#dzmk)">${DZM}<path d="M${X-206} ${Y+48} H${X+206}" ${STR(12,'#3E2216')}/></g></g>`};
/* harita yakın plan */
const HARD=t=>{const p=1+.04*Q((t-sA(30))*6),y29=t>=wA(29,9)-.1?RP(t,wA(29,9)-.1,wA(29,9)+.4):0,k30=t>=wA(30,2)-.1?RP(t,wA(30,2)-.1,wA(30,2)+.35):0,k31=t>=wA(30,6)-.2?RP(t,wA(30,6)-.2,wA(30,6)+.2):0;const hal=(x,y,r,k)=>k<=0?'':`<ellipse cx="${x}" cy="${y}" rx="${r*1.15}" ry="${r}" fill="none" ${STR(15,'#E0344E')} stroke-dasharray="${2*DI*r*1.08*k} 9999" transform="rotate(-24 ${x} ${y})"/>`;return `<g transform="translate(960 440) scale(${3.5+.12*RP(t,t4m,t4n)}) rotate(-2)"><g transform="translate(105 0)">${CZ.harita(1)}</g></g>`+HRTI(t,y29,k30,k31,hal)};
const HRTI=(t,a,b,c,hal)=>hal(HI[0][0],HI[0][1],HI[0][2],a)+hal(HI[1][0],HI[1][1],HI[1][2],b)+(c>0?`<g transform="translate(${HI[2][0]} ${HI[2][1]}) scale(${.36*back(clamp(c))})">${CZ.rakam('00:59:59',150)}</g>`:'');
const HI=[[800,470,150],[1010,560,110],[1010,760]];
/* ---------- TÜNEL ---------- */
const FNRC=(x,y,yon,w,L_,t)=>`<path d="M${x} ${y-18} L${x+yon*L_} ${y-w} Q${x+yon*(L_+90)} ${y} ${x+yon*L_} ${y+w} L${x} ${y+18}Z" fill="#FFF3B0" opacity=".2"/><path d="M${x} ${y-12} L${x+yon*L_*.92} ${y-w*.55} Q${x+yon*(L_*.92+50)} ${y} ${x+yon*L_*.92} ${y+w*.55} L${x} ${y+12}Z" fill="#FFF3B0" opacity=".22"/>`;
const TUND=t=>{let h='';if(IC(t,[t5,t5r])&&t>=tp[0])h+=SN.biyTas(960,436,1.16);
 if(t<tp[0])h+=SN.kristal(960,560,1.15,'#6FE3F0',2,6)+SN.kristal(1010,900,.0,'#6FE3F0',2);
 if(IC(t,[t5r,t6])){h+=G2(960-0,1006,.95,CZ.ayakizi(t));
  const k=clamp((t-(sA(51)-.55))/.35),kp=(t%2.9)<.13?.1:1;if(k>0)h+=SDK(`<g opacity="${k}"><path d="M-900 ${Yw(-10)} V${Yw(560)} Q-890 ${Yw(1010)} -560 ${Yw(1010)} Q-250 ${Yw(1010)} -240 ${Yw(560)} V${Yw(-10)}Z" fill="#0C1636" opacity=".62"/>${[-92,92].map((d,i)=>`<g transform="translate(${-560+d+Q(t*.7)*10} ${Yw(700)}) scale(1 ${kp})"><circle r="120" fill="url(#zIsk)" opacity=".7"/><path d="M-46 0 Q0 -46 46 0 Q0 42 -46 0Z" fill="#FFD25A" ${STR(9,'#FFF3C0')}/><circle cx="16" r="15" fill="#7A3A0C"/></g>`).join('')}</g>`)}
 const p=track('PA',t);if(vis_('PA',t)&&t<t6){const y0=930-150,sag=t>=t5r?1:-1;h+=FNRC(WX(p.x)+sag*150,y0,sag,190,900,t)}
 return h};
/* ---------- KÖPRÜ ---------- */
const TAHT=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-40 -13 H40 V13 H-40Z" fill="url(#zAhY)" ${STR(9,'#4A2A1A')}/><path d="M-26 -3 H20" ${STR(4,'#F0C48E')} opacity=".8"/></g>`;
const KOPN=t=>{/* köprü noktaları (dünya) */const n=15,o=[];for(let i=0;i<=n;i++){const u=i/n,x=lerp(UCS,UCG,u);let y=t<KIR?SRK(t,x):SRK(KIR,x);o.push([x,y])}return o};
const KOPD=t=>{const P=KOPN(t),T=t-KIR;let h='';const ip=(A,d)=>`<path d="${A.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+Yw(p[1]+d).toFixed(1)).join('')}" fill="none" ${STR(17,'#3E2A1A')}/><path d="${A.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+Yw(p[1]+d).toFixed(1)).join('')}" fill="none" ${STR(8,'#D9A86A')}/>`;
 const CIZ=A=>{let s=ip(A,150)+ip(A,-8);A.forEach((p,i)=>{if(i%2===0)s+=`<path d="M${p[0]} ${Yw(p[1]+150)} V${Yw(p[1]-8)}" ${STR(9,'#3E2A1A')}/>`;if(i<A.length-1){const q=A[i+1],r=Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/DI;s+=TAHT((p[0]+q[0])/2,Yw((p[1]+q[1])/2-10),r,1)}});return s};
 if(T<0){const kt=IC(t,[sA(53)-.3,KIR]);h+=CIZ(P);if(kt)h+=N_(4,k=>{const u=((t-sA(53)+.3)*.8+k*.27)%1;return TAHT(-300+k*260,Yw(-60-900*u*u),u*200,.6)})}
 else{/* kopan iki yarı: kayalara asılı kalır */const c=6,u=easeIO(clamp(T/.75)),sal=Q(T*3.2)*Math.exp(-T*.9)*70;const yar=(ucx,yon,A)=>A.map((p,i)=>{const d=Math.abs(p[0]-ucx),hed=[ucx-yon*26+yon*-1*8+sal*(d/800)*-yon,-d];return [lerp(p[0],hed[0],u),lerp(p[1],hed[1],u)]});
  const L1=yar(UCS,-1,P.slice(0,c+1)),R1=yar(UCG,1,P.slice(c+1).reverse());h+=CIZ(L1)+CIZ(R1).replace(/$/,'');
  h+=T<1.6?N_(5,k=>TAHT(-10+k*50,Yw(P[6][1]+90*T-900*T*T*(.8+.1*k)),T*(200+k*60)*(k%2?1:-1),.85)):''}
 return SDK(h)};
const EL6=t=>{/* tutuşan eller */const a=track('PA',t),b=track('T',t);return t<CK[2]?[lerp(a.x,b.x,.46),lerp(a.y+352,b.y+44,.5)]:[lerp(a.x,b.x,.5),lerp(a.y+235,b.y+120,.5)]};
const IPT=t=>{/* Fıstık'la Dino'nun çektiği ip */if(!IC(t,[wA(59,6)-.4,t6b]))return '';const k=easeIO(RP(t,wA(59,6)-.4,wA(59,6))),a=[track('T',t).x+150,track('T',t).y+118],n=track('N',t),d=track('D',t),b=[n.x-46,n.y+112],c=[d.x-70,d.y+120],c2=[d.x+150,d.y+16];const g=[lerp(b[0],a[0],k),lerp(b[1]-90,a[1],k)],sk=IC(t,[wA(59,6),CKS])?0:34;const D_=`M${g[0]} ${Yw(g[1])} Q${(g[0]+b[0])/2} ${Yw((g[1]+b[1])/2-sk)} ${b[0]} ${Yw(b[1])} L${c[0]} ${Yw(c[1])} Q${c[0]+100} ${Yw(c[1]-20)} ${c2[0]} ${Yw(c2[1])}`;return `<path d="${D_}" fill="none" ${STR(20,'#3E2A1A')}/><path d="${D_}" fill="none" ${STR(10,'#D9A86A')}/>`};
/* ---------- ÇATI ---------- */
const BYX=t=>t<t12r?null:t<t12s?KF([[t12r,1560],[t12s,1440]],t,LIN):t<t12x?1260:t<PAR?1080:null;
const CATU=t=>{const x=BYX(t);return x?CZ.hiclik(x,t,{yon:-1}):''},CATD=t=>'';
/* ---------- AYNA ODASI ---------- */
/* asılı aynalar: x (dünya), alt yük, genişlik, yükseklik, kim, ölçek, dönüş, renk */
const AYN=[[-640,470,300,420,'PA',.62,-7,0],[60,600,330,460,'T',.78,5,1],[560,470,300,470,'T',.66,-3,2],[1120,640,340,430,'PA',.72,6,0],[1660,430,300,420,'T',.7,-6,1],[560,30,300,400,'PA',.6,0,2],[1760,40,260,340,'T',.6,4,0],[-790,30,230,320,'T',.55,-3,2]];
const CERC=(w,h,c)=>{const n=18;return `<path d="M${-w/2} ${-h*.12} L${-w*.42} ${-h*.72} L${-w*.12} ${-h} L${w*.26} ${-h*.95} L${w/2} ${-h*.6} L${w*.46} ${-h*.1} L${w*.12} 0 L${-w*.3} ${-h*.02}Z"`},CREN=['#8FE8FF','#FFB0E0','#C8A8FF'];
const KLN=(id,t,s,fl)=>{const c=cam(t),p=track(id,t);return `<g transform="scale(${(fl?-1:1)*s} ${s}) translate(${-(p.x)} -1500) scale(${1/c.z}) translate(${-(540-c.x*c.z)} ${-(c.gs-1500*c.z)})"><use href="#${id==='T'?'slotT':'slot_'+id}"/></g>`};
const AYNA_=(t,k)=>{const cat=t>=sA(79)-.12?RP(t,sA(79)-.12,sA(79)+.5):0;
 if(k===0)return AYN.map(([x,a,w,h,id,s,r,c],i)=>{const X=x+427,Y=930-a,sh=CERC(w,h,'');return `<g transform="translate(${X} ${Y}) rotate(${r})"><clipPath id="ayk${i}">${sh}/></clipPath>${sh} transform="translate(0 0)" fill="url(#zCam)" ${STR(30,'#2A2470')}/><g clip-path="url(#ayk${i})"><rect x="-300" y="-700" width="600" height="800" fill="${['#CDEBFA','#F6DCF2','#DDD2FA'][c]}"/><path d="M-300 ${-h*.16} H300 V200 H-300Z" fill="${['#8FC4E6','#DBA8D6','#A898E0'][c]}"/><g transform="translate(0 ${-h*.12})">${KLN(id,t,s,1)}</g><path d="M${-w*.4} ${-h*.3} L${w*.05} ${-h*1.02} L${w*.2} ${-h*1.02} L${-w*.3} ${-h*.16}Z" fill="#FFF" opacity=".28"/></g>${sh} fill="none" ${STR(13,CREN[c])}/>${cat>0?CTLK(i,w,h,cat):''}</g>`}).join('');
 /* pencere: başka bir şehir */const po=t<CTA?1:1-RP(t,CTA,CTA+.35);let s='';const W=[-330,20,400,600];
 s+=`<g transform="translate(${W[0]} ${Yw(W[1])})"><ellipse cy="6" rx="240" ry="22" fill="#1E1A58" opacity=".5"/><clipPath id="pnck">${CERC(W[2],W[3],'')}/></clipPath>${CERC(W[2],W[3],'')} fill="#241A60" ${STR(34,'#1E1A58')}/><g clip-path="url(#pnck)">${BSKS(t,po)}</g>${CERC(W[2],W[3],'')} fill="none" ${STR(15,'#9FF0FF')}/>${t>=CTA?CTLK(9,W[2],W[3],RP(t,CTA,CTA+.4)):''}</g>`;
 /* çıkış: yansıması olmayan ayna */const E_=[1520,10,420,640];s+=`<g transform="translate(${E_[0]} ${Yw(E_[1])})"><ellipse cy="6" rx="250" ry="22" fill="#1E1A58" opacity=".5"/>${CERC(E_[2],E_[3],'')} fill="#BFF3E4" ${STR(34,'#1E1A58')}/><clipPath id="ckck">${CERC(E_[2],E_[3],'')}/></clipPath><g clip-path="url(#ckck)"><rect x="-300" y="-800" width="600" height="900" fill="#DDFBF0"/><path d="M-300 -90 H300 V60 H-300Z" fill="#8FD9C6"/><path d="M-120 -90 L-60 -330 Q0 -430 60 -330 L120 -90Z" fill="#6FC9B6" opacity=".8"/><path d="M-70 -90 L-34 -280 Q0 -340 34 -280 L70 -90Z" fill="#EAFFF6"/><path d="M-180 -180 L30 -640 L90 -640 L-130 -100Z" fill="#FFF" opacity=".35"/></g>${CERC(E_[2],E_[3],'')} fill="none" ${STR(15,'#8FF0C8')}/></g>`;return SDK(s)};
const CTLK=(i,w,h,k)=>{const x=-w*.1+SF.R(i)*w*.3,y=-h*(.4+SF.R(i+3)*.25);return `<g opacity="${Math.min(1,k*2)}">${N_(7,j=>{const a=j/7*2*DI+i,l=w*.52*k*(.7+SF.R(i*7+j)*.6);return `<path d="M${x} ${y} L${x+CS(a+.2)*l*.55} ${y+Q(a+.2)*l*.55} L${x+CS(a)*l} ${y+Q(a)*l*1.2}" fill="none" ${STR(7,'#FFFFFF')}/>`})}</g>`};
const BSKS=(t,o)=>`<rect x="-300" y="-700" width="600" height="800" fill="#2A1C66"/>${o<=0?'':`<g opacity="${o}"><rect x="-300" y="-700" width="600" height="800" fill="#6A4FC0"/><circle cx="60" cy="-470" r="130" fill="#B58BF0" opacity=".5"/>${N_(5,k=>`<path transform="translate(${-150+k*76} ${-540+(k%2)*96}) scale(.42)" d="${CZ.hucre(k,k+1,150,-75,-75)}" fill="#170A3C" ${STR(9,'#D8B8FF')}/>`)}${N_(3,k=>{const u=(t*.3+k*.33)%1;return `<path transform="translate(${-110+k*100} ${-520+u*420}) rotate(${u*200}) scale(.24)" d="${CZ.hucre(k+4,k,150,-75,-75)}" fill="#8F6AE0" ${STR(14,'#2A1C66')}/>`})}<path d="M-210 -130 V-300 L-170 -350 L-130 -300 V-250 L-90 -290 V-130Z M60 -130 V-330 L110 -300 V-380 L150 -340 V-130Z M190 -130 V-260 L240 -300 V-130Z" fill="#3A2A86" ${STR(8,'#22145A')}/><path d="M-300 -132 Q0 -160 300 -132 V60 H-300Z" fill="#8A74D8" ${STR(8,'#22145A')}/></g>`}`;
/* ---------- TAPINAK ---------- */
const IHY=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/.3,(b-t)/.3)),KKO=t=>Math.max(...[84,91,93,96,102].map(n=>IHY(t,sA(n)-.35,eA(n)+.25)),0);
const YILD=(n,x0,x1,y0,y1,t)=>N_(n,k=>`<circle cx="${x0+SF.R(k+3)*(x1-x0)}" cy="${y0+SF.R(k+70)*(y1-y0)}" r="${2.5+SF.R(k+9)*4}" fill="#FFF6D0" opacity="${.5+.4*Q(t*1.5+k)}"/>`);
const KAPD=t=>{const k=t<KPA?0:easeIO(RP(t,KPA,KPA+1.5)),X=960,yk=560,sh=IC(t,[KPA,KPA+1.5])?Q(t*50)*3:0;const kan=s=>`<g transform="translate(${s*(k*250)+sh} 0)"><path d="M${X} 866 V70 ${s<0?`Q${X-250} 60 ${X-272} 330 V866`:`Q${X+250} 60 ${X+272} 330 V866`}Z" fill="url(#zTas)" ${STR(12,'#1E3C54')}/><path d="M${X+s*40} 800 V200 M${X+s*226} 800 V360" ${STR(9,'#2F6478')}/>${N_(4,j=>`<path transform="translate(${X+s*134} ${290+j*140}) scale(.62)" d="${CZ.hucre(j+(s>0?4:0),j,150,-75,-75)}" fill="${j%2?'#F0B83A':'#6FE3D6'}" ${STR(12,'#1E3C54')}/>`)}</g>`;
 return `<path d="M${X-400} 880 V300 Q${X-390} -40 ${X} -50 Q${X+390} -40 ${X+400} 300 V880 H${X+286} V330 Q${X+270} 40 ${X} 40 Q${X-270} 40 ${X-286} 330 V880Z" fill="url(#zTas)" ${STR(14,'#1E3C54')}/>${N_(9,j=>{const a=DI*(.08+j*.105),x=X-CS(a)*340,y=330-Q(a)*330;return `<circle cx="${x}" cy="${y}" r="17" fill="#F0B83A" ${STR(7,'#1E3C54')}/>`})}<clipPath id="kpdk"><path d="M${X-280} 870 V330 Q${X-264} 46 ${X} 46 Q${X+264} 46 ${X+280} 330 V870Z"/></clipPath><g clip-path="url(#kpdk)"><rect x="${X-300}" y="0" width="600" height="900" fill="url(#zBos)"/>${YILD(40,X-280,X+280,50,860,t)}${kan(-1)}${kan(1)}</g>${G2(X,-205,1.18,SN.tasYuz(amp('K',t),.25+.75*KKO(t),t)+'')}${k>0&&k<1?N_(6,j=>`<circle cx="${X-250+j*100}" cy="${860-RP(t,KPA+j*.08,KPA+j*.08+1)*90}" r="${26+j%3*10}" fill="#BFD6D8" opacity="${.6*(1-k)}"/>`):''}`};
/* sınav 1: adım atınca beliren cam yol */
const S1D=t=>{const n=11,w=(S1RX-S1LX)/n,f=track('PA',t).x;return N_(n,i=>{const x=S1LX+w*(i+.5),k=clamp((f-x+150)/110),geri=0;if(k<=0)return '';const u=Math.exp(-Math.abs(f-x)/240),b=back(k);return `<g transform="translate(${WX(x)} 930) scale(${Math.max(.02,b)})"><ellipse cy="26" rx="${w*.62}" ry="60" fill="url(#zMvi)" opacity="${.35+.5*u}"/><path d="M${-w/2+5} -16 H${w/2-5} L${w/2+3} 26 H${-w/2-3}Z" fill="url(#zCam)" ${STR(8,'#2F78C0')}/><path d="M${-w/2+5} 26 H${w/2-1} V44 H${-w/2+1}Z" fill="#5AA9DE" ${STR(7,'#2F78C0')}/><path d="M${-w*.3} -6 H${w*.1}" ${STR(6,'#FFF')}/></g>`})};
const S1LX=-170,S1RX=1280;
/* sınav 2: konuşan yüz ve küçülen zemin */
const S2Y=t=>`<g transform="translate(${960} ${40+Q(t*.9)*10})"><ellipse cy="0" rx="420" ry="380" fill="url(#zMvi)" opacity="${.25+.35*KKO(t)}"/>${G2(0,0,1.5,SN.tasYuz(amp('K',t),.25+.75*KKO(t),t)+SN.atkiT)}</g>`;
const S2R=t=>KF([[KUC,1010],[KUC+.7,700,back],[DOS,700],[DOS+.7,1080]],t);
const S2D=t=>{const r=S2R(t),X=960,Y=950,sr=IC(t,[KUC,KUC+.7])?Q(t*60)*6:0;const tas=(R0,rx)=>`<path d="M${X-rx} ${Y} Q${X-rx*.86} ${Y+250} ${X-rx*.36} ${Y+420} L${X} ${Y+560} L${X+rx*.36} ${Y+420} Q${X+rx*.86} ${Y+250} ${X+rx} ${Y}Z" fill="#3A6C84" ${STR(13,'#1E3C54')}/><path d="M${X-rx*.8} ${Y+120} L${X-rx*.3} ${Y+150} L${X-rx*.36} ${Y+330} M${X+rx*.2} ${Y+130} L${X+rx*.1} ${Y+380} M${X+rx*.7} ${Y+110} L${X+rx*.42} ${Y+300}" fill="none" ${STR(9,'#2A5570')}/><ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${rx*.135}" fill="url(#zTas)" ${STR(13,'#1E3C54')}/><ellipse cx="${X}" cy="${Y}" rx="${rx*.93}" ry="${rx*.112}" fill="none" ${STR(9,'#F0B83A')}/><ellipse cx="${X}" cy="${Y}" rx="${rx*.6}" ry="${rx*.066}" fill="none" ${STR(7,'#6FE3D6')}/>`;let h=`<g transform="translate(${sr} 0)">${tas(0,r)}</g>`;
 if(IC(t,[KUC,KUC+1.7]))h+=N_(14,k=>{const T=t-KUC-SF.R(k)*.25;if(T<0)return '';const s=k%2?1:-1,x=X+s*(720+SF.R(k+2)*290)+s*T*60,y=Y+10+90*T+900*T*T;return `<path transform="translate(${x} ${y}) rotate(${T*190*s}) scale(${.4+SF.R(k+5)*.5})" d="${CZ.hucre(k,2,130,-65,-65)}" fill="#6AA7B0" ${STR(14,'#1E3C54')}/>`});
 if(IC(t,[DOS,DOS+1.1])){const u=RP(t,DOS,DOS+1.1);h+=`<ellipse cx="${X}" cy="${Y}" rx="${700+u*600}" ry="${(700+u*600)*.135}" fill="none" ${STR(40*(1-u)+4,'#FFE27A')} opacity="${1-u}"/>`}return h};
/* sınav 3: dar kapı */
const S3W=t=>KF([[GNS,112],[GNS+.6,380,back]],t);
const S3D=t=>{const X=960,w=S3W(t),k=RP(t,GNS,GNS+.5);return `<path d="M${X-470} 880 V-20 H${X+470} V880Z" fill="#4E8096" ${STR(13,'#1E3C54')}/>${N_(7,j=>[-1,1].map(q=>q*400<-w-20||q*400>w+20||1?`<path transform="translate(${X+q*(395)} ${70+j*120}) scale(.5)" d="${CZ.hucre(j,q+2,150,-75,-75)}" fill="${(j+(q>0))%2?'#F0B83A':'#6FE3D6'}" ${STR(14,'#1E3C54')}/>`:'').join(''))}<path d="M${X-w-34} 880 V${330} Q${X-w-34} 170 ${X} 160 Q${X+w+34} 170 ${X+w+34} 330 V880Z" fill="url(#zTas)" ${STR(12,'#1E3C54')}/><clipPath id="s3k"><path d="M${X-w} 878 V340 Q${X-w} 206 ${X} 200 Q${X+w} 206 ${X+w} 340 V878Z"/></clipPath><g clip-path="url(#s3k)"><rect x="${X-500}" y="100" width="1000" height="800" fill="#FFF1B8"/><path d="M${X-w*.8} 880 L${X-w*.22} 560 H${X+w*.22} L${X+w*.8} 880Z" fill="#E8B85A"/><ellipse cx="${X}" cy="520" rx="${w*.9+60}" ry="260" fill="#FFFFFF" opacity=".75"/><path d="M${X-w} 878 V340 M${X+w} 878 V340" ${STR(26,'#FFD25A')} opacity=".6"/></g><path d="M${X-w} 878 V340 Q${X-w} 206 ${X} 200 Q${X+w} 206 ${X+w} 340 V878" fill="none" ${STR(10,'#F0B83A')}/>${G2(X,-150,1.0,SN.tasYuz(amp('K',t),.25+.75*KKO(t),t))}${IC(t,[GNS,GNS+.8])?N_(12,j=>{const a=j/12*2*DI,u=RP(t,GNS,GNS+.8);return `<path d="M${X+CS(a)*(w+80+u*120)} ${540+Q(a)*(380+u*100)} l${CS(a)*70} ${Q(a)*70}" ${STR(16*(1-u)+2,'#FFE27A')} opacity="${1-u}"/>`}):''}`};
/* ---------- KALP ODASI ---------- */
const TVB=[[0,-130,560,120],[3,20,600,150],[6,190,640,170],[2,340,590,140],[5,480,640,120],[8,90,790,150],[10,300,800,130]];
const TAVD=t=>{const T0=TVN;let h='';/* tavan çizgisi ve gedik */const X=570,ac=t>=T0-.3&&t<ORM1-.3;h+=`<path d="M-3400 -1900 H5800 V${-640} H-3400Z" fill="#24495F" ${STR(13,'#1E3C54')}/>${N_(30,k=>`<path d="M${-1500+k*170} -640 v-90" ${STR(8,'#1E3C54')}/>`)}`;
 if(t>=T0-.35&&t<ORM1)h+=`<path d="M${X-420} -636 L${X-300} -760 L${X-120} -700 L${X+40} -800 L${X+190} -710 L${X+340} -770 L${X+430} -636Z" fill="#0F1C3A" ${STR(11,'#1E3C54')} opacity="${1-RP(t,ORM1-.35,ORM1)}"/>`;
 if(t<T0-.35)return h;TVB.forEach(([i,x,a,b],k)=>{const g=SF.R(k)*.22,ux=RP(t,T0+g,DON),yk=1570+SF.R(k+3)*60,y=t<DON?lerp(yk,a,ux*ux):a+Q(t*1.6+k)*7*(t<ORM?1:1-RP(t,ORM,ORM+.3)),kr=t<ORM?0:easeIO(RP(t,ORM+k*.16,ORM+k*.16+Math.max(.9,ORM1-ORM-1.3))),hx=X+(k-3)*110-420,fy=lerp(y,yk+40,kr),fx=lerp(x,hx,kr),r=t<DON?ux*(k%2?160:-130):lerp((k%2?160:-130)+Q(t+k)*5,0,kr);if(kr>=1)return;h+=G2(WX(fx),930-fy,b/150,`<path d="${CZ.hucre(i,k,150,-75,-75)}" fill="url(#zTas)" ${STR(13,'#1E3C54')}/><path d="M-40 -34 H16" ${STR(9,'#CFEDEB')} opacity=".7"/>${t>=DON?`<path d="${CZ.hucre(i,k,150,-75,-75)}" fill="none" ${STR(8,'#FFD25A')} opacity="${.5+.4*Q(t*5+k)}"/>`:''}`,r)});
 /* altın iplik: Pofi'nin elinden taşlara */if(IC(t,[DON-.05,ORM1+.1])){const e=[track('PA',t).x-190,250],o=RP(t,DON-.05,DON+.15)*(1-RP(t,ORM1-.2,ORM1+.1));h+=TVB.map(([i,x,a,b],k)=>{const kr=t<ORM?0:easeIO(RP(t,ORM+k*.16,ORM+k*.16+Math.max(.9,ORM1-ORM-1.3))),fx=lerp(x,X+(k-3)*110-420,kr),fy=lerp(a,1610,kr);if(kr>.95)return '';const d=`M${WX(e[0])} ${930-e[1]} Q${WX((e[0]+fx)/2)} ${930-(Math.max(e[1],fy)+90+Q(t*4+k)*36)} ${WX(fx)} ${930-fy}`;return `<path d="${d}" fill="none" ${STR(22,'#FFC83A')} opacity="${.25*o}"/><path d="${d}" fill="none" ${STR(7,'#FFF3B0')} opacity="${.95*o}"/>`}).join('')}
 return h};
const TOZT=t=>IC(t,[TVN-.35,DON+.6])?N_(16,k=>{const u=((t-TVN+.35)*.7+SF.R(k+2))%1;return `<circle cx="${WX(-200+SF.R(k+5)*800)}" cy="${-600+u*1400}" r="${6+SF.R(k)*14}" fill="#9CC4C6" opacity="${.5*(1-u)}"/>`}):'';
const HCX=t=>t<HCL?null:t<t11b?KF([[HCL,2300],[HCL+1.4,1760],[t11b,1640]],t,LIN):t<t12k?KF([[t11b,1700],[t12r,1650]],t,LIN):t<t12v?KF([[t12k,1640],[sA(142),1600],[t12u,1590]],t,LIN):t<g3?KF([[t12v,1590],[t12w,1570],[t12x,1570],[g1,1560]],t,LIN):t<PAR?1555:t<g5?1555+2400*Math.pow(RP(t,PAR,PAR+.7),1.4):null;
const KLPD=t=>{let h=TOZT(t);const kt=t<AL1,kz=t>=KZL&&t<t11?RP(t,KZL,KZL+.25):0;
 if(t>=PTL-.02)h+=SDK(GEDK(t));
 h+=`<g transform="translate(${WX(1330)} 906)"><path d="M-150 0 L-120 -40 H120 L150 0Z" fill="url(#zTas)" ${STR(11,'#1E3C54')}/><path d="M-84 -40 L-70 -190 H70 L84 -40Z" fill="url(#zTas)" ${STR(11,'#1E3C54')}/><path d="M-112 -190 H112 L92 -226 H-92Z" fill="url(#zAlt)" ${STR(10,'#5A3A14')}/>${CZ?`<path transform="translate(0 -112) scale(.42)" d="${CZ.hucre(3,2,150,-75,-75)}" fill="#F0B83A" ${STR(15,'#1E3C54')}/>`:''}</g>`;
 if(kt)h+=`<circle cx="${WX(1330)}" cy="590" r="${300+20*Q(t*2)}" fill="url(#${kz>.4?'zMor':'zIsk'})" opacity=".85"/>`+G2(WX(1330),930-352+Q(t*1.8)*8,.62,KRVN.KALP(t,0,1,1));
 if(kz>0)h+=N_(10,k=>{const a=k/10*2*DI+t*.7;return `<path d="M${WX(1330)+CS(a)*170} ${578+Q(a)*150} L${WX(1330)+CS(a)*(230+60*Q(t*9+k))} ${578+Q(a)*(210+50*Q(t*9+k))}" ${STR(13,'#FF5A78')} opacity="${kz*(kt?1:.0)}"/>`});
 const X=HCX(t);if(X)h+=CZ.hiclik(WX(X),t,{yon:-1});
 if(IC(t,[t11,g5],[g7,t14])){const k=KV(t);if(k)h+=KCZ(t,WX(k.x),930-k.y-0)+(k.o.bacak?'':DIZL(k))+(t>=t11b&&t<PAR?KALKN(t,k,X):'')}
 return h};
/* diz çökmüş bacaklar */
const DIZL=k=>`<g transform="translate(${WX(k.x)} 930) scale(${k.s})">${[-1,1].map(q=>`<path d="M${q*30} -96 Q${q*40} -150 ${q*150} -144 Q${q*262} -136 ${q*268} -60 Q${q*272} 6 ${q*222} 8 H${q*66} Q${q*22} 6 ${q*30} -96Z" fill="url(#kvB)" ${STR(14,'#10142E')}/><path d="M${q*96} -118 Q${q*170} -130 ${q*222} -84" fill="none" ${STR(10,'#8595E4')} opacity=".8"/>${KRVN.CT(`M${q*150} -128 L${q*122} -84 L${q*166} -54 L${q*142} -10`,k.o.ct,8)}`).join('')}</g>`;
/* Hiçliğe karşı kalkan: açık ellerin önünde altın yapboz ışığı */
const KALKN=(t,k,X)=>{const x=WX(k.x+565),v=.7+.3*Q(t*7);return `<g opacity="${v}"><path d="M${x} -120 Q${x+130} 420 ${x} 960" fill="none" ${STR(46,'#FFC83A')} opacity=".35"/><path d="M${x} -120 Q${x+130} 420 ${x} 960" fill="none" ${STR(16,'#FFF3B0')}/>${N_(6,j=>`<path transform="translate(${x+24+Q(j*DI/5)*62} ${-60+j*190}) rotate(${j*30+t*20}) scale(.4)" d="${CZ.hucre(j,j+1,150,-75,-75)}" fill="#FFE27A" ${STR(14,'#B8761E')}/>`)}</g>`};
const GEDK=t=>`<path d="M-1190 ${Yw(-6)} L-1230 ${Yw(300)} L-1160 ${Yw(560)} L-1210 ${Yw(820)} L-1010 ${Yw(1130)} L-820 ${Yw(1080)} L-640 ${Yw(1190)} L-420 ${Yw(1010)} L-330 ${Yw(760)} L-390 ${Yw(480)} L-310 ${Yw(230)} L-350 ${Yw(-6)}Z" fill="#0F1C3A" ${STR(15,'#1E3C54')}/>${N_(16,k=>`<circle cx="${-1130+SF.R(k)*700}" cy="${Yw(150+SF.R(k+9)*880)}" r="${3+SF.R(k+4)*4}" fill="#FFF6D0" opacity=".7"/>`)}${[[-1240,0,1.1,20],[-1130,-60,.7,-15],[-300,-10,1,40],[-205,-70,.6,10]].map(([x,a,s,r],k)=>gW(x,a+46*s,s*Math.min(1,.2+RP(t,PTL,PTL+.4)),r,`<path d="${CZ.hucre(k,k+2,110,-55,-55)}" fill="url(#zTas)" ${STR(11,'#1E3C54')}/>`)).join('')}`;
/* ---------- ANILAR: altın çerçeveli yapboz pano ---------- */
const PANO=(ic)=>`<clipPath id="pnok"><path d="M-160 -230 H2080 V1120 H-160Z"/></clipPath><g clip-path="url(#pnok)">${ic}</g><path d="M-160 -230 H2080 V1120 H-160Z" fill="none" ${STR(52,'#7A3A0C')}/><path d="M-160 -230 H2080 V1120 H-160Z" fill="none" ${STR(30,'#FFC83A')}/><path d="M-160 -230 H2080 V1120 H-160Z" fill="none" ${STR(6,'#FFF3B0')}/>`;
const EVK=(x,y,s,c,ct)=>G2(x,y,s,`<path d="M-90 0 V-190 H90 V0Z" fill="${c}" ${STR(12)}/><path d="M-116 -186 L0 -300 L116 -186Z" fill="${ct}" ${STR(12)}/><path d="M-24 0 V-74 A24 24 0 0 1 24 -74 V0Z" fill="#5A3A5E" ${STR(8)}/><path d="M-66 -110 h34 v36 h-34Z M32 -110 h34 v36 h-34Z" fill="#FFE27A" ${STR(7)}/>`);
const ANID=t=>{let h='';
 if(IC(t,[tm1,tm1b])){const u=RP(t,tm1,tm1b),k=easeIO(RP(u,.08,.62)),c=HK(12,3);h=`<rect x="-500" y="-600" width="3000" height="2200" fill="url(#zGun)"/>${CZ.delikler([[12,3,1-RP(u,.62,.7)],[8,2,1],[15,4,1],[5,3,1]].filter(q=>q[2]>.02),t)}${SF.bulut(300,120,1.1,'#FFFFFF','#BFDDF6',4,1)}${N_(9,j=>EVK(-60+j*270,1090,.9,SN.DV?SN.DV[j%8]:['#FF9E7A','#FFD36B','#7CCFC0','#F493A8','#A9B8F7'][j%5],['#C8455A','#5C6BC8','#A8552F'][j%3]))}`;const e=[lerp(1060,c[0],k),lerp(560,c[1]+92,k)],ks=.98,bx=800,by=1240;const l=[(e[0]-bx)/ks,(e[1]-by)/ks];h+=`<g transform="translate(${bx} ${by}) scale(${ks})">${KRVN.krv(t,{em:'yumusak',bk:[.8,-.7],ct:.9,el:[[-372,-300],l],ds:[[-440,-500],[430,-760]],er:[8,180],avuc:[.4,.85]})}</g>`+(u<.66?G2(e[0],e[1]-90,1,CZ.parca(12,3),(1-k)*-40):`<circle cx="${c[0]}" cy="${c[1]}" r="${90+RP(u,.66,1)*300}" fill="none" ${STR(20*(1-RP(u,.66,1))+2,'#FFE27A')} opacity="${1-RP(u,.66,1)}"/>`)}
 else if(IC(t,[tm2,tm2b])){const u=RP(t,tm2,tm2b);h=`<rect x="-500" y="-600" width="3000" height="2200" fill="url(#zAks)"/>${N_(20,k=>`<circle cx="${-100+SF.R(k)*2100}" cy="${-200+SF.R(k+20)*600}" r="${3+SF.R(k+4)*5}" fill="#FFF6D0"/>`)}<path d="M-300 900 Q960 780 2300 900 V1500 H-300Z" fill="#6A4FC0" ${STR(12,'#2A1C66')}/>${N_(8,j=>EVK(-20+j*280,930+Math.abs(j-3.5)*10,1.05,['#C78BFF','#7FE4D8','#FFB0CC','#FFD36B'][j%4],['#5C3AA8','#2F8F8A','#C8455A'][j%3]))}${[0,2,4].map((j,i)=>CZ.halk(j,240+i*420,1040,1.1,t,{bak:[.9,-.2],m:'kork'})).join('')}${CZ.hiclik(lerp(2050,520,easeIO(u)),t,{yon:-1})}`}
 else if(IC(t,[tm3,tm3b])){h=`<rect x="-500" y="-600" width="3000" height="2200" fill="#5A3A8E"/>${N_(12,k=>`<path d="M${-200+k*200} -300 V860" ${STR(60,'#64429C')} opacity=".6"/>`)}<path d="M300 60 H760 V460 H300Z" fill="url(#zAks)" ${STR(18,'#3E2216')}/><path d="M530 60 V460 M300 260 H760" ${STR(12,'#8A5B3C')}/><path d="M-300 880 H2300 V1500 H-300Z" fill="url(#zAh)" ${STR(12,'#3E2216')}/>${SN.halK(860,1010,760,96)}<path d="M-30 880 V470 Q-30 420 20 420 H130 Q180 420 180 470 V880Z" fill="#A85A4A" ${STR(12,'#5A2A24')}/><path d="M10 870 V640 Q75 560 140 640 V870Z" fill="#3A1420" ${STR(9,'#5A2A24')}/><path d="M36 866 Q30 760 70 ${716+Q(t*9)*8} Q120 760 112 866Z" fill="#FFA23A" ${STR(7,'#D9541E')}/><circle cx="75" cy="800" r="230" fill="url(#zIsk)" opacity=".5"/>`;h+=`<g transform="translate(1560 1130) scale(.86)">${KRVN.krv(t,{em:'mutlu',bk:[-.8,.4],ct:.2,kp:1,bacak:0,atk:0,el:[[-330,-160],[330,-160]],ds:[[-450,-400],[450,-400]]})}</g>`}
 else if(IC(t,[tm4,tm4b])){const u=RP(t,tm4,tm4b);h=`<rect x="-500" y="-600" width="3000" height="2200" fill="#2A1C66"/>${CZ.bosIc?CZ.bosIc(t):''}<path d="M-300 900 Q960 840 2300 900 V1500 H-300Z" fill="#54409A" ${STR(12,'#22145A')}/><path d="M120 900 V560 L190 480 L250 560 V640 L310 590 V900Z M1500 900 V520 L1580 580 V420 L1660 500 V900Z M1740 900 V640 L1820 570 V900Z" fill="#3A2A86" ${STR(11,'#22145A')}/>`;const po=1-RP(t,tm4+.7,wA(133,2)+0);h+=`<g transform="translate(560 960)" opacity="${1-RP(t,tm4+.55,tm4+1.2)}"><g transform="translate(0 ${-RP(t,tm4+.5,tm4+1.2)*90}) scale(2.0)">${PTSL}</g></g>`+N_(16,k=>{const v=RP(t,tm4+.5+k*.03,tm4+1.5+k*.03);return v<=0||v>=1?'':`<circle cx="${560+(SF.R(k)-.5)*260}" cy="${860-SF.R(k+4)*200-v*260}" r="${10*(1-v)+3}" fill="#FFD0E4" opacity="${1-v}"/>`})+CZ.hiclik(lerp(330,420,u),t,{yon:1})}
 return PANO(h)};
const PTSL=`<path d="M-26 -118 Q-40 -154 -58 -160 M26 -118 Q40 -156 60 -158" fill="none" ${STR(9,'#C2487A')}/><circle cx="-60" cy="-162" r="11" fill="#FF9EC4" ${STR(6,'#C2487A')}/><circle cx="62" cy="-160" r="11" fill="#FF9EC4" ${STR(6,'#C2487A')}/><path d="M0 -136 C44 -134 60 -102 58 -72 C56 -38 34 -20 0 -20 C-34 -20 -58 -38 -58 -74 C-58 -104 -42 -134 0 -136Z" fill="#FF9EC4" ${STR(8,'#C2487A')}/><ellipse cy="-84" rx="24" ry="26" fill="#FFF" ${STR(6,'#C2487A')}/><circle cy="-80" r="11" fill="#1B1B1F"/><path d="M-16 -44 Q0 -56 16 -44" fill="none" ${STR(7,'#C2487A')}/>`;
/* ---------- SON DELİK: Öteki Pofi ---------- */
const DELD=t=>CZ.bosIc(t),GKYD=t=>'';
const DLKO=t=>{const b=880,x=540-b/2,y=Yw(400)-b/2,d=CZ.hucre(PRK[0],PRK[1],b,x,y),D0=`M-3000 -2600 H4200 V4200 H-3000Z ${d}`;const v=t>=t13f?1.5:1;return `<path d="${D0}" fill="#FF8FB8" fill-rule="evenodd"/><path d="${D0}" fill="url(#zAks2)" fill-rule="evenodd"/>${[[-330,1010,1.5],[1480,1500,1.7],[-260,1700,1.4],[1400,900,1.2]].map(([a,c,s],i)=>SF.bulut(a+Q(t*.4+i)*8,c,s,'#FFE3EE','#E9A9D0',i*5,.95)).join('')}<path d="${d}" fill="none" ${STR(40,'#2A1450')}/><path d="${d}" fill="none" ${STR(17,'#E9C8FF')}/>`};
/* ---------- çekimler ---------- */
const HWx={PA:172,PH:205,T:150,O:166,D:84,N:88,C:92,B:138,E:300},GSC=1768,WIN=[],WK_={};
const GEN2=(i,t)=>{let l=HWx[i],r=HWx[i];if(i==='PA'){if(IC(t,[t5,t6]))t<t5r?l=262:r=262;if(IC(t,[HRT[2],t5]))r=250;if(IC(t,[AL1,g5]))r=240}if(i==='T'){if(IC(t,[PRC1,CEP+.6]))r=236;if(IC(t,[TLT,t5],[sA(110)-.5,t9r]))r=226}if(i==='PH'&&IC(t,[HRT[0],HRT[1]]))l=262;return [l,r]};
/* ---- 2. YARI ---- */
const mkShot=(k,t)=>{const b=blkAt(t+1e-3),tq=t+.4;if(k==='W'||k.W){const bw=k.W||b.W,ik=L.some(l=>l.s<t+1.2&&l.e>t+.05&&l.caps.some(c=>c[2].includes('|')));return {t,fix:{push:.02,...bw,gs:bw.gs-(ik?48:0)},show:null,k:'W'+b.t+bw.z}};
 const pos=ALLC.filter(i=>!YOK(i,tq)),ext=i=>{const p=trs2(i,tq),g=GEN2(i,tq),q=SCL(i,tq);return [p.x-g[0]*q,p.x+g[1]*q,p.y]};
 if(typeof k==='object'){const f={push:.02,...k};delete f.show;if(k.who){f.x=trs2(k.who,tq).x+(k.dx||0);delete f.who;delete f.dx}const hf=960/f.z,l=f.x-hf,r=f.x+hf;return {t,fix:f,show:k.show||pos.filter(i=>{const e=ext(i);return e[0]+14>=l&&e[1]-14<=r}),k:'o'+f.x+k.z+k.gs}}
 const tk=k.split(' '),ids=tk.filter(i=>CAST[i]),wn=tk.filter(i=>WK_[i]).map(i=>WK_[i]),solo=ids.length===1&&!wn.length;let l=1e9,r=-1e9,y=0,top=0;for(const i of ids){const e=ext(i);l=Math.min(l,e[0]);r=Math.max(r,e[1]);y+=e[2]/ids.length}for(const w of wn){l=Math.min(l,w.x-w.w/2-16);r=Math.max(r,w.x+w.w/2+16);top=Math.max(top,w.y+w.h/2+36)}
 if(!ids.length)y=0;
 const cz=()=>Math.min(solo?1.75:wn.length?1.3:1.5,1920/(r-l+90),top?(GSC-852)/top:9);let z=cz(),x=(l+r)/2;
 for(let it=0;it<9;it++){z=cz();x=(l+r)/2;const hf=960/z,sl=Math.max(0,hf-(r-l)/2-30);let sol=0,sag=0,ek=null;
  for(const i of pos){const e=ext(i),w=e[1]-e[0];if(Math.abs(e[2]-y)>250||e[0]>=l-1&&e[1]<=r+1)continue;const c=(Math.min(e[1],x+hf)-Math.max(e[0],x-hf))/w;if(c<.12)continue;const sola=e[0]<l,g=sola?e[1]-(x-hf):(x+hf)-e[0];if(sola)sol=Math.max(sol,g);else sag=Math.max(sag,g);if(e[1]>l+8&&e[0]<r-8||c>.5){if(!ek||c>ek[1])ek=[i,c]}}
  if(!sol&&!sag)break;if(!sag&&sol<=sl){x+=sol;break}if(!sol&&sag<=sl){x-=sag;break}
  if(ek){const e=ext(ek[0]);l=Math.min(l,e[0]);r=Math.max(r,e[1]);continue}
  x+=sag<sol?Math.min(sl,sol):-Math.min(sl,sag);break}
 z=cz();{const m=(l+r)/2,q=solo?160:210;x=clamp(x,m-q,m+q)}const hf=960/z,show=pos.filter(i=>{const e=ext(i);return e[0]+12>=x-hf&&e[1]-12<=x+hf});
 const iki=L.some(l=>l.s<t+1.2&&l.e>t+.05&&l.caps.some(c=>c[2].includes('|')));return {t,fix:{x,z,gs:(wn.length?GSC:GSC+y*z)-(iki?48:0),push:.025},show,k:k+Math.round(x)}};
const KYZ={x:1590,z:1.02,gs:2440,show:[]}/* Korvan'ın yüzü, evlerin üstünde */,KDZ={x:-400,z:1.12,gs:2160,show:[]}/* diz çökmüş */,KSG={x:1010,z:.98,gs:2300,show:[]},KFN={x:1890,z:1.0,gs:2420,show:[]};
const SHX={1:'T PA',2:'T PA',3:'T',4:'PA B',5:'PH T PA',6:'W',7:'W',8:'T PA',9:'T PA B',10:'W',11:{x:655,z:1.0,gs:1750},12:{x:1314,z:1.1,gs:1768},13:{x:1314,z:1.1,gs:1768},14:{x:1474,z:1.14,gs:1768},15:{x:1030,z:.95,gs:1755},16:'W',17:'W',18:KYZ,19:'T PA',20:'PH',
 21:'W',22:{x:1430,z:.94,gs:1750},23:'W',24:'T PA',25:'PH',26:'T PA',27:'PH B',28:'T',29:{x:1010,z:1.2,gs:1768},30:'W',31:{x:1010,z:1.2,gs:1768},32:'W',33:'PA',34:'PH B',35:'W',36:'T PA',37:{x:900,z:.96,gs:1755},
 38:'W',39:'PA T',40:'T',41:'W',42:'T N D',43:'PA T',44:{x:930,z:.98,gs:1755},45:'PA T',46:'PA T',47:'W',48:{x:350,z:.98,gs:1768},49:{x:330,z:.94,gs:1755},50:'T',51:'W',52:'W',
 53:'W',54:{x:230,z:1.36,gs:1560},55:{x:230,z:1.36,gs:1560},56:{x:230,z:1.6,gs:1590},57:{x:850,z:.95,gs:1470},58:{x:850,z:1.2,gs:1480},59:'W',60:'W',61:'PA T',62:'PA T N D',
 63:'W',64:'W',65:{x:430,z:1.3,gs:1768},66:{x:300,z:1.35,gs:1768},67:{x:430,z:1.3,gs:1768},68:'W',69:{x:300,z:1.35,gs:1768},
 70:'W',71:'PA',72:{x:240,z:1.0,gs:1755},73:'PA',74:{x:-100,z:1.12,gs:1768},75:'W',76:{x:-330,z:1.42,gs:1768},77:{x:-330,z:1.42,gs:1768},78:'T',79:'W',80:'T',81:{x:1250,z:1.02,gs:1768},82:{x:1250,z:1.02,gs:1768},
 83:'W',84:'W',85:'T PA',86:'T PA',87:'W',88:'W',89:'W',90:'W',91:'W',92:'T',93:'W',94:'W',95:'T PA',96:'W',97:'T',98:'PA',99:'T',100:'PA',101:'W',102:'W',
 103:'W',104:{x:455,z:1.0,gs:1755},105:'W',106:{x:455,z:.9,gs:1750},107:'T',108:'PA',109:'T',110:'T',111:'T',112:'W',113:'W',114:'PA',115:'W',116:{x:-240,z:1.08,gs:1768},117:'W',
 118:'W',119:'W',120:'T PA',121:KDZ,122:'T PA',123:'W',124:'T PA',125:KDZ,126:'PA',127:KDZ,128:'T PA',129:KDZ,130:KDZ,131:'T',132:'PA',133:KDZ,134:'T PA',135:'W',
 136:'W',137:{x:300,z:1.35,gs:1768},138:'W',139:'W',140:KSG,141:'T PA',142:'T PA',143:'W',144:'T PA',145:KSG,146:'T PA',147:'W',148:'PA',149:'T PA',150:'W',151:'W',152:'W',153:'W',154:'PH',
 155:'T PA',156:'T PA',157:'W',158:'W',159:KFN,160:'W',161:KFN,162:'T PA',163:'T PA',164:'W',165:'T PA',166:'T PA',167:'W'};
const SHOTS=[];{let last=null;const X=[];L.forEach((l,j)=>{const n=j+1;X.push([n===1?wA(1,2)-.12:kS(n),SHX[n]||'W'])});X.push([0,'W'],[wA(1,2)-.12,'W']);
 X.push([t4s,'W'],[t4t,'PH T PA'],[TIK0-.12,'W'],[CTL-.12,'W'],[PRC0-.1,'W'],[tBAS,'W'],[t2,'W'],[wA(15,3)-.1,'W'],[BKN-.05,'W'],
 [t3b,'W'],[DSP-.3,'W'],[t3c,'W'],[t4,'W'],[t4m,'W'],[t4n,{x:1010,z:1.2,gs:1768}],[HRT[1]-.1,'W'],[TLA-.15,'W'],[MSA-.1,'W'],[t5,'W'],...tp.map(a=>[a,'W']),[t5g,'W'],[eA(40)+.12,'W'],[t6c,'W'],[t5r,'W'],[sA(51)-.6,'W'],[t6,'W'],[ITM-.1,'W'],[wA(59,5)-.1,'W'],[CK[0]-.1,'W'],[t6b,'W'],
 [t7,'W'],[t7a,'W'],[t7c,'W'],[t7d,'W'],[t7e,'W'],[t7f,'W'],[t7g,'W'],[t7b,'W'],[wA(72,8)-.12,'W'],[CTA-.5,'W'],[KC7-.05,'W'],
 [t8,'W'],[KPA-.15,'W'],[t8a,'W'],[t8b,'W'],[KUC-.1,'W'],[DOS-.1,'W'],[t8c,'W'],[t9,'W'],[DON-.12,'W'],[KZL-.1,'W'],[AL0-.05,'W'],[AL1+.45,'PA'],[t9r,'W'],[t9s,'W'],[t9k,'W'],[t11,'W'],
 ...[tm1,tm1b,tm2,tm2b,tm3,tm3b,tm4,tm4b].map(a=>[a,'W']),[HCL-.05,'W'],[t11b,'W'],[t12r,'W'],[t12s,'W'],[t12k,'W'],[t12u,'W'],[t12v,'W'],[BOL-.1,'T PA'],[t12w,'W'],[t12x,'W'],[ELE-.2,'T PA'],[g1,'W'],[g2,'W'],[g3,'T PA'],[g4,'T PA'],[PAR,'W'],[g5,'W'],[g6,'W'],[g7,'W'],[t14,'W'],[t14b,'W'],[t13,'W'],
 [YLD0-.05,'W'],[SY3[0]-.12,'W'],[t13b,'W'],[PRB-.1,'T PA'],[t13d,'W'],[t13e,'T PA'],[t13f,'W']);
 X.sort((a,b)=>a[0]-b[0]);X.forEach(([t0,k])=>{const t=KR(t0);if(t>=D)return;const s=mkShot(k,t);if(last&&t-last.t<.3&&!BLK.some(b=>Math.abs(b.t-t)<1e-6))return;if(last&&blkAt(t+1e-3)===blkAt(last.t+1e-3)&&(s.k===last.k||Math.abs(s.fix.x-last.fix.x)<40&&Math.abs(s.fix.z/last.fix.z-1)<.07&&Math.abs(s.fix.gs-last.fix.gs)<60&&(s.show||ALLC).join()===(last.show||ALLC).join())){last.fix.gs=Math.min(last.fix.gs,s.fix.gs);return}if(last&&t===last.t)SHOTS.pop();SHOTS.push(s);last=s});SHOTS.forEach((s,i)=>{s.shot='two';s.on=['PA'];if(i)s.tr='cut'})}
function SHN(t){let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-6)s=q;else break;return s}
/* ---------- eller ---------- */
const PTN=(who,hand,t0,t1,p,i=.22,o=.25)=>({who,hand,t0,t1,p,in:i,out:o});
const TSY=[1330,352],TSK=t=>/* taş/kalp: kaideden Pofi'nin eline */{const p=track('PA',t),k=easeIO(RP(t,AL1+.1,AL1+.65));return [lerp(TSY[0],p.x+178,k),lerp(TSY[1]+Q(t*1.8)*8*(1-k),158,k),lerp(.62,.4,k)]};
const HRW=t=>{/* harita: Hoppo'nun sol elinden Pofi'nin sağ eline */const a=[track('PH',t).x-176,250],m=[775,262],b=[track('PA',t).x+176,140];const k=easeIO(RP(t,HRT[1],HRT[1]+.45)),q=easeIO(RP(t,HRT[1]+.75,HRT[2]+.1));return q>0?[lerp(m[0],b[0],q),lerp(m[1],b[1],q)]:[lerp(a[0],m[0],k),lerp(a[1],m[1],k)]};
const HRS=t=>back(RP(t,HRT[0],HRT[0]+.3)),HRG=i=>t=>`<g transform="translate(${i?-96:96} 0)">${CZ.harita(i?2:1)}</g>`;
const ELEL=t=>{const a=track('PA',t),b=track('T',t);return [(a.x-172+b.x+150)/2,176+Q(t*7)*3*(t<PAR?1:0)]};
const TLU=t=>/* Bıdık'ın attığı telsiz */{const a=ELW('B',0,TLT-.01),b=ELW('T',1,TLT+1.0);return ZPB(t,TLT,.95,a[0],a[1]+40,b[0],b[1]+40,560)};
const TLG=k=>t=>`<g transform="scale(${Math.max(.02,k(t))})">${CZ.telsiz(L.some(l=>(TELS.includes(L.indexOf(l)+1))&&t>l.s-.15&&t<l.e+.15)?1:0,t)}</g>`,TELS=[35,47,63,64,65,66,67,68,69,110,115,116,137,143,147,150,153];
const POINTS=[PTN('PA',1,HRT[1]+.05,HRT[1]+.72,t=>{const p=HRW(Math.max(t,HRT[1]+.45));return [p[0]-26,p[1]]},.35,.01),
 PTN('T',1,sA(38)-.5,sA(42)+.35,t=>[track('N',t).x-66,124],.4,.25),
 PTN('PA',1,ASL-.16,TUTK+.1,[797,-46],.12,.12),PTN('PA',1,TUTK+.06,CKS-.02,EL6,.14,.12),PTN('T',0,TUTK-.2,CKS+.1,EL6,.2,.16),PTN('T',1,wA(59,6)-.1,CKS+.02,t=>[track('T',t).x+150,track('T',t).y+118],.2,.2),
 PTN('PA',1,AL1-.3,AL1+.12,t=>[TSY[0]-66,TSY[1]-20],.22,.01),
 PTN('PA',0,ELE-.3,g5-.0005,ELEL,.26,.01),PTN('T',1,ELE-.3,g5-.0005,ELEL,.26,.01),PTN('PA',0,g7,g7+1.6,ELEL,.01,.4),PTN('T',1,g7,g7+1.6,ELEL,.01,.4)];
const KLPS=t=>TSK(t)[2],KLPB=t=>t<BOL?0:t<PAR?back(RP(t,BOL,BOL+.3))*.9+.1*Q(t*9)*.3:.9*(1-easeIO(RP(t,PAR,PAR+.35)));
const USTA={size:30,obj:()=>[0,0,0],holds:[],points:POINTS,noBlink:[[TUT_-.6,TUT_+.8],[ASL,CKS],[t13d-.1,t13d+2]],tut:[
 {id:'T',h:1,a:PRC1,b:CEP+.02,kes:1,w:t=>{const p=PRCY(PRC1+.01),k=easeIO(RP(t,CEP-.42,CEP));return [track('T',t).x+lerp(CEBX,70,k),lerp(CEBY,92,k)]},g:t=>`<g transform="scale(${Math.max(.03,1-RP(t,CEP-.3,CEP))})">${CZ.parca(...PRK)}</g>`,s:.62,gx:0,gy:62},
 {id:'PH',h:0,a:HRT[0],b:t4m,w:HRW,g:t=>`<g transform="scale(${Math.max(.02,HRS(t))})">${HRG(0)(t)}</g>`,s:.52,gx:52,gy:86},
 {id:'PH',h:0,a:t4n,b:HRT[1]+.7,w:HRW,g:HRG(0),s:.52,gx:52,gy:86},
 {id:'PA',h:1,a:HRT[1]+.7,b:t5,w:HRW,g:HRG(0),s:.52,gx:-52,gy:86},
 {id:'B',h:0,a:TLA,b:TLT,w:t=>[track('B',t).x-226+(t>TLT-.28?-44*RP(t,TLT-.28,TLT-.02):0),lerp(180,330,easeIO(RP(t,TLT-.45,TLT-.1)))],g:TLG(t=>back(RP(t,TLA,TLA+.3))),s:.62,gx:0,gy:46},
 {id:'B',h:1,a:TLA+.15,b:t5,l:[222,-176],g:TLG(t=>back(RP(t,TLA+.15,TLA+.45))),s:.62,gx:0,gy:46},
 {id:'T',h:1,a:TLT+.95,b:t5,l:[594,470],g:TLG(()=>1),s:.62,gx:0,gy:46},
 ...[[t6c,t5r],[t7a,t7c],[t7d,t7e],[t7g,t7b],[t9r,t9s],[t12r,t12s],[t12w,t12x],[g1,g2],[t14,t14b]].map(([a,b])=>({id:'B',h:1,a,b,kes:1,hz:1,l:[222,-176],g:TLG(()=>1),s:.62,gx:0,gy:46})),
 ...[[t7,t7a],[t7c,t7d],[t7f,t7g],[t9s,t9k],[t12s,t12k],[t12u,t12v],[g2,g3]].map(([a,b])=>({id:'PH',h:1,a,b,l:[684,300],g:TLG(()=>1),s:.62,gx:0,gy:46})),
 {id:'PH',h:0,a:BLH+.5,b:t9k,w:t=>[track('PH',t).x-190,lerp(150,250,easeIO(RP(t,BLH+.5,BLH+1.2)))],g:HRG(1),s:.52,gx:-52,gy:86},
 {id:'PA',h:0,a:t5,b:t5r,w:t=>[track('PA',t).x-172,150],g:()=>`<g transform="scale(-1 1)">${CZ.fener()}</g>`,s:.62,gx:20,gy:0},
 {id:'PA',h:1,a:t5,b:t5r,w:t=>[track('PA',t).x+158,132],g:t=>`<g transform="rotate(${t<sA(45)-.2?0:180*easeIO(RP(t,sA(45)-.2,sA(45)+.4))})">${HRG(0)(t)}</g>`,s:.36,gx:-20,gy:30},
 {id:'PA',h:1,a:t5r,b:t6,w:t=>[track('PA',t).x+172,150],g:()=>CZ.fener(),s:.62,gx:-20,gy:0},
 {id:'T',h:1,a:sA(110)-.45,b:t9r,l:[594,470],g:TLG(t=>t<t9?1:back(RP(t,sA(110)-.45,sA(110)-.15))*(1-easeIO(RP(t,eA(111)+.15,eA(111)+.5)))),s:.62,gx:0,gy:46},
 {id:'PA',h:1,a:AL1+.1,b:t9r,w:t=>{const p=TSK(t);return [p[0],p[1]-20]},g:t=>`<g transform="scale(${KLPS(t)/.4})">${KRVN.KALP(t,0,1,1)}</g>`,s:.4,gx:0,gy:70},
 ...[[t9k,t11],[t11,tm1],[tm1b,tm2],[tm2b,tm3],[tm3b,tm4],[tm4b,t11b],[t11b,t12r],[t12k,t12u],[t12v,t12w],[t12x,g1],[g3,g5]].map(([a,b])=>({id:'PA',h:1,a,b,w:t=>[track('PA',t).x+178,140+(t>g3?20:0)],g:t=>KRVN.KALP(t,KLPB(t),1,t>PAR-.2?1.5:1),s:.4,gx:0,gy:70})),
 {id:'T',h:1,a:PRB,b:tSON,w:t=>[track('T',t).x+CEBX,lerp(100,CEBY,easeIO(RP(t,PRB,PRB+.4)))],g:t=>`<g transform="scale(${Math.max(.03,back(RP(t,PRB,PRB+.35)))})">${CZ.parca(...PRK)}</g>`,s:.62,gx:0,gy:62}]};
/* ---------- küçük efektler ---------- */
const TOZK=(t,ids)=>ids.map(id=>{if(!vis_(id,t)||KOSW(id,t)<.3)return '';const p=track(id,t),y=-1;return N_(3,k=>{const u=(t*3.1+k/3+RND0(id.charCodeAt(0)))%1;return `<circle cx="${p.x+y*(90+u*110)}" cy="${Yw(8+u*46+k*6)}" r="${(10+24*u)*(1-u*.4)}" fill="#F4E9D8" ${STR(4,'#B8906A')} opacity="${(1-u)*.85}"/>`})}).join('');
const RENKZ=t=>({PH:[['#3EC7B6','#38A9C4'],['#2DA594','#2B86A3'],['stroke-width="13"','stroke-width="21"']],E:[['#3EC7B6','#5B3FA0'],['#2DA594','#3E2878'],['#FF8FA3','#8A5BD0']]});
const KARG=(t,n=34,y0=1500)=>/* yavaş kar taneleri */N_(n,k=>{const u=((t*(.05+.03*R_(k))+R_(k+2))%1),x=-1300+R_(k+5)*4300+Q(t*.6+k)*60;return `<circle cx="${x}" cy="${Yw(y0-u*(y0-20))}" r="${6+R_(k+1)*8}" fill="#FFFFFF" ${STR(3,'#A9C4E8')} opacity="${Math.min(1,u*8,(1-u)*8)*.95}"/>`});
const GUM=(t,a,x,y,R=900)=>/* altın dalga */IC(t,[a,a+.9])?(u=>`<circle cx="${x}" cy="${Yw(y)}" r="${R*1.6*u}" fill="none" ${STR(90*(1-u)+6,'#FFE27A')} opacity="${1-u}"/><circle cx="${x}" cy="${Yw(y)}" r="${R*1.15*u}" fill="none" ${STR(50*(1-u)+4,'#FFFFFF')} opacity="${(1-u)*.9}"/>`)(easeIO(RP(t,a,a+.9))):'';
const ISL=(t,x,y,r,o=1)=>`<circle cx="${x}" cy="${Yw(y)}" r="${r}" fill="url(#zIsk)" opacity="${o}"/>`+N_(12,k=>{const a=k/12*2*DI+t*.6,q=r*(.5+.08*Q(t*8+k*2));return `<path d="M${x+CS(a)*r*.3} ${Yw(y)+Q(a)*r*.3} L${x+CS(a)*q} ${Yw(y)+Q(a)*q}" ${STR(13,k%2?'#FFF3B0':'#FFC83A')} opacity="${o*.85}"/>`});
/* sayaç göstergesi: gökyüzünün görünmediği sahnelerde sağ üstte */
const HUDV=t=>{const a=setAt(t)[1].replace(/\(.*/,'');if(!['dukkan','tunel','kopru','ayna','kapi','sinav1','sinav2','sinav3','kalp'].includes(a)||t<t4)return 0;if(IC(t,[t11,t12u])||t>=PAR+.1)return 0;return 1};
const HUD=t=>{const v=HUDV(t);if(!v)return '';const s=SNY(t),kir=t>=AL1&&t>TIK0,f=1-(s%1),p=1+(kir?.07:.03)*Math.exp(-f*7);return `<g transform="translate(1318 905) scale(${p})"><path d="M-158 -48 H158 Q172 -48 172 -34 V34 Q172 48 158 48 H-158 Q-172 48 -172 34 V-34 Q-172 -48 -158 -48Z" fill="#1A1440" opacity=".9" ${STR(8,kir?'#FF5A6E':'#FFC83A')}/>${CZ.rakam(CZ.SFMT(Math.floor(s)),62,kir?{fill:'#FFB0B8',dis:'#5A1020',w:.16}:{w:.16})}</g>`};
/* ---------- SAHNE ---------- */
const SCENE={
 back:t=>'',
 room:t=>{let h='';const ad=setAt(t)[0];
  if(IC(t,[t3b,t3c]))h+='';
  if(t>=t9&&t<t9r&&t>=DON-.05&&t<ORM1+.2){const p=track('PA',t);h+=ISL(t,p.x-190,230,200,RP(t,DON-.05,DON+.2)*(1-RP(t,ORM1-.1,ORM1+.2)))}
  if(IC(t,[ELE,g5],[g7,g7+1.6])){const e=ELEL(t),o=t<PAR?RP(t,ELE,ELE+.3)*(t<g3?.75:1):t<g5?1:1-RP(t,g7+.8,g7+1.6);h+=ISL(t,e[0],e[1]+10,t<PAR?230:330,o)+(t>=PAR-.02&&t<g5?GUM(t,PAR,e[0],e[1],1500):'')}
  if(IC(t,[AL1-.05,AL1+.7]))h+=halka(t,AL1,TSY[0],TSY[1]+20,'#FF5A78',460,.7);
  return h},
 props:(t,o)=>{let h='';
  if(t<t2||IC(t,[t2,t3b]))h+=t>=PRC0&&t<PRC1?(p=>gW(p[0],p[1],p[2],p[3],CZ.parca(...PRK)))(PRCY(t)):t>=PRC0-.6&&t<PRC0?'':'';
  if(IC(t,[t2,t3b])){const q=YTK[2];h+=(t>=q[4]?(()=>{const b=track('B',t);return `<g transform="translate(${b.x-blkAt(t).pos.B[0]} ${-b.y})">${YCZ([q[0],q[1],q[2],1,...q.slice(4)],t)}</g>`})():'')}
  if(IC(t,[t4,t5])){h+=DUKZ(t);if(IC(t,[TLT,TLT+.95])){const p=TLU(t);h+=gW(p[0],p[1],.62,RP(t,TLT,TLT+.95)*720,CZ.telsiz(1,t))}}
  if(IC(t,[wA(59,6)-.4,t6b]))h+=IPT(t);
  if(IC(t,[BLH,BLH+.5])){/* kedi altından çekilen yarım harita */const u=easeIO(RP(t,BLH,BLH+.5)),e=[track('PH',t).x-190,150];h+=gW(lerp(-430,e[0],u),lerp(132,e[1]+44,u),lerp(.42,.52,u),lerp(-8,0,u),HRG(1)(t))}
  if(IC(t,[t9,t9r]))h+='';
  return `<g transform="${LTf(t)}">${h}${TOZK(t,['PA','T','PH','D','N','B'])}</g>`+TUTCIZ(t)},
 fx:t=>{let w='';const ad=setAt(t)[1];
  if(ad==='meydan'||ad==='cati')w+=KARG(t);
  if(t<t2)w+=kiv(t,CTL,1560,1150,20,['#EAF9FF','#FFFFFF','#7FD0F5'],700,.8)+puf(t,PRC1+.02,PRCY(PRC1+.01)[0]+40,250,70,'#FFFFFF','#BFE8FF');
  else if(t<t3b)w+=YTK.map(q=>q[3]?puf(t,q[4]+q[5],q[2],SAPY-10,70,'#FFF','#FFE27A'):puf(t,q[4]+q[5],q[2]+(q[2]<700?-90:90),8,60,'#FFFFFF','#DCEBFF')).join('')+(t>KRY0?[0,.55,1.1].map(d=>duman(t,KRY0+d+.5,1590,330,8,120,'#F4F8FF',1.1,60)).join(''):'');
  else if(t<t3c)w+=puf(t,TUT_,HP3(TUT_)[0]+130,HP3(TUT_)[1]+60,110,'#FFFFFF','#FFE27A')+halka(t,TUT_,HP3(TUT_)[0],HP3(TUT_)[1]+10,'#FFFFFF',320,.5);
  else if(t<t5)w+=puf(t,HRT[0]+.02,HRW(HRT[0]+.02)[0]-20,300,70,'#FFFFFF','#FFE27A')+puf(t,KPG+.08,DLK_[0]+170,60,90,'#F2E4D0','#D9B98A')+puf(t,KPG+.08,DLK_[0]-170,60,90,'#F2E4D0','#D9B98A')+puf(t,TLT+.96,track('T',t).x+190,190,56);
  else if(t<t6b&&t>=t6)w+=puf(t,ITM+.64,1000,6,80,'#D9E6F0','#9FB6CC')+puf(t,KIR+.02,90,40,160,'#FFFFFF','#D9A86A')+kiv(t,KIR,90,40,18,['#D9A86A','#B27443','#FFE9B8'],560,.8)+puf(t,TUTK+.12,EL6(TUTK+.1)[0],EL6(TUTK+.1)[1],60)+puf(t,CKS+.02,1130,6,90,'#D9E6F0','#9FB6CC')+(IC(t,[wA(55,1),t6b])&&t<ITM?GOZY(t,'T',wA(55,1),ITM):'');
  else if(IC(t,[t7b,t8]))w+=GOZY(t,'O',t7b+.4,CTA-.1)+kiv(t,AYK+.02,560,700,26,['#CFF2FF','#FFFFFF','#FFC4EA'],820,.9);
  else if(IC(t,[t8a,t8b]))w+=puf(t,ADM+.05,S1LX+60,-14,80,'#CFF2FF','#7FD0F5');
  else if(IC(t,[t8b,t8c]))w+=kiv(t,DOS,540,420,34,['#FFE27A','#FFFFFF','#6FE3D6'],900,1);
  else if(IC(t,[t8c,t9]))w+=['T','PA','N','D'].map((id,i)=>puf(t,KS3+i*.13+.55,540,210,70,'#FFFFFF','#FFE27A')).join('');
  else if(IC(t,[t9,t9r]))w+=kiv(t,DON,150,760,30,['#FFE27A','#FFFFFF','#FFC83A'],760,.9)+kiv(t,ORM1-.1,570,1480,30,['#FFE27A','#FFFFFF','#FFC83A'],700,.9)+kiv(t,AL1+.02,TSY[0],TSY[1]+20,20,['#FF8AA0','#FFFFFF','#FFC83A'],620,.7);
  else if(IC(t,[t9s,t9k]))w+=puf(t,BLH+.06,-470,150,60,'#FFFFFF','#E9D9B8');
  else if(IC(t,[t11,tm1]))w+=puf(t,PTL+.04,-770,320,300,'#DCE9EA','#9CC4C6')+duman(t,PTL+.02,-770,260,14,190,'#BFD6D8',1.5,200)+puf(t,DIZ+.16,-760,6,130,'#DCE9EA','#9CC4C6')+puf(t,DIZ+.16,-200,6,130,'#DCE9EA','#9CC4C6');
  else if(IC(t,[t11b,t12r],[t12k,t12u],[t12v,t12w],[t12x,g1]))w+=GOZY(t,'T',sA(141),sA(142)+2.5)+kiv(t,BOL+.02,track('PA',t).x+178,170,22,['#FF8AA0','#FFFFFF','#FFC83A'],560,.8);
  if(IC(t,[ELE-.05,ELE+.6])){const e=ELEL(t);w+=kiv(t,ELE,e[0],e[1],16,['#FFE27A','#FFFFFF'],420,.6)}
  if(IC(t,[g7,t14])){const e=ELEL(t);w+=kiv(t,wA(152,2),KX4,560,30,['#FFE27A','#FFFFFF','#FF8AA0'],820,1)}
  if(t>=t13&&t<t13b)w+=YLDY(t)+kiv(t,YLD1,300,1350,20,['#FFE27A','#FFFFFF'],420,.8);
  if(IC(t,[t13d,t13e])||t>=t13f)w+=DLKO(t);
  if(IC(t,[PRB-.1,t13d]))w+=puf(t,PRB+.02,track('T',t).x+170,140,56,'#FFFFFF','#BFE8FF');
  if(ad==='dukkan')w+=ZZZ(t,t<t5?t4:t,t+9,-520,CK_+130);if(ad.startsWith('meydan')&&t>TIK0)w+='';
  return `<g transform="${LTf(t)}">${w}</g>`},
 overlay:(T,t)=>{let h=HUD(t);
  if(IC(t,[tBAS,t2])){const u=t-tBAS,k=YAY(RP(u,.05,.4)),k2=YAY(RP(u,.45,.75)),sr=u<.55?Q(u*70)*7*(1-u/.55):0;h+=`<g transform="translate(${540+sr} 1330) scale(${(k||.01)*(1+u*.02)})" text-anchor="middle"><text y="-10" font-family="LG" font-size="236" fill="#FFFFFF" stroke="#1A1440" stroke-width="58" paint-order="stroke" stroke-linejoin="round">DÜNYANIN</text><text y="-10" font-family="LG" font-size="236" fill="#FFFFFF">DÜNYANIN</text><text y="216" font-family="LG" font-size="236" fill="#FFC83A" stroke="#1A1440" stroke-width="58" paint-order="stroke" stroke-linejoin="round">SON SAATİ</text><text y="216" font-family="LG" font-size="236" fill="#FFC83A">SON SAATİ</text></g><g transform="translate(540 1690) scale(${k2||.01})"><rect x="-300" y="-62" width="600" height="112" rx="30" fill="#C22A44" ${STR(11,'#1A1440')}/><g transform="translate(0 -4)">${CZ.rakam('00:59:59',92,{fill:'#FFF3C0',w:.14})}</g></g>`}
  if(t>=tSON){const u=t-tSON;h+=`<rect x="-430" y="830" width="1940" height="1100" fill="#0C0722"/>`+N_(40,k=>`<circle cx="${-400+R_(k)*1880}" cy="${850+R_(k+30)*1050}" r="${2+R_(k+7)*4}" fill="#E9C8FF" opacity="${.35+.35*Q(u*2+k)}"/>`);
   const k=YAY(RP(u,.15,.55)),nb=1+.03*Q(u*4);h+=`<g transform="translate(540 1190) scale(${Math.max(.01,k)*nb})"><circle r="430" fill="url(#zMor)" opacity=".7"/><path d="${CZ.hucre(PRK[0],PRK[1],400,-200,-200)}" fill="#1B0E3E" ${STR(26,'#C9A0FF')}/>${[-1,1].map(q=>{const ac=u>.8?Math.min(1,(u-.8)/.18):0,kp=(u>2.35&&u<2.47)?.08:1;return `<g transform="translate(${q*72} -6) scale(1 ${Math.max(.03,ac*kp)})"><ellipse rx="50" ry="56" fill="#FFF0FA" ${STR(11,'#2A0E4A')}/><circle cx="${Q(u*1.1)*13}" cy="6" r="25" fill="#A02AD8"/><circle cx="${Q(u*1.1)*13}" cy="6" r="12" fill="#12041E"/></g>`}).join('')}</g>`;
   const a=YAY(RP(u,1.35,1.7)),b=YAY(RP(u,2.05,2.4)),c=YAY(RP(u,2.9,3.25));if(a>0)h+=`<g transform="translate(540 1590) scale(${a})" text-anchor="middle"><text font-family="LG" font-size="118" fill="#FFFFFF" stroke="#3A1450" stroke-width="32" paint-order="stroke" stroke-linejoin="round">ŞİMDİ SIRA KİMDE?</text></g>`;if(b>0)h+=`<g transform="translate(540 1716) scale(${b})" text-anchor="middle"><rect x="-262" y="-58" width="524" height="92" rx="28" fill="#FFD23F"/><text y="7" font-family="PP" font-size="50" fill="#2A1450">DEVAM EDECEK</text></g>`;if(c>0)h+=`<g transform="translate(540 1842) scale(${c})" text-anchor="middle"><text font-family="PP" font-size="44" fill="#FFFFFF">Abone ol, ikinci bölümü kaçırma!</text></g>`}
  return h},
 noCap:t=>t>=tSON,shakes:[[CTL,14],[t2,8],[KRY0+.55,10],[KRY0+1.1,12],[KRY1,14],[KIR,14],[KUC,14],[TVN,12],[AL1+.05,10],[PTL,20],[DIZ+.16,12],[PAR,14],[HCL,8]],qaAllow:(t,id,k)=>true};

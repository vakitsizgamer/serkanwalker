/* DÜNYANIN SON SAATİ — oyunculuk. sA(n)/eA(n) satır başı/sonu, wA(n,i) kelime, aR(n,k) n'den önceki boşluğun k oranı */
const YATAY=1,sA=n=>L[n-1].s,eA=n=>L[n-1].e,wA=(n,i)=>L[n-1].w[Math.min(i,L[n-1].w.length-1)][0],KR=t=>Math.ceil(t*60-1e-6)/60,aR=(n,k)=>KR(n===1?0:lerp(eA(n-1),sA(n),k)),kS=n=>KR(Math.max(sA(n)-.12,(eA(n-1)+sA(n))/2));
const Q=Math.sin,CS=Math.cos,DI=Math.PI;function RND0(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const RP=(t,a,b)=>clamp((t-a)/(b-a)),IC=(t,...W)=>W.some(a=>t>=a[0]&&t<a[1]);

/* ---------- bölümler ---------- */
const t2=aR(10,.42),t3b=aR(21,.06),t3c=kS(23),t4=aR(24,.42),t4m=wA(29,5)-.1,t4n=kS(31),t5=aR(38,.74),tp=[aR(44,.03),aR(44,.34),aR(44,.65)],t5g=aR(44,.97),
 t6c=kS(47),t5r=aR(48,.3),t6=aR(53,.12),t6b=kS(61),t7=aR(63,.3),t7a=kS(64),t7c=kS(65),t7d=kS(66),t7e=wA(66,2)-.08,t7f=kS(67),t7g=kS(68),t7b=aR(70,.3),
 t8=aR(83,.24),t8a=kS(85),t8b=aR(91,.42),t8c=aR(96,.5),t9=aR(103,.62),t9r=kS(115),t9s=kS(116),t9k=kS(117),t11=aR(118,.26),
 tm1=wA(123,0)-.08,tm1b=wA(123,4)-.08,tm2=wA(127,1)-.08,tm2b=wA(127,6)-.08,tm3=wA(130,2)-.1,tm3b=eA(130)+.05,tm4=wA(133,2)-.1,tm4b=aR(134,.5),
 t11b=aR(136,.3),t12r=kS(137),t12s=kS(138),t12k=kS(139),t12u=kS(143),t12v=aR(144,.1),t12w=kS(147),t12x=aR(148,.1),
 g1=kS(150),g2=wA(150,2)-.06,g3=wA(150,3)-.06,g4=kS(151),g5=aR(152,.2),g6=aR(152,.52),g7=aR(152,.8),t14=aR(153,.2),t14b=aR(154,.2),t13=aR(155,.3),t13b=aR(164,.86),t13c=kS(165),t13d=wA(165,3)-.1,t13e=kS(166),t13f=aR(167,.1),tSON=KR(eA(167)+.5);
const t4s=wA(4,3)-.08,t4t=kS(5);/* sayaç yakın planı */
const SETT=[[-9,'meydan'],[t4s,'goky'],[t4t,'meydan'],[t4,'dukkan'],[t4m,'harita'],[t4n,'dukkan'],[t5,'tunel(0)'],[t6c,'cati'],[t5r,'tunel(1)'],[t6,'kopru'],[t7,'dukkan'],[t7a,'cati'],[t7c,'dukkan'],[t7d,'cati'],[t7e,'meydan'],[t7f,'dukkan'],[t7g,'cati'],[t7b,'ayna'],[t8,'kapi'],[t8a,'sinav1'],[t8b,'sinav2'],[t8c,'sinav3'],[t9,'kalp'],[t9r,'cati'],[t9s,'dukkan'],[t9k,'kalp'],
 [tm1,'ani'],[tm1b,'kalp'],[tm2,'ani'],[tm2b,'kalp'],[tm3,'ani'],[tm3b,'kalp'],[tm4,'ani'],[tm4b,'kalp'],[t12r,'cati'],[t12s,'dukkan'],[t12k,'kalp'],[t12u,'dukkan'],[t12v,'kalp'],[t12w,'cati'],[t12x,'kalp'],[g1,'cati'],[g2,'dukkan'],[g3,'kalp'],[g5,'meydan'],[g6,'goky'],[g7,'kalp'],[t14,'cati'],[t14b,'meydan'],[t13,'meydan(1)'],[t13d,'delik'],[t13e,'meydan(1)'],[t13f,'delik']];
const setAt=t=>{let s=SETT[0];for(const q of SETT)if(t>=q[0]-1e-6)s=q;return s};
/* ---------- olaylar ---------- */
const TIK0=aR(6,.1),SNK=i=>aR(6,.3)+i*.14,CTL=aR(7,.06),PRC0=aR(8,.12),PRC1=aR(8,.86),CEP=sA(9)+2.3,BKN=aR(16,.05),KRY0=aR(16,.34),KRY1=aR(18,.3),TAM0=aR(18,.42),ELU0=sA(21)-.2,DSP=aR(22,.06),TUT_=aR(22,.6),KPT=eA(23)-.45;
const HRT=[sA(29)-.35,sA(32)+.6,sA(32)+1.5],TLA=wA(35,5)-.5,TLT=wA(35,5)+.35,MSA=aR(38,.06),HLC=aR(38,.22),KPG=aR(38,.36),AT1=aR(38,.5),AT2=aR(38,.6);
const ITM=aR(57,.08),KIR=aR(57,.36),ASL=aR(57,.7),TUTK=wA(57,6)-.12,CK=[aR(60,.1),aR(60,.36),aR(60,.6)],CKS=aR(60,.6)+.62;
const CTA=eA(76)+.4,AYK=sA(79)-.1,KC7=aR(83,.02),KPA=aR(84,.1),ADM=wA(87,6)+.12,YRS=t8b,KUC=sA(94)-.95,DOS=eA(95)+.12,GNS=eA(102)+.12,KS3=GNS+.75;
const TVN=sA(103)-.55,DON=aR(105,.1),ORM=sA(106)-.25,ORM1=eA(106)+.3,KZL=sA(113)-.45,AL0=aR(114,.05),AL1=aR(114,.72),BLH=wA(116,1)-.35,PTL=t11+.35,DIZ=t11+1.7;
const HCL=sA(134)-.9,BOL=aR(144,.45),ELE=wA(149,5)-.15,PAR=wA(151,0)-.02,KPY=g7+.1,YLD0=aR(163,.12),YLD1=aR(163,.92),SY3=[aR(164,.05),aR(164,.27),aR(164,.49)],HVF=aR(164,.68),PRB=sA(164)+.2,GZA=t13d+.35;
const KMK=[[PTL,.0]];
/* ---------- yerleşim ---------- */
const p0=(PH,PA,T,D,N,C,B,O)=>Object.fromEntries(Object.entries({PH,PA,T,D,N,C,B,O}).map(([k,v])=>[k,[].concat(v,0).slice(0,2)]));
const YOKK=-4000,Yo=o=>({...p0(YOKK,YOKK,YOKK,YOKK,YOKK,YOKK,YOKK,YOKK),...Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[].concat(v,0).slice(0,2)]))});
/* yan yana diziliş: kimse kimsenin üstüne binmez. ord soldan sağa, kim=çapa kişi, ov=elindeki eşyayla genişlik [sol,sağ] */
const ENI={PA:172,PH:205,T:150,O:166,D:84,N:88,C:92,B:138},SIRA=(ord,kim,x,ov={},g=9)=>{const a=ord.split(' '),W=i=>ov[i]||[ENI[i],ENI[i]],X={},k=a.indexOf(kim);X[kim]=x;for(let i=k+1;i<a.length;i++)X[a[i]]=X[a[i-1]]+W(a[i-1])[1]+W(a[i])[0]+g;for(let i=k-1;i>=0;i--)X[a[i]]=X[a[i+1]]-W(a[i+1])[0]-W(a[i])[1]-g;return X},
 YR=(X,Y={})=>Object.fromEntries('PH PA T D N C B O'.split(' ').map(k=>[k,[X[k]===undefined?YOKK:X[k],Y[k]||0]]));

const DKP_=2895/* dükkânın sokak kapısı */,DLK_=[760,-78]/* halının altındaki kapak */,UCS=-580,UCG=830/* uçurum kenarları */;
const M1={...SIRA('N D PH T PA B','T',540),C:-560},M2={...SIRA('N D PH','PH',120),T:655,PA:1155,...{B:1474},C:-560},DK={N:-300,D:-119,T:124,PA:455,PH:1110,B:1465,C:-550},DW={x:430,z:.72,gs:1745},TN=SIRA('PA T N D','T',560),TNW={x:540,z:.8,gs:1745},CTW={x:420,z:.8,gs:1745},KL1={D:-330,N:-150,T:150,PA:760},KLW={x:540,z:.66,gs:1745},KL2={T:260,PA:640,N:930,D:1110},KLW2={x:330,z:.66,gs:1745},KL3={...SIRA('D N T PA','PA',420)},KLW3={x:520,z:.64,gs:1745};
const S1={...SIRA('D N T PA','PA',-360)},S2=SIRA('D N T PA','T',560),FN={...SIRA('N D PH B T PA','PA',1010),C:1500};
const CY=130/* hediye */,CK_=118/* koltuk */,MS_=124/* pasta masası */;
const BLK=[{t:-1,pos:YR(M1,{C:CY}),W:{x:440,z:.7,gs:1745}},{t:t4s,pos:Yo({}),W:{x:540,z:1.45,gs:2700}},{t:t4t,pos:YR(M1,{C:CY}),W:{x:440,z:.7,gs:1745}},
 {t:t2,pos:YR(M2,{C:CY}),W:{x:520,z:.62,gs:1745}},
 {t:t3b,pos:YR({T:1250,PA:1990,N:2260,D:2440,B:2700,PH:3080}),W:{x:1560,z:.78,gs:1745}},
 {t:t3c,pos:YR({PA:2180,T:2560,PH:3170}),W:{x:2700,z:.78,gs:1745}},
 {t:t4,pos:YR(DK,{C:CK_}),W:DW},{t:t4m,pos:Yo({}),W:{x:540,z:.74,gs:1745}},{t:t4n,pos:YR(DK,{C:CK_}),W:DW},
 {t:t5,pos:YR(TN),W:TNW},...tp.map(t=>({t,pos:YR(TN),W:TNW})),{t:t5g,pos:YR(TN),W:TNW},
 {t:t6c,pos:Yo({B:300}),W:CTW},{t:t5r,pos:YR({PA:-170,T:170,N:930,D:1110}),W:{x:480,z:.74,gs:1745}},
 {t:t6,pos:YR({PA:60,T:400,N:1330,D:1510}),W:{x:400,z:.68,gs:1500}},{t:t6b,pos:YR(SIRA('PA T N D','PA',1040)),W:{x:1250,z:.8,gs:1700}},
 {t:t7,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:t7a,pos:Yo({B:300}),W:CTW},{t:t7c,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:t7d,pos:Yo({B:300}),W:CTW},{t:t7e,pos:Yo({}),W:{x:700,z:.56,gs:1745}},{t:t7f,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:t7g,pos:Yo({B:300}),W:CTW},
 {t:t7b,pos:YR({T:240,PA:900,N:-20,D:1180,O:2600}),W:{x:520,z:.66,gs:1745}},
 {t:t8,pos:YR(SIRA('D N T PA','T',560)),W:{x:540,z:.6,gs:1745}},{t:t8a,pos:YR(S1),W:{x:300,z:.6,gs:1640}},{t:t8b,pos:YR(S2),W:{x:540,z:.62,gs:1600}},
 {t:t8c,pos:YR({D:-158,N:23,T:270,PA:815}),W:{x:470,z:.7,gs:1745}},{t:t9,pos:YR(KL1),W:KLW},{t:t9r,pos:Yo({B:300}),W:CTW},{t:t9s,pos:YR({PH:-120,C:-550},{C:CK_}),W:DW},{t:t9k,pos:YR({...KL1,PA:1130}),W:KLW},
 {t:t11,pos:YR(KL2),W:KLW2},...[[tm1,tm1b],[tm2,tm2b],[tm3,tm3b],[tm4,tm4b]].flatMap(([a,b])=>[{t:a,pos:Yo({}),W:{x:540,z:.72,gs:1745}},{t:b,pos:YR(KL2),W:KLW2}]),
 {t:t11b,pos:YR(KL3),W:KLW3},{t:t12r,pos:Yo({B:300}),W:CTW},{t:t12s,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:t12k,pos:YR(KL3),W:KLW3},{t:t12u,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:t12v,pos:YR(KL3),W:KLW3},{t:t12w,pos:Yo({B:300}),W:CTW},{t:t12x,pos:YR(KL3),W:KLW3},
 {t:g1,pos:Yo({B:300}),W:CTW},{t:g2,pos:YR({PH:330,C:-550},{C:CK_}),W:DW},{t:g3,pos:YR(KL3),W:KLW3},{t:g5,pos:Yo({}),W:{x:700,z:.6,gs:1745}},{t:g6,pos:Yo({}),W:{x:540,z:1.05,gs:2180}},{t:g7,pos:YR(KL3),W:KLW3},
 {t:t14,pos:Yo({B:300}),W:CTW},{t:t14b,pos:YR({PH:560,C:-560},{C:CY}),W:{x:540,z:.72,gs:1745}},{t:t13,pos:YR(FN,{C:MS_}),W:{x:740,z:.585,gs:1745}},{t:t13b,pos:YR(FN,{C:MS_}),W:{x:460,z:.7,gs:1745}},{t:t13d,pos:Yo({E:540}),W:{x:540,z:1,gs:1745}},{t:t13e,pos:YR(FN,{C:MS_}),W:{x:460,z:.7,gs:1745}},{t:t13f,pos:Yo({E:540}),W:{x:540,z:1.5,gs:2110}}];
for(const b of BLK)if(!b.pos.E)b.pos.E=[YOKK,0];
const blkAt=t=>{let b=BLK[0];for(const q of BLK)if(t>=q.t-1e-9)b=q;return b};
const ALLC=['PA','T','O','E','PH','D','N','C','B'],ALLM=['PA','PH','T','B'];
const ZPB=(t,a,d,x0,y0,x1,y1,h)=>{const u=RP(t,a,a+d);return [lerp(x0,x1,u),lerp(y0,y1,u)+4*h*u*(1-u)]};
/* ---------- yollar ---------- */
const ORD=['T','PA','N','D'],GRC=t=>/* sınav 1: köprüde yürüyüş */1590*RP(t,ADM,t8b+.05);
const ASX=t=>[640+Q((t-ASL)*2.4)*14*Math.exp(-(t-ASL)*.25),-330];
const PAUC=t=>KF([[CK[0],[640,-330]],[CK[0]+.38,[646,-215],easeIO],[CK[0]+.72,[640,-262],u=>u*u],[CK[1],[640,-262]],[CK[1]+.38,[650,-90],easeIO],[CK[2],[650,-104]],[CK[2]+.2,[690,60],easeIO],[CKS-.14,[960,190],LIN],[CKS+.12,[1040,0],u=>u*u]],t);
const TKAY=t=>KF([[CK[0],0],[CK[0]+.38,36,easeIO],[CK[0]+.72,14,u=>u*u],[CK[1],14],[CK[1]+.38,70,easeIO],[CK[2],66],[CK[2]+.4,331,easeIO]],t);
function OVR(id,t,w,P_){
 if(id==='C')w={...w,y:w.y};
 if(id==='B'&&IC(t,[eA(35)+.05,t5])){return {...w,x:w.x+1300*Math.pow(RP(t,eA(35)+.05,eA(35)+1.9),1.5)}}
 if((id==='PA'||id==='T')&&IC(t,[MSA,t5])){const a=id==='T'?AT1:AT2,K0=[DLK_[0]-(id==='T'?0:0),-60];if(t>a-.5){const x1=id==='T'?470:430;const x0=w.x,yr=lerp(x0,x1,easeIO(RP(t,a-.5,a-.02)));if(t<a)return {...w,x:yr};const p=ZPB(t,a,.52,x1,0,K0[0],K0[1],190);if(t<a+.52)return {...w,x:p[0],y:p[1]};return {...w,x:K0[0],y:-60-1500*(t-a-.52)-900*(t-a-.52)**2}}}
 if(id==='PA'&&IC(t,[AT1-.6,AT2-.5]))return {...w,x:lerp(w.x,300,easeIO(RP(t,AT1-.6,AT1-.1))*(1-RP(t,AT2-.75,AT2-.5)))};
 for(let i=0;i<3;i++)if(IC(t,[tp[i],i<2?tp[i+1]:t5g])&&TN[id]!==undefined){const u=RP(t,tp[i],i<2?tp[i+1]:t5g);return {...w,x:w.x+lerp(760,-860,u)}}
 if(IC(t,[t6,t6b])){
  if(id==='PA'||id==='T'){const a=RP(t,t6,t6+1.35);if(a<1)return {...w,x:lerp(w.x-1000,w.x,1-(1-a)*(1-a)),y:Math.abs(Q(t*9))*4}}
  if(id==='T'){if(t<ITM)return {...w,y:SRK(t,w.x)};if(t<KIR-.1){const p=ZPB(t,ITM,.62,400,SRK(ITM,400),1050,0,170);return {...w,x:p[0],y:p[1]}}return {...w,x:1050+TKAY(t)}}
  if(id==='N'||id==='D')return {...w,x:w.x-(id==='N'?42:46)*easeIO(RP(t,wA(59,6)-.4,wA(59,6)+.2))+TKAY(t)};
  if(id==='PA'){if(t<KIR)return {...w,y:SRK(t,w.x)};if(t<ASL){const p=KF([[KIR,[60,SRK(KIR,60)]],[KIR+.28,[210,120],u=>1-(1-u)*(1-u)],[ASL,[640,-330],u=>u*u]],t);return {...w,x:p[0],y:p[1]}}const p=t<CK[0]?ASX(t):PAUC(t);return {...w,x:p[0],y:p[1]}}}
 if(IC(t,[KC7,t8])&&['T','PA','N','D'].includes(id)){const a=KC7+['D','PA','T','N'].indexOf(id)*.16;return {...w,x:w.x+2100*Math.pow(RP(t,a,a+1.5),1.25)}}
 if(IC(t,[t8a,t8b])&&S1[id]!==undefined){const g=ORD.indexOf(id)>1?.35:0;return {...w,x:w.x+1590*RP(t,ADM+g,t8b+.05+g)}}
 if(IC(t,[KS3-.02,t9])&&ORD.includes(id)){const a=KS3+['T','PA','N','D'].indexOf(id)*.13,u=RP(t,a,a+.62);return {...w,x:lerp(w.x,540,easeIO(u)),y:70*u}}
 if(id==='PA'&&IC(t,[AL0,t9k])){return {...w,x:lerp(w.x,1130,easeIO(RP(t,AL0,AL1-.1)))}}
 if(id==='T'&&IC(t,[wA(149,4)-.4,g7+9])&&KL3.T===w.x)return {...w,x:w.x+10*easeIO(RP(t,wA(149,4)-.4,ELE))};
 if(id==='E')return {...w,y:0};
 return w}
/* köprünün sarkması: iki kişinin ağırlığı ve titreme */
function SRK(t,x){const u=(x-UCS)/(UCG-UCS);if(u<=0||u>=1)return 0;const yk=clamp((t-t6)/1.2);return -4*u*(1-u)*(46+34*yk)-(IC(t,[sA(53)-.3,KIR])?Q(t*17+x*.01)*3*Math.exp(-((t-sA(53))%1.6)*2.2):0)}
const KOSW=(id,t)=>{if(id==='C'||id==='E'||id==='O')return 0;if(IC(t,[t3b,t3b+1.5]))return 1;if(id==='T'&&IC(t,[t3c,t4])||id==='PA'&&IC(t,[t3c,t4]))return t<t3c+1.5?1:0;if(IC(t,[tp[0],t5g])&&TN[id]!==undefined)return .8;if((id==='PA'||id==='T')&&IC(t,[t6,t6+1.3]))return 1;if(id==='B'&&IC(t,[eA(35)+.05,t5]))return .7;if(IC(t,[KC7,t8]))return 1;if(id==='PA'&&IC(t,[AL0,AL1-.15]))return 1;if(IC(t,[t9,t9+1.1]))return 1;if(IC(t,[ADM,t8b]))return .22;return 0};
const RTA=(id,t)=>{const f=id.charCodeAt(0)+(id.charCodeAt(1)||0);let r=0;
 if(id==='T'&&IC(t,[ITM,ITM+.62]))r+=Q(RP(t,ITM,ITM+.62)*DI)*16;if(id==='PA'&&IC(t,[KIR,t6b]))r+=KF([[KIR,0],[KIR+.28,-12],[ASL,10],[ASL+.3,4],[CK[2],4],[CK[2]+.25,-10],[CKS+.1,0]],t)+(t>ASL&&t<CK[2]?Q((t-ASL)*2.4)*3:0);
 if(IC(t,[CK[0],CKS])&&(id==='T'||id==='N'||id==='D'))r+=9*(RP(t,CK[0],CK[0]+.25)*(1-RP(t,CKS-.4,CKS)));
 if((id==='T'||id==='PA')&&IC(t,[AT1,t5])){const a=id==='T'?AT1:AT2;r+=Q(RP(t,a,a+.52)*DI)*8}
 const k=KOSW(id,t);if(k>0)r+=5*Q(t*12+f)*k;return r};
const KSYK=(id,t)=>Math.abs(Q(t*12+(id.charCodeAt(0)+(id.charCodeAt(1)||0))))*15*KOSW(id,t);
const EZK=()=>0;
const SCL=(id,t)=>{if(IC(t,[KS3-.02,t9])&&ORD.includes(id)){const a=KS3+['T','PA','N','D'].indexOf(id)*.13;return lerp(1,.36,RP(t,a,a+.62))}return 1};
const GOL=(id,t)=>{if(id==='C'||id==='E')return null;if(IC(t,[t6,KIR])&&(id==='PA'||id==='T'))return track(id,t).x<UCG-40?'y':0;if(id==='PA'&&IC(t,[KIR,CKS-.1]))return null;if((id==='PA'||id==='T')&&IC(t,[AT1,t5])&&t>(id==='T'?AT1:AT2)+.3)return null;return 0};
/* ---------- görünürlük ---------- */
const YOK=(id,t)=>{if(t>=tSON)return true;if(id==='B'&&IC(t,[eA(35)+2,t5]))return true;if((id==='PA'||id==='T')&&IC(t,[AT1,t5])&&t>(id==='T'?AT1:AT2)+.98)return true;
 if(IC(t,[KS3,t9])&&ORD.includes(id)&&t>KS3+ORD.indexOf(id)*.13+.6)return true;if(IC(t,[t3c,t4])&&(id==='T'||id==='PA')&&t>KPT-.1)return true;return trs0(id,t)<-3000};
const trs0=(id,t)=>blkAt(t+1e-6).pos[id][0];
const vis_=(id,t)=>{if(YOK(id,t))return false;const s=SHN(t);return !s||!s.show||s.show.includes(id)},hd=id=>t=>!vis_(id,t);
const C_=(rig,scale,amp,id)=>({rig,x:0,get scale(){return scale*SCL(id,TNOW)},...(amp?{amp}:{}),hidden:hd(id)});

const CAST={PA:C_('pofi',.88,'P','PA'),PH:C_('pofi',.92,'H','PH'),E:C_('pofi',.92,'E','E'),T:C_('pitir',.92,'T','T'),O:C_('pitir',.92,'O','O'),B:C_('bidik',.98,'B','B'),D:C_('dog',1,null,'D'),N:C_('dino',.95,null,'N'),C:C_('cat',.95,null,'C')};
/* ---------- bakış hedefleri ---------- */
const OBJ={SAG:[3400,300],SOL:[-2600,300],YUKA:[540,1700],get SAY(){return [SHN(TNOW).fix.x,1300]},get KRV(){return KRVY(TNOW)},get TLS(){const p=track('T',TNOW);return [p.x+150,p.y+170]},get TLB(){return [track('B',TNOW).x+230,190]},
 get PRC(){const p=PRCY(TNOW);return [p[0],p[1]]},SPK_:[1474,620],YT0:[415,150],YT1:[905,190],HAL:[760,-90],HRT_:[760,200],DLK:[760,-120],RSM:[540,520],IZI:[540,-70],GZT:[-740,640],get UCP(){return ASX(TNOW)},KPRO:[200,-20],
 AYW:[-330,360],AYC:[1420,360],AYH:[560,460],MSK:[540,900],MSK2:[540,840],BSL:[600,40],BSA:[500,-500],KPD:[540,320],TVNN:[150,800],TASL:[1330,330],HIC:[1900,520],KLB:[540,250],PST:[1500,190],YKR:[540,2000],DLG:[620,1200],get YTU(){return [700,1200]},CKM:[620,220],HRB:[-420,150]};
/* ---------- oyunculuk ---------- */
const EM={"nervous laugh":"nervous","gasps":"shock","surprised":"surprise","panting":"fear","embarrassed":"nervous","thinking":"suspicion","awkward":"nervous","relieved":"relief","annoyed":"anger","sighs":"disappointed","teasing":"mischief","softly":"relief","straining":"effort","playfully":"mischief","frustrated":"disappointed","slowly":"focus","firmly":"focus","emotional":"relief","breathless":"nervous","quietly":"sad","tearful":"sad","frightened":"fear","brave":"focus","desperate":"fear","warmly":"relief","counting down, panicked":"fear","tired, happy":"relief","happily":"happy","whispering, horrified":"fear","cold, sinister whisper":"happy","deep, slow":"sad","urgent":"nervous","shouting":"fear",'soft, tired':'sad',terrified:'fear',calm:'relief',panicked:'fear',firm:'focus',confused:'confusion',suspicious:'suspicion',amused:'happy',offended:'anger','cold, angry':'anger',sad:'sad',trembling:'nervous',determined:'focus',alarmed:'nervous',scared:'fear',whispering:'nervous','whispering, terrified':'fear','whispering, scared':'fear','scared, whispering':'fear','terrified, whispering':'fear',amazed:'awe',proud:'proud',shocked:'shock',casual:'relief',cheerful:'happy',outraged:'anger',curious:'curiosity',nervous:'nervous',delighted:'excited',apologetic:'nervous','quiet, lonely':'sad',soft:'sad',hesitant:'nervous',uneasy:'nervous',startled:'surprise',quiet:'sad',worried:'nervous','scared, hiding it':'nervous',sharp:'anger',ashamed:'sad',serious:'focus',hopeful:'curiosity',flat:'deadpan',weary:'disappointed',scolding:'anger',grumbling:'disappointed',confident:'proud',disappointed:'disappointed',thoughtful:'suspicion',overjoyed:'excited',warm:'happy',laughing:'happy','exploding, relieved':'excited','slow, shocked':'shock',cold:'anger',angry:'anger',slow:'sad','quiet, emotional':'sad',dizzy:'confusion',stunned:'shock',nostalgic:'sad',guilty:'sad','slow, realizing':'surprise',lonely:'sad',crying:'sad',tender:'relief',realizing:'surprise',hurt:'sad',regretful:'sad',approving:'happy',excited:'excited',shaken:'fear',furious:'anger',pleading:'nervous',broken:'sad',gentle:'relief',horrified:'shock',screaming:'fear',strained:'effort',grim:'focus','battle cry':'anger','trembling, brave':'focus',deadpan:'deadpan','dry humor':'mischief','crying, warm':'relief',joyful:'excited','shouting, tearful':'effort',dazed:'confusion','quiet, sad':'sad','choked up':'sad','firm, emotional':'focus',triumphant:'excited'};
const HM={"nervous laugh":["shrug"],"gasps":["up"],"surprised":["shrug"],"panting":["up"],"embarrassed":["shrug"],"thinking":["count"],"awkward":["cup"],"relieved":["relax"],"annoyed":["hips"],"sighs":["rest"],"teasing":["cup"],"softly":["rest"],"straining":["rest"],"playfully":["shrug"],"frustrated":["shrug"],"slowly":["count"],"firmly":["rest"],"emotional":["cup"],"breathless":["up"],"quietly":["rest"],"tearful":["cup"],"frightened":["cup"],"brave":["hips"],"desperate":["up"],"warmly":["relax"],"counting down, panicked":["up"],"tired, happy":["rest"],"happily":["up"],"whispering, horrified":["cup"],"cheerful":["up"],"cold, sinister whisper":["rest"],"shouting":["up"],'soft, tired':['rest'],terrified:['up'],calm:['rest'],panicked:['up'],firm:['rest'],confused:['shrug'],suspicious:['hips'],amused:['shrug'],offended:['hips'],'cold, angry':['rest'],sad:['rest'],trembling:['cup'],determined:['hips'],urgent:['up'],alarmed:['cup'],scared:['cup'],whispering:['cup'],'whispering, scared':['cup'],'scared, whispering':['cup'],'terrified, whispering':['cup'],amazed:['up'],proud:['hips'],shocked:['up'],casual:['count'],outraged:['up'],curious:['count'],nervous:['cup'],delighted:['up'],'quiet, lonely':['rest'],soft:['rest'],hesitant:['cup'],uneasy:['cup'],startled:['up'],quiet:['dismiss'],worried:['cup'],'scared, hiding it':['shrug'],sharp:['dismiss'],ashamed:['cup'],serious:['count'],hopeful:['cup'],flat:['shrug'],weary:['shrug'],scolding:['hips'],grumbling:['dismiss'],confident:['hips'],disappointed:['shrug'],thoughtful:['count'],overjoyed:['up'],warm:['relax'],laughing:['cup'],'exploding, relieved':['up'],'slow, shocked':['rest'],cold:['rest'],angry:['rest'],'quiet, emotional':['cup'],dizzy:['head'],stunned:['rest'],guilty:['cup'],'slow, realizing':['count'],crying:['cup'],tender:['relax'],realizing:['count'],hurt:['rest'],regretful:['cup'],approving:['relax'],excited:['up'],shaken:['cup'],furious:['rest'],pleading:['cup'],broken:['rest'],gentle:['relax'],horrified:['head'],screaming:['up'],grim:['rest'],'battle cry':['rest'],'trembling, brave':['rest'],deadpan:['hips'],'dry humor':['shrug'],'crying, warm':['cup'],joyful:['up'],dazed:['head'],'quiet, sad':['count'],'choked up':['cup'],triumphant:['up']};
const NEG=/panick|scared|nervous|worried|shock|whisper|sad|shouting|cold|scream|terrified|urgent|ominous|glitch|alarmed|strained|pleading|serious|desperat|crying|hurt|horrif|shaken|trembling|ashamed|uneasy|hesitant|regret|lonely|guilty|broken|angry|furious|grim|tired|sharp|startled|quiet|slow/,POSV=/excited|laughing|happy|amazed|proud|warm|amused|relieved|hopeful|delighted|cheer|gentle|tender|joy|humor|casual|admiring|triumph|approving|confident|respectful/;
/* Bıdık'ın el pozları (kendi koordinatı) */
const BHP={up:'up',cup:[[-58,-150,-150],[58,-150,150]],rest:'rest',hips:'hips',shrug:[[-196,-196,-150],[196,-196,150]],count:[[-110,-100,-150],[186,-236,150]],dismiss:[[-110,-100,-150],[214,-180,150]],relax:[[-190,-140,-150],[190,-140,150]],head:[[-128,-322,-150],[128,-322,150]],run:[[-150,-150,-150],[150,-150,150]],tek:[[-226,-176,-150],[110,-100,150]]};
const BH=H=>typeof H==='string'?BHP[H]||'rest':H&&H.m==='point'?'pointR':H&&H.m==='pointL'?'pointL':H;
const TL={PA:[],PH:[],T:[],O:[],E:[],D:[],N:[],C:[],B:[]},GCK={PA:0,D:.03,T:.06,B:.05,O:.08,E:.08,PH:.09,N:.14,C:.17},EX=(id,...k)=>{const ar=Array.isArray(id)&&id.length>2;for(const q of [].concat(id))TL[q].push(...k.map(e=>({...e,...(q==='B'&&e.H?{H:BH(e.H)}:{}),t:e.t+(ar&&e.x===undefined&&e.y===undefined?GCK[q]:0)})))};
const SIL=(id,a,b)=>{for(const q of [].concat(id))TL[q]=TL[q].filter(e=>e.x!==undefined||e.y!==undefined||e.t<a||e.t>=b)};
const at=(t,x,y)=>({t,x,y,dur:.0005,move:'slide'});
for(const b of BLK)for(const id in b.pos)TL[id].push(at(b.t-.0008,b.pos[id][0],b.pos[id][1]),{t:b.t-.0002,emo:id==='C'?'sleep':'neutral',H:'rest',look:'SPK',face:null,bend:0});
const GIRS=(t,ids,d=1.3,dx=1000)=>{const b=blkAt(t+.01);for(const id of ids){TL[id]=TL[id].filter(e=>!(Math.abs(e.t-(t-.0008))<1e-6&&e.x!==undefined));TL[id].push(at(t-.0008,b.pos[id][0]-dx,b.pos[id][1]),{t:t+.01,x:b.pos[id][0],dur:d,move:'walk'})}};
const HEP=['PA','PH','T','D','N','B'],DRT=['PA','T','D','N'],CIF=['PA','T'];
/* genel kural: konuşan duygusunu oynar, dinleyen tepki verir */
L.forEach((l,j)=>{const n=j+1,g=TAGS[j],s=l.s,e=l.e,w={P:'PA',H:'PH',T:'T',B:'B',E:'E'}[l.who];let H=(HM[g]||['rest'])[n%(HM[g]||['rest']).length];if(w==='B')H=BH(H);
 if(w){TL[w].push({t:s-.12,emo:EM[g]||'neutral',look:'SPK'},{t:s-.2,H},{t:Math.max(s+.5,e-.1),H:'rest'});const pre={excited:'hop',panicked:'flinch',shocked:'recoil',terrified:'shiver',laughing:'hop',delighted:'jump',overjoyed:'jump',horrified:'recoil',startled:'flinch',joyful:'jump',triumphant:'jump','slow, shocked':'recoil'}[g];if(pre)TL[w].push({t:s-.3,act:pre})}
 if(l.who!=='E'){for(const id of ALLM)if(id!==w){let r=NEG.test(g)?{T:n%2?'surprise':'nervous',PH:n%3?'nervous':'suspicion',PA:'nervous',B:n%2?'suspicion':'nervous'}[id]:POSV.test(g)?{PA:n%3?'curiosity':'happy',T:'happy',PH:'happy',B:'relief'}[id]:{PA:'curiosity',T:'curiosity',PH:'neutral',B:'neutral'}[id];TL[id].push({t:s+.22+.3*RND0(n+id.charCodeAt(id.length-1)),emo:r,look:'SPK'});if((n+id.charCodeAt(id.length-1))%5===0&&!NEG.test(g)&&e-s>1.2)TL[id].push({t:s+.55*(e-s),act:'nod'})}
  TL.D.push({t:s+.3,emo:NEG.test(g)?(n%2?'nervous':'surprise'):POSV.test(g)?'happy':'curiosity',look:'SPK'});TL.N.push({t:s+.4,emo:NEG.test(g)?'nervous':POSV.test(g)?'happy':'curiosity',look:'SPK'})}});
const P_T=(tg,len)=>({m:'point',tg,...(len?{len}:{})}),P_L=(tg,len)=>({m:'pointL',tg,...(len?{len}:{})});

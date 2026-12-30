/* TAHTADAKİ CANAVAR ÖDEVİMİ YEDİ! — Pıtır defteri çekiştirir → canavar yer → Pofi inanmaz, onunkini de yer → Bıdık silgiyle siler, silgiyi yer → perde → öğretmen Hoppo → elmasını da yer → "Tebeşir!" → hatıra → birlikte ödev → yine yedi (başa bağlanır) */
const C1=1.10,C2=3.16,C3=5.70,C4=7.34,C5=9.45,C6=10.36,C7=11.76,C8=12.82,C9=13.95,C10=15.24,C11=16.64,C12=18.64,C13=19.68,C14=20.95,C15=22.52,C16=24.14,C17=25.5,C18=26.56,C19=30.0,C20=31.93,C21=34.08,SON=37.6;
const KR=t=>Math.ceil(t*60-1e-6)/60;/* kesmeler kare ızgarasında */
const S_=(t,v,x,z,gs,push=.02)=>({t:KR(t),v:v?v.split(' '):[],shot:'two',on:['T'],tr:t?'cut':undefined,fix:{x,z,gs,push}});
const SHOTS=[S_(0,'T C',443,1.25,1590,.03),S_(C1,'T PA C',520,1.06,1520,.03),S_(C2,'PA',640,1.2,1618,.03),S_(C3,'T PA C',520,1.06,1520,.035),S_(C4,'T PA B C',577,1.2,1600,.02),S_(C5,'T PA B C',577,1.18,1660,.02),S_(C6,'T PA B C',588,1.2,1655,.02),S_(C7,'T',1430,1.2,1600,.03),S_(C8,'D N C',540,1.0,1500,.02),
 S_(C9,'PH',1490,1.15,1580,.02),S_(C10,'T B PA PH C',515,.82,1400,.02),S_(C11,'PA PH',620,1.12,1560,.02),S_(C12,'PH',640,1.28,1610,.02),S_(C13,'T B',540,1.15,1580,.04),S_(C14,'PH',560,1.06,1520,.05),S_(C15,'PH',590,1.2,1590,.03),S_(C16,'T B PA C',540,1.0,1500,.03),S_(C17,'PH',560,1.22,1600,.03),
 S_(C18,'PK C',540,1.05,1480,.02),S_(C19,'T PA PH C',552,1.0,1500,.03),S_(C20,'T B PA PH D N C',500,.82,1405,.02),S_(C21,'T C',443,1.25,1590,.03)];
const cek=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-6)s=q;return s},BLKT=t=>cek(t).t;
const ICI=(t,...W)=>W.some(a=>t>=a[0]&&t<a[1]);
const HAT=t=>ICI(t,[KR(C18)-1e-6,KR(C19)-1e-6]);/* hatıra */
const hd=id=>t=>!cek(t).v.includes(id);
const CAST={PA:{rig:'pofi',x:760,scale:.92,amp:'P',hidden:hd('PA')},PH:{rig:'pofi',x:1610,scale:1.12,amp:'H',hidden:hd('PH')},PK:{rig:'pofi',x:275,y:212,scale:.72,amp:'Z',hidden:hd('PK')},T:{rig:'pitir',x:215,scale:.98,amp:'T',hidden:hd('T')},B:{rig:'bidik',x:330,y:40,scale:1,amp:'B',hidden:hd('B')},
 D:{rig:'dog',x:190,get scale(){return TNOW>30?1.75:1.6},hidden:hd('D')},N:{rig:'dino',x:890,get scale(){return TNOW>30?1.3:1.6},hidden:hd('N')},C:{rig:'cat',x:690,y:-190,emo:'sleep',hidden:hd('C')}};
const CSC=1.55;DATA.AMP.Z=DATA.AMP.P.map(()=>0);if(DATA.VIS)DATA.VIS.Z=DATA.VIS.P.map(()=>'X');
/* ---- perde açıklığı [sol,sağ] ---- */
const PRD=t=>t<C8?[0,0]:t<C11?[1,2].map(()=>KF([[C8+.12,0],[C8+.86,1,YVS]],t)):t<C12?[1,2].map(()=>KF([[17.5,1],[17.72,.83]],t)):t<C13?[KF([[C12,.83],[C12+.2,.66]],t),KF([[C12,.83],[C12+.2,.52]],t)]:t<C14?[.62,.62]:t<HATS?[1,2].map(()=>KF([[C14+.22,.62],[C14+.42,0,YVS]],t)):[0,0];
const HATS=26.56;
/* ---- ısırma anları ---- */
const BIT=[.84,6.08,10.26,19.46,29.02,35.36];
const AGZ=t=>{let m=0,cb=0,cg=0,c=0;for(const b of BIT){const u=t-b;if(u>-.36&&u<0)m=Math.max(m,YVS(clamp((u+.36)/.2)));else if(u>=0&&u<.07)m=Math.max(m,1-u/.07);if(u>=.07&&u<1.02){cb=Math.max(cb,clamp((u-.07)/.06)*clamp((1.02-u)/.12));cg=Math.sin(u*24);c=1}}return {m,cb,cg,c}};
/* ---- çekişme: başla son aynı evre ---- */
const CKU=t=>t>30?t-SON:t;
const CKW=t=>{const u=CKU(t);return [408+15*Math.sin(u*19)+(t<1?26*clamp(u/.46):0),232+7*Math.sin(u*19+.7)]};/* Pıtır'ın eli */
const NBM=t=>{const e=ELW('T',1,t);return [e[0]+60,e[1]+26]};/* defterin ortası (Pıtır tutarken) */
const PEL=t=>{const x=track('PA',t).x,k=t>5.5&&t<C3?1:0;return [x+168+(k?10*Math.sin(t*60):0),205+(k?16*clamp((t-5.5)/.2):5*Math.sin(t*2.4))]};/* Pofi'nin eli */
const NBP=t=>{const e=ELW('PA',1,t);return [e[0]+46,e[1]+34]};
const YEDEK=t=>KF([[36.88,[262,118]],[36.98,[268,118]],[37.17,CKW(37.18),YAY]],t);
const EV=[
 {k:'mavi',t0:.46,t1:.84,p0:()=>NBM(.455),pa:()=>[494,258],r0:-10,y:'L'},
 {k:'kirmizi',t0:KR(C3)+.0,t1:6.08,p0:()=>NBP(KR(C3)+.001),pa:()=>[974,245],r0:8,y:'R'},
 {k:'silgi',t0:10.04,t1:10.26,p0:()=>{const e=ELW('B',1,10.035);return [e[0],e[1]]},pa:()=>[528,520],r0:-30},
 {k:'elma',t0:19.2,t1:19.46,p0:()=>{const e=ELW('PH',1,19.195);return [e[0],e[1]+34]},pa:()=>[796,256],r0:0,y:'R'},
 {k:'kahve',t0:28.72,t1:29.02,p0:()=>[905,222],pa:()=>[905,222],r0:-6,y:'R'},
 {k:'mavi',t0:35.04,t1:35.36,p0:()=>NBM(35.035),pa:()=>[420,300],r0:-10,y:'L'}];
const EVP=(e,t,ap)=>{const u=clamp((t-e.t0)/(e.t1-e.t0)),o=TBP(t),q=[o.x,o.a+168*(o.s||1)],p=ap?e.pa():e._p||(e._p=e.p0()),v=u*u*(3-2*u)*.55+u*.45;return {u,p:[lerp(p[0],q[0],v),lerp(p[1],q[1],v)+Math.sin(u*PI)*(e.k==='silgi'?20:80)],r:e.r0+(e.k==='silgi'?200:-40)*u,s:lerp(1,(e.k==='silgi'||e.k==='elma'?.86:.72)*(o.s||1),v)}};
const EVA=t=>EV.find(e=>t>=e.t0&&t<e.t1+.02);
const ESY={mavi:()=>OKL.defter('mavi'),kirmizi:()=>OKL.defter('kirmizi'),kahve:()=>OKL.defter('kahve'),silgi:()=>OKL.silgi(),elma:()=>OKL.elma()};
/* ---- CANAVAR: konum ve oyunculuk ---- */
const TBP=t=>{const c=BLKT(t),q=(...a)=>KF(a,t);let x=600,a=500,s=1,rot=0;
 if(t<C1-.001||t>=KR(C21)-.001){const u=CKU(t),ck=(t<.46||t>37.2);const kk=t>34?easeIO(clamp((t-37)/.2)):ck?1:0;rot=t>34||ck?kk*(-4+3*Math.sin(u*19+.4)):KF([[.46,-3],[.7,2],[1.0,0]],t);x=600+kk*6*Math.sin(u*19)}
 else if(c<KR(C2)-.001){x=510}
 else if(c<KR(C3)-.001){x=q([C2+.1,430,LIN],[4.25,640]);const zf=clamp((4.25-t)/.14)*clamp((t-C2-.1)/.1),y=zf*Math.abs(Math.sin((t-C2-.1)*13));a=500+y*14;rot=zf*4*Math.sin((t-C2-.1)*13)}
 else if(c<KR(C4)-.001)x=510;
 else if(c<KR(C5)-.001)x=715;
 else if(c<KR(C7)-.001){x=715;rot=3.5*Math.sin(t*34)*clamp((t-9.58)/.08)*clamp((10.04-t)/.08)}
 else if(c<KR(C12)-.001)x=540;
 else if(c<KR(C13)-.001)x=545;
 else if(c<KR(C14)-.001){x=540;rot=5*Math.sin((t-C13)*17)*clamp((t-C13-.1)/.2)}
 else if(c<KR(C15)-.001){x=560;if(t>21.72)a=500+Math.abs(Math.sin((t-21.72)*9))*34}
 else if(c<KR(C16)-.001){x=705;if(t>23.2)rot=3*Math.sin((t-23.2)*8)}
 else if(c<KR(C17)-.001){x=540;rot=3*Math.sin(t*6)}
 else if(c<KR(C18)-.001){x=705;a=500+12*Math.abs(Math.sin((t-C17)*8))}
 else if(c<KR(C19)-.001){x=590;a=322;s=.72;if(t>27.62)a+=Math.abs(Math.sin((t-27.62)*8))*22*clamp((28.3-t)/.1)}
 else if(c<KR(C20)-.001){x=545;a=500+20*Math.abs(Math.sin((t-C19)*7))}
 else {x=762}
 return {x,a,s,rot}};
const TBO=(o,w,m=25)=>{const dx=w[0]-o.x,dy=(o.a+304*(o.s||1))-w[1],L_=Math.hypot(dx,dy)||1,f=Math.min(1,L_/180);return [dx/L_*m*f,dy/L_*m*.9*f]};
const TB0=t=>{const o=TBP(t),A=AGZ(t),c=BLKT(t),is=n=>Math.abs(c-KR(n))<.002||(n===0&&c===0);o.t=t;o.boil=1+Math.floor(t*8)%3;o.m=A.m;o.cb=A.cb;o.cg=A.cg;o.ag=A.c?'cig':'gul';o.goz='acik';let L=null;const s=o.s;
 const e=EVA(t),don=(p,a,b,d)=>KF([[a,p],[b,d,YVS]],t);
 /* kapma kolu: eşyayı ağza götürür, sonra dinlenmeye döner */
 for(const q of EV)if(q.y&&t>=q.t0&&t<q.t1+.3){const v=EVP(q,Math.min(t,q.t1-.06)),ofs=q.y==='L'?[-26,58]:[30,56],yer=[v.p[0]+ofs[0]*v.s,v.p[1]+ofs[1]*v.s],r=[o.x+(q.y==='L'?-1:1)*238*s,o.a+92*s];const k=easeIO(clamp((t-q.t1+.04)/.3));o[q.y]=[lerp(yer[0],r[0],k),lerp(yer[1],r[1],k)];if(t<q.t1+.1)o.on=(o.on||'')+q.y}
 if(is(0)||is(C21)){if(t<.46||t>37.2){const n=NBM(t);o.L=[n[0]+30,n[1]+58];o.on='L';L=n;o.ag='gul';o.kas=1;o.bL=-60}else if(t>=C21&&t<35.05){L=NBM(Math.min(t,35.03));const p=[L[0]+30,L[1]+60];o.L=KF([[34.55,[o.x-238,o.a+92]],[34.98,p,YAY]],t);if(t>34.55)o.on='L';o.goz=t<34.6?'kocaman':'acik';o.bL=KF([[34.55,-60],[34.98,-60]],t)}
   else if(t>36.9){const n=NBM(t);L=n;o.L=KF([[36.98,[o.x-238,o.a+92]],[37.2,[n[0]+30,n[1]+58],YVS]],t);o.on=t>36.98?'L':'';o.bL=-60;o.kas=1}
   else L=e?EVP(e,t).p:t>36.2?[215,150]:t>1?[215,160]:[300,200];if(ICI(t,[36.36,36.9]))o.goz='mutlu'}
 else if(is(C1)){L=[760,250];if(ICI(t,[2.14,2.98])){o.boil=0;o.ag='masum';o.kas=0;o.lkS=[-6,-24]}else if(t>=2.98){o.goz='acik';L=[240,160]}else if(t>1.9)o.goz='mutlu'}
 else if(is(C2)){L=t<4.1?[790,205]:NBP(t);const n=NBP(t),r=[o.x+238,o.a+92];o.R=KF([[4.2,r],[4.75,[905,430]],[5.15,[898,372]],[5.32,[912,392]],[5.52,[n[0]+34,n[1]+66],YAY]],t);if(t>5.52)o.R=[n[0]+34,n[1]+66];if(t>4.2)o.on='R';o.bR=70;o.kas=1;if(ICI(t,[4.85,5.4]))o.R=[o.R[0]+5*Math.sin(t*28),o.R[1]+4*Math.sin(t*24)]}
 else if(is(C3)){L=e?EVP(e,t).p:[760,200];if(t>7.08)o.goz='mutlu'}
 else if(is(C4)){L=ELW('B',1,t);o.goz=t>8.3?'kocaman':'acik';if(t>8.75)o.m=.16+.05*Math.sin(t*12);o.kas=t>8.75?0:1}
 else if(is(C5)){o.leke=clamp((t-9.6)/.42);if(ICI(t,[9.62,9.92])){o.goz='mutlu';o.ag='gul'}else L=e?EVP(e,t).p:ELW('B',1,t);const g=9*Math.sin(t*40);{const w=Math.min(easeIO(clamp((t-9.5)/.15)),easeIO(clamp((10.14-t)/.16)));if(w>0){o.L=[lerp(o.x-238,o.x-250,w),lerp(o.a+92,o.a+330+g,w)];o.R=[lerp(o.x+238,o.x+250,w),lerp(o.a+92,o.a+330-g,w)]}}}
 else if(is(C6)){o.leke=1;o.lekeO=1-clamp((t-11.3)/.16);L=[330,560];if(ICI(t,[11.3,11.76]))o.goz='mutlu';if(ICI(t,[11.2,11.42])){const h=Math.sin((t-11.2)/.22*PI);o.sy=1+.07*h;o.m=.4*h}}
 else if(is(C8)){o.goz='kocaman';o.ag='o';L=t<13.2?[190,150]:[890,150];const u=PRD(t)[0];o.sx=1-.16*u;o.L=[lerp(302,400,u),lerp(612,760,u)];o.R=[lerp(778,680,u),lerp(612,760,u)];o.R[1]+=8*Math.sin(t*22);o.L[1]+=8*Math.sin(t*22+1)}
 else if(is(C11)){o.goz=t<17.8?'kocaman':'acik';L=ELW('PH',1,t);o.boil=1}
 else if(is(C12)){const n=ELW('PH',1,Math.min(t,19.19));L=e?EVP(e,t).p:n;if(t<19.2){o.R=KF([[C12+.16,[770,560]],[19.12,[n[0]+36,n[1]+92],YVS]],t);if(t>C12+.16)o.on='R';o.bR=90}o.L=t<19.5?[530+3*Math.sin(t*20),o.a+182]:null;if(t<19.05){o.ag='gul'}if(t>=19.05)o.L=KF([[19.05,[530,o.a+182]],[19.2,[o.x-190,o.a+130]]],t)}
 else if(is(C13)){L=[250,170];o.goz='kocaman';o.ag='o';{const q=Math.sin(t*15)*9;o.L=[o.x-27,o.a+128+q];o.R=[o.x+27,o.a+128+q]}o.ter=1}
 else if(is(C14)){L=[560,250];if(t<21.72){o.boil=0;o.ag='masum';o.goz='acik';o.ter=t>21.1;o.L=[o.x-262,o.a+330];o.R=[o.x+262,o.a+330];if(t<C14+.42){const u=clamp((t-C14-.2)/.22);o.L=[lerp(430,o.x-262,u),lerp(700,o.a+330,u)];o.R=[lerp(690,o.x+262,u),lerp(700,o.a+330,u)];o.boil=1}}else{o.kal=1;o.L=[o.x-262,o.a+380+16*Math.sin(t*20)];o.R=[o.x+262,o.a+380-16*Math.sin(t*20)]}}
 else if(is(C15)){L=[420,260];const H=[668,432];o.L=KF([[C15,[540,590]],[22.82,[560,560]],[22.95,H,HZL],[23.1,[640,480]],[23.4,[o.x-238,o.a+92]]],t);if(t<23.35)o.on='L';o.bL=-50;if(t>=22.95){o.goz='mutlu'}}
 else if(is(C16)){o.goz='mutlu';o.R=[o.x+262,o.a+360+34*Math.sin(t*15)]}
 else if(is(C17)){L=[430,260];o.kas=0;if(t>25.9)o.goz='mutlu';o.L=[o.x-215,o.a+60];}
 else if(is(C18)){if(t<27.56)o.ciz=lerp(.84,1,clamp((t-26.62)/.92));L=t<27.9?[275,430]:t<29.1?[905,220]:[275,400];if(ICI(t,[27.7,27.84]))o.goz='kapali';if(t>=28.25&&t<28.72){o.R=KF([[28.25,[o.x+171,o.a+81]],[28.58,[930,268],YAY]],t);o.on='R';o.bR=60}if(t>29.5)o.goz='mutlu'}
 else if(is(C19)){o.goz='mutlu';o.L=[o.x-200+24*Math.abs(Math.sin(t*9)),o.a+330];o.R=[o.x+200-24*Math.abs(Math.sin(t*9)),o.a+330]}
 else if(is(C20)){o.tam=1;const uu=[-3,-2,-1,0,1,2,3].map(j=>YZ(Math.max(C20,t+j/60)).uc),u=[0,1].map(i=>uu.reduce((q,v)=>q+v[i],0)/7);o.L=[u[0]+16,1500-u[1]-26];o.bL=60;o.R=[o.x+184,o.a+92];L=[u[0],1500-u[1]];o.kas=0;o.ag='gul'}
 else L=[540,200];
 o.lk=o.lkS||(L?TBO(o,L):[0,0]);
 /* göz kırpma: donukken ve ısırırken yok */if(o.boil&&o.goz==='acik'&&!o.m){const n=(t*.43+.2)%1;if(n>.95&&n<.99&&t>1.3&&t<37)o.goz='kapali'}
 /* ısırık esnemesi */for(const b of BIT){const u=t-b;if(u>-.2&&u<.28){const k=u<0?-(u+.2)/.2*.0:Math.sin(clamp(u/.28)*PI);o.sy=(o.sy||1)*(1-.07*k);o.sx=(o.sx||1)*(1+.06*k)}}
 if(e&&EVP(e,t).u>.5){const v=EVP(e,t);o.yem=`<g transform="translate(${(v.p[0]-o.x)/s} ${-(v.p[1]-o.a)/s}) rotate(${v.r}) scale(${v.s/s})">${ESY[e.k]()}</g>`}
 return o};
/* poz ve bakış tek karede atlamaz: aynı çekimdeki son 6 karenin ortalaması (eşya tutan el ve yazan el birebir kalır) */
const TB=t=>{const o=TB0(t),c=BLKT(t),H=[OKL.elYer(o,0,t).slice(),OKL.elYer(o,1,t).slice()],L=o.lk.slice(),n=[1,1],on=['L','R'].map(y=>(o.on||'').includes(y)||o.tam);let nl=1;const son=[...on];
 for(let k=1;k<6;k++){const u=t-k/60+1e-6;if(u<c)break;const q=TB0(u);if(k<5){L[0]+=q.lk[0];L[1]+=q.lk[1];nl++}for(const i of [0,1]){if(son[i])continue;if((q.on||'').includes('LR'[i])){son[i]=true;continue}const e=OKL.elYer(q,i,u);H[i][0]+=e[0];H[i][1]+=e[1];n[i]++}}
 o.lk=[L[0]/nl,L[1]/nl];if(n[0]>1)o.L=[H[0][0]/n[0],H[0][1]/n[0]];if(n[1]>1)o.R=[H[1][0]/n[1],H[1][1]/n[1]];return o};
/* tahtaya yazı: 3+4=7 */
const YZP=OKL.yazi('3+4=7',170,1500-1000,1.35),YZ=t=>OKL.yol(YZP,clamp((t-C20-.05)/1.75));
/* kapı */
const KAPK=t=>t<C9?0:KF([[C9+.02,0],[C9+.3,1,YVS]],t);
const OBJ={get TEB(){const o=TBP(TNOW);return [o.x,o.a+250*o.s]},get DEF(){const t=TNOW,e=EVA(t)||EV.find(q=>q.k!=='silgi'&&q.k!=='elma'&&t>=q.t1&&t<q.t1+.7);if(e)return EVP(e,Math.min(t,e.t1),1).p;if(t>30||t<1.1){const w=t>C21&&t<35.1?[360,266]:t>36.8&&t<37.18?YEDEK(t):CKW(t);return [w[0]+60,w[1]+26]}const w=PEL(t);return [w[0]+46,w[1]+34]},get SLG(){const e=EV.find(q=>q.k==='silgi'&&TNOW>=q.t0&&TNOW<q.t1+.9);if(e)return EVP(e,Math.min(TNOW,e.t1),1).p;const p=track('B',TNOW);return [p.x+134,p.y+232]},KAPI:[1610,330],get ELM(){return [796,256]},UCU:[1,1],get CIZ(){return CIZU(TNOW)},MDF:[905,200],SOL:[-600,240],SAG:[1500,240],ONU:[560,120],get KAG(){return KAGP(TNOW)},AYAK:[540,20],PH2:[540,560],ELM2:[770,250]};
/* hatıra: tebeşirin ucu */
const CZP=(()=>{const P=OKL.GVP(0).slice(0,-1).reverse();let k=0,b=1e9;P.forEach((p,i)=>{const d=Math.hypot(p[0]+204,p[1]+185);if(d<b){b=d;k=i}});const Q=P.slice(k).concat(P.slice(0,k+1));return Q.map(p=>p.slice(0,2))})();
const CIZU=t=>{const o=TBP(t),k=lerp(.84,1,clamp((t-26.62)/.92)),u=OKL.yol(CZP,k).uc;return [o.x+u[0]*o.s,o.a-u[1]*o.s]};
/* yere süzülen kâğıt parçası */
const KAGP=t=>{const u=clamp((t-1.75)/1.3);return [452+40*Math.sin(u*9),lerp(640,8,u)]};
const X=(t,x,o={})=>({t:KR(t)-.006,x,dur:.005,...o});
const TL={
 T:[{t:-1,emo:'effort',look:'DEF',bend:-9,H:'rest'},{t:.46,bend:0,emo:'shock',act:'recoil',H:'up'},{t:.62,x:207,dur:.25,move:'slide'},
  X(C1,240,{look:'PA',emo:'shock',H:{m:'point',tg:'TEB',len:215}}),{t:1.95,look:'TEB',emo:'anger'},{t:2.45,look:'PA',emo:'fear',H:'up'},
  X(C3,240,{look:'DEF',emo:'surprise',H:'up'}),{t:6.2,look:'PA',emo:'proud',H:'hips'},{t:6.85,look:'TEB',emo:'fear',H:'rest'},
  X(C4,560,{look:'SLG',emo:'curiosity',H:'rest'}),{t:8.5,look:'TEB',emo:'mischief'},X(C5,545,{look:'SLG',emo:'excited',H:'up'}),{t:9.95,emo:'surprise'},{t:10.2,emo:'shock',look:'TEB'},
  X(C6,520,{look:'B',emo:'shock',H:'up'}),{t:10.95,look:'TEB',emo:'fear',H:'rest'},{t:11.33,act:'jump',emo:'surprise'},
  X(C7,1235,{look:'KAPI',emo:'fear',H:{m:'point',tg:'KAPI',len:215}}),{t:11.9,act:'jump'},{t:12.55,look:'SOL',emo:'shock',H:'up'},
  X(C10,10,{look:'PH',emo:'nervous',H:'rest'}),{t:16.0,look:'B'},{t:16.3,look:'PH'},
  X(C13,250,{look:'CAM',emo:'fear',H:{m:'point',tg:'TEB',len:215}}),{t:20.0,look:'TEB'},{t:20.45,look:'CAM',act:'nod'},
  X(C16,185,{look:'PH2',emo:'shock',H:'up'}),{t:24.7,emo:'confusion',H:'rest'},
  X(C19,175,{look:'PH',emo:'relief',H:'rest'}),{t:31.1,emo:'excited',H:'up',act:'jump'},
  X(C20,10,{y:70,look:[95,110],emo:'focus',H:'rest'}),{t:33.0,emo:'happy',look:'CAM'},{t:33.35,look:[95,110],emo:'focus'},
  X(C21,215,{y:0,look:'DEF',emo:'excited',H:'up'}),{t:34.16,act:'jump'},{t:34.62,look:'CAM'},{t:35.04,emo:'shock',look:'DEF',act:'recoil'},{t:35.62,emo:'sad',look:'TEB',H:'head'},{t:36.2,look:'CAM',emo:'disappointed'},{t:36.72,emo:'mischief',look:'TEB',H:'rest'},{t:37.0,emo:'effort',look:'DEF'},{t:37.16,bend:-9}],
 PA:[{t:0,emo:'neutral'},X(C1,690,{look:'T',emo:'suspicion',H:'rest'}),{t:2.02,look:'TEB',emo:'curiosity'},{t:2.9,look:'T',emo:'deadpan'},
  X(C2,620,{look:'CAM',emo:'deadpan',H:'hips'}),{t:3.5,look:'SOL',emo:'suspicion'},{t:4.25,look:'CAM',emo:'proud'},{t:4.95,look:'SOL',emo:'deadpan',act:'shakeNo'},{t:5.52,look:'DEF',emo:'surprise',act:'flinch'},
  X(C3,720,{look:'DEF',emo:'shock',H:'up'}),{t:6.1,look:'TEB',H:{m:'point',tg:'TEB',len:210}},{t:7.0,look:'T',emo:'fear',H:'up'},
  X(C4,858,{look:'B',emo:'curiosity',H:'rest'}),{t:8.4,look:'SLG',emo:'relief'},X(C5,848,{look:'SLG',emo:'excited',H:'rest'}),{t:9.98,emo:'surprise'},{t:10.22,emo:'shock',look:'TEB',H:'up'},
  X(C6,818,{look:'TEB',emo:'shock',H:'up'}),{t:10.8,look:'B',emo:'disappointed',H:'rest'},{t:11.32,look:'TEB',emo:'surprise',act:'flinch'},
  X(C10,540,{look:'PH',emo:'nervous',H:'rest'}),{t:15.7,look:'CAM'},{t:16.2,look:'PH'},
  X(C11,320,{look:'PH',emo:'nervous',H:'rest'}),{t:16.95,emo:'sad',look:'AYAK'},{t:17.5,look:'PH'},{t:18.3,emo:'nervous',look:'TEB'},
  X(C16,868,{look:'PH2',emo:'shock',H:'up'}),{t:24.75,emo:'confusion',H:'rest'},
  X(C19,475,{look:'PH',emo:'relief',H:'rest'}),{t:31.0,emo:'excited',H:'up',act:'hop'},
  X(C20,552,{y:70,look:[648,110],emo:'focus',H:'rest'}),{t:32.7,look:'TEB',emo:'happy'},{t:33.2,look:[648,110],emo:'focus'}],
 B:[{t:0,emo:'neutral'},X(C4,272,{y:330,look:'TEB',emo:'proud',H:'rest'}),{t:C4+.02,y:60,dur:.5,move:'slide'},{t:8.0,look:'CAM'},{t:8.45,look:'SLG'},{t:8.95,look:'TEB',emo:'focus'},
  X(C5,300,{y:300,look:'TEB',emo:'focus',H:'rest'}),{t:C5+.01,x:378,y:372,dur:.2,move:'slide'},{t:9.62,look:[560,620],emo:'effort'},{t:10.06,emo:'shock',look:'SLG',act:'recoil'},{t:10.1,x:335,dur:.3,move:'slide'},
  X(C6,330,{y:372,look:'TEB',emo:'shock',H:'up'}),{t:11.0,look:'CAM'},{t:11.3,look:'TEB',emo:'fear',act:'flinch'},
  X(C10,278,{y:0,look:'PH',emo:'nervous',H:'rest'}),{t:15.95,look:'T'},{t:16.35,look:'PH'},
  X(C13,820,{y:0,look:'TEB',emo:'fear',H:'pointL'}),{t:20.1,look:'CAM'},{t:20.5,look:'TEB'},
  X(C16,530,{y:0,look:'PH2',emo:'shock',H:'gesture'}),{t:24.75,look:'TEB',emo:'surprise'},{t:25.1,look:'PH2'},
  X(C20,285,{y:70,look:[372,110],emo:'focus',H:'rest'}),{t:32.45,emo:'proud',look:'CAM'},{t:32.9,look:[372,110],emo:'focus'}],
 PH:[{t:0,emo:'happy'},X(C9,1610,{y:64,look:[1380,260],emo:'happy',H:'rest'}),{t:C9+.16,x:1405,dur:.95,move:'walk'},{t:C9+.16,y:0,dur:.5,move:'slide'},{t:14.75,look:'CAM'},
  X(C10,905,{y:0,look:'PA',emo:'happy',H:'rest'}),{t:15.35,emo:'curiosity'},{t:15.95,look:'T'},{t:16.3,look:'PA'},
  X(C11,820,{look:'PA',emo:'curiosity',H:'hips'}),{t:17.75,emo:'surprise'},{t:18.1,emo:'suspicion'},
  X(C12,560,{look:[60,260],emo:'suspicion',H:'hips'}),{t:19.3,look:[60,260]},
  X(C14,560,{look:'ELM2',emo:'confusion',H:'shrug'}),{t:21.28,look:'TEB',emo:'shock',act:'flinch',H:'rest'},{t:21.62,emo:'excited',H:'up',act:'jump'},
  X(C15,400,{look:'TEB',emo:'excited',H:'rest'}),{t:23.3,emo:'happy',H:'cup'},
  X(C17,390,{look:'CAM',emo:'proud',H:{m:'point',tg:'TEB',len:220}}),{t:25.95,look:'TEB',emo:'happy',act:'nod'},
  X(C19,838,{look:'PA',emo:'happy',H:'cup'}),{t:30.9,look:'T',act:'nod'},{t:31.35,look:'CAM',emo:'proud',H:'hips'},
  X(C20,928,{look:'B',emo:'happy',H:'rest'}),{t:32.6,look:'TEB'},{t:33.1,look:'PA',H:'cup'}],
 PK:[{t:0,emo:'focus',look:'CIZ'},{t:27.6,emo:'surprise',look:'TEB'},{t:27.8,emo:'excited',H:'up',act:'hop'},{t:28.35,look:'MDF',emo:'curiosity',H:'rest'},{t:28.74,look:'DEF',emo:'shock',H:'up'},{t:29.4,look:'TEB',emo:'happy',H:'hips'}],
 D:[{t:0,emo:'excited'},X(C8,215,{look:[900,60],emo:'excited'}),{t:C8+.14,x:393,dur:.72,move:'walk'},{t:13.72,look:'CAM',emo:'happy'},X(C20,130,{y:-192,look:[185,-190],emo:'happy'}),{t:33.0,look:'CAM'}],
 N:[{t:0,emo:'excited'},X(C8,865,{look:[190,60],emo:'excited',H:'up'}),{t:C8+.14,x:712,dur:.72,move:'walk'},{t:13.72,look:'CAM',emo:'happy',H:'rest'},X(C20,588,{y:-192,look:[560,-190],emo:'happy',H:'rest'}),{t:32.9,look:'CAM',emo:'excited',H:'up'}],
 C:[{t:0,emo:'sleep'},{t:13.62,emo:'suspicion',look:[395,60]},{t:13.93,emo:'sleep'},X(C20,768,{y:-190}),X(C21,690,{y:-190})]};
const tw=(id,h,a,b,w,o={})=>({id,h,a:KR(a)-1e-4,b:o.tam?b:KR(b)-1e-4,w,max:350,...o});
const yaz3=(x,f)=>t=>[x+12*Math.sin(t*13+f)+5*Math.sin(t*5+f),124+5*Math.sin(t*26+f)];
const USTA={size:34,obj:()=>[0,0,0],holds:[],points:[],noBlink:[[0,1.3],[C3,6.6],[10,10.8],[21.2,22.4],[35,35.8],[36.7,37.7]],tut:[
 tw('T',1,-1,.46,CKW,{tam:1,g:()=>`<g transform="translate(60 -26) rotate(${-10+3*Math.sin(CKU(TNOW)*19)})">${OKL.defter('mavi')}</g>`}),
 tw('PA',1,C1,C3,PEL,{g:()=>`<g transform="translate(46 -34) rotate(8)">${OKL.defter('kirmizi')}</g>`}),
 tw('B',1,C4,C5,t=>{const p=track('B',t);return [p.x+134,p.y+232+6*Math.sin(t*7)]},{hz:1,kes:1,g:()=>`<g transform="translate(4 0) rotate(-24)">${OKL.silgi()}</g>`}),
 tw('B',1,C5,10.04,t=>{const p=track('B',t),u=clamp((t-9.6)/.42);const w=easeIO(clamp((t-9.46)/.14));return [lerp(p.x+135,p.x+150+30*Math.sin(u*PI*3),w),lerp(p.y+210,lerp(600,520,u)+26*Math.cos(u*PI*6),w)]},{hz:1,tam:1,g:t=>`<g transform="rotate(${-70+18*Math.sin(t*20)})">${OKL.silgi()}</g>`}),
 tw('PH',1,C9,C12,t=>{const p=track('PH',t),k=t<C10?easeIO(clamp((1535-p.x)/90)):1;return [p.x+lerp(138,t<C10?232:205,k),p.y+lerp(96,232,k)+5*Math.sin(t*2.6)]},{g:()=>`<g transform="translate(0 -34)">${OKL.elma()}</g>`}),
 tw('PH',1,C12,19.2,t=>[796+3*Math.sin(t*3),222],{tam:1,g:()=>`<g transform="translate(0 -34)">${OKL.elma()}</g>`}),
 tw('PH',0,C9+.2,C10,t=>{const p=track('PH',t);return [p.x-236,p.y+300+34*Math.sin(t*13)]}),
 tw('PH',1,C15,23.2,t=>KF([[C15,[600,250]],[22.8,[590,230]],[22.95,[648,398],HZL],[23.08,[636,380]]],t),{tam:1,max:380}),
 tw('PK',1,C18,27.62,t=>CIZU(t),{tam:1,max:380,g:()=>`<g transform="rotate(38)"><rect x="-8" y="-40" width="16" height="44" rx="6" fill="#FFF" stroke="${INK}" stroke-width="5"/></g>`}),
 tw('T',1,C20,C21,yaz3(100,0),{g:()=>`<g transform="translate(0 -6) rotate(24)">${OKL.kalem('#FFC83A')}</g>`}),
 tw('B',1,C20,C21,yaz3(385,2),{hz:1,kes:1,g:()=>`<g transform="translate(0 -6) rotate(24)">${OKL.kalem('#6CCB5F')}</g>`}),
 tw('PA',1,C20,C21,yaz3(672,4),{g:()=>`<g transform="translate(0 -6) rotate(24)">${OKL.kalem('#FF7A6B')}</g>`}),
 tw('T',1,C21,35.04,t=>[360+4*Math.sin(t*9),262+16*Math.abs(Math.sin((t-C21)*7))],{tam:1,g:()=>`<g transform="translate(60 -26) rotate(-10)">${OKL.defter('mavi')}</g>`}),
 tw('T',1,36.86,37.4,t=>t<37.18?YEDEK(t):CKW(t),{g:t=>t<37.07?'':`<g transform="translate(60 -26) rotate(${-10+3*Math.sin(CKU(TNOW)*19)})">${OKL.defter('mavi')}</g>`}),
 tw('T',1,37.4,99,CKW,{tam:1,g:()=>`<g transform="translate(60 -26) rotate(${-10+3*Math.sin(CKU(TNOW)*19)})">${OKL.defter('mavi')}</g>`})]};
/* ---- parçalar ---- */
const KORK=(x,a,s,c)=>`<g transform="translate(${x} ${Yw(a)}) scale(${s})"><path d="M0 26 C-46 -8 -30 -40 0 -18 C30 -40 46 -8 0 26Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const kalpler=(t,x0,x1,a,n=5,t0=0)=>{let h='';for(let i=0;i<n;i++){const v=(t-t0)*.7-i*.16;if(v<0)continue;const u=v%1;h+=KORK(lerp(x0,x1,RND2(i+3))+Math.sin(u*6+i)*20,a+u*300,(.9+.5*u)*Math.min(1,Math.sin(u*PI)*2.2),['#FF6B9A','#FFD25A','#FF9BC4'][i%3])}return h};
const YLD='M0 -30 L8.8 -9.3 L31 -9.3 L13.3 4.8 L19.4 26 L0 13.2 L-19.4 26 L-13.3 4.8 L-31 -9.3 L-8.8 -9.3Z';
const yildizlar=(t,t0,x,a,n=12,v=560,d=1.1)=>{const T_=t-t0;if(T_<0||T_>d)return '';let h='';for(let i=0;i<n;i++){const an=.3+RND2(i+5)*2.5,w=v*(.5+RND2(i*3)),X_=x+Math.cos(an)*w*T_,A_=a+Math.sin(an)*w*T_-620*T_*T_;h+=`<path transform="translate(${X_} ${Yw(A_)}) rotate(${T_*300*(i%2?1:-1)}) scale(${(.7+.6*RND2(i))*Math.min(1,(d-T_)*5)})" d="${YLD}" fill="${['#FFD25A','#FF9BC4','#8FD8FF','#A9E08C'][i%4]}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}return h};
const kirinti=(t,b,o,c,v=330)=>tasP(t,b,o.x,o.a+150*(o.s||1),11,c,v,.85,13);
const hiz=(t,a,b,p,q,n=4)=>{if(t<a||t>b)return '';let h='';const an=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);for(let i=0;i<n;i++){const u=((t-a)*4+i/n)%1,x=lerp(p[0],q[0],u)+(i-1.5)*26*-Math.sin(an),y=Yw(lerp(p[1],q[1],u))+(i-1.5)*26*Math.cos(an);h+=`<path d="M${x} ${y} l${Math.cos(an)*56} ${Math.sin(an)*56}" stroke="#FFF" stroke-width="10" stroke-linecap="round" opacity="${.9*Math.sin(u*PI)}"/>`}return h};
/* temas çizgileri */const OKLT=(t,t0,x,a)=>{const u=(t-t0)/.26;if(u<0||u>1)return '';let h='';for(let i=0;i<9;i++){const an=i*PI*2/9+.2,r0=70+110*YVS(u),r1=r0+60*(1-u);h+=`<path d="M${x+Math.cos(an)*r0} ${Yw(a)-Math.sin(an)*r0} L${x+Math.cos(an)*r1} ${Yw(a)-Math.sin(an)*r1}" stroke="#FFF" stroke-width="${14*(1-u)+2}" stroke-linecap="round"/>`}return h};
/* ---- SAHNE ---- */
const SCENE={
 room:t=>HAT(t)?'':OKL.canli(t),
 back:t=>{let h='';const o=TB(t),on=o.on||'',V=!ICI(t,[KR(C7),KR(C8)],[KR(C9),KR(C11)]);
  if(ICI(t,[KR(C20)-1e-6,KR(C21)-1e-6]))h+=OKL.teb_(YZ(t).d,11,'#FFF8E8');
  if(HAT(t)){if(t<27.56){const y=OKL.yol(CZP,o.ciz);h+=`<g transform="translate(${o.x} ${Yw(o.a)}) scale(${o.s})">${OKL.teb_(y.d,13,'#FFF9EA')}${[-68,68].map(x=>`<circle cx="${x}" cy="-304" r="52" fill="none" stroke="#FFF9EA" stroke-width="9"/><circle cx="${x-8}" cy="-298" r="19" fill="#FFF9EA"/>`).join('')}${OKL.teb_('M-78 -212 Q0 -140 78 -212 M-34 -190 l4 26 q14 6 24 -4 l2 -16',11,'#FFF9EA')}${OKL.teb_('M-134 -396 Q-140 -450 -122 -486 Q-88 -460 -76 -414 M134 -396 Q140 -450 122 -486 Q88 -460 76 -414 M-140 -30 q-10 34 60 34 q56 -2 50 -36 M140 -30 q10 34 -60 34 q-56 -2 -50 -36',11,'#FFF9EA')}</g>`}
   else{const pk=1+.16*Math.sin(clamp((t-27.56)/.26)*PI);h+=on.includes('L')?'':OKL.kol(o,0,t);h+=on.includes('R')?'':OKL.kol(o,1,t);h+=OKL.teb({...o,s:o.s*pk})}
   if(t<28.72)h+=`<g transform="translate(905 ${Yw(KF([[28.56,186],[28.72,222]],t))}) rotate(-6) scale(1 ${KF([[28.56,.36],[28.72,1]],t)})">${OKL.defter('kahve')}</g>`;return h}
  if(V){if(!on.includes('L'))h+=OKL.kol(o,0,t);if(!on.includes('R'))h+=OKL.kol(o,1,t);const g=OKL.teb(o);h+=g;/* eller yüzün önünde (şşş, hayır) */if(ICI(t,[KR(C12)-1e-6,19.2]))h+=OKL.kol(o,0,t);if(ICI(t,[KR(C13)-1e-6,KR(C14)-1e-6]))h+=OKL.kol(o,0,t)+OKL.kol(o,1,t)}
  if(ICI(t,[36.88,37.07])){const n=NBM(t),k=easeIO(clamp((t-36.9)/.13));h+=`<g transform="translate(${lerp(255,n[0],k)} ${Yw(lerp(130,n[1],k))}) rotate(-10)">${OKL.defter('mavi')}</g>`}
  if(ICI(t,[22.9,23.4]))h+=puf(t,22.95,658,420,120,'#FFF','#FFD25A');/* çakışan ellerin arkasında */
  const p=PRD(t);h+=OKL.perde(t,p[0],p[1],ICI(t,[C8,C8+1.1])?1:ICI(t,[C11,C14])?.35:0);
  if(ICI(t,[C8,13.74])){const d=track('D',t),n=track('N',t),ip=(x0,a0,x1,a1)=>{const s=`M${x0} ${Yw(a0)} Q${(x0+x1)/2+6*Math.sin(t*20)} ${Yw((a0+a1)/2-26)} ${x1} ${Yw(a1)}`;return `<path d="${s}" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="${s}" fill="none" stroke="#FFD25A" stroke-width="8" stroke-linecap="round"/>`};/* ipler gövdelerin arkasından tutulur, yüzü kesmez */h+=ip(OKL.perdeUc(p[0],0)-8,424,d.x-38,d.y+92)+ip(OKL.perdeUc(p[1],1)+8,424,n.x+58,n.y+110)}
  return h},
 props:t=>{let h='';if(ICI(t,[KR(C20)-1e-6,KR(C21)-1e-6]))h+=`<g transform="${LTf(t)}">${OKL.masa(-140,728)}${OKL.masaDef(70,'#4FB6F2')}${OKL.masaDef(355,'#8E6BF0')}${OKL.masaDef(642,'#FF7A6B')}</g>`;return h+TUTCIZ(t)},
 fx:t=>{let h='';const o=TB(t),on=o.on||'',e=EVA(t);
  /* Pıtır'ın yedek defteri gövdesinin arkasından çıkar: önce elde görünmez, arkadan kayar (post'ta çizilir) */
  if(e){const v=EVP(e,t);if(v.u<=.5)h+=`<g transform="translate(${v.p[0]} ${Yw(v.p[1])}) rotate(${v.r}) scale(${v.s})">${ESY[e.k]()}</g>`}
  if(on.includes('L'))h+=OKL.kol(o,0,t)+OKL.toz(t,OKL.elYer(o,0,t),6);if(on.includes('R'))h+=OKL.kol(o,1,t)+OKL.toz(t,OKL.elYer(o,1,t),6);
  /* ısırıklar */
  const HP=(b,s,x,a,c)=>yazi(t,b,.62,x,a,s,92,c||'#FFE05A',-8);
  if(t<C1+1)h+=kirinti(t,.86,{x:t<KR(C1)-.001?600:470,a:500},['#FFF','#5AB4FF','#FFF'],t<KR(C1)-.001?330:170)+(t<KR(C1)-.001?puf(t,.84,600,662,104,'#FFF','#FFE9A0'):'');if(t<C1)h+=yazi(t,.86,.62,214,700,'HAM!',78,'#FFE05A',-8);
  if(ICI(t,[1.75,C2])){const p=KAGP(t);h+=`<path transform="translate(${p[0]} ${Yw(p[1])}) rotate(${40*Math.sin(t*7)}) scale(${clamp((t-1.75)/.1)})" d="M-20 -14 L6 -20 L22 -4 L12 16 L-16 12Z" fill="#FFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`}
  if(ICI(t,[C3,C4]))h+=kirinti(t,6.1,TBP(6.1),['#FFF','#FF8A5A','#FFF'])+puf(t,6.08,510,662,104,'#FFF','#FFD2BE')+yazi(t,6.1,.62,850,905,'HAM!',76,'#FFE05A',8);
  if(ICI(t,[C5,C6])){h+=hiz(t,9.95,10.24,[480,600],[715,668]);if(ICI(t,[9.6,10.04]))h+=OKL.toz(t,[560,560],10);h+=puf(t,10.26,715,664,96,'#FFF','#FFE9A0')}
  if(ICI(t,[C6,C7])){h+=yazi(t,C6+.02,.6,345,870,'HÜP!',84,'#FFE05A',-7)+[0,1,2,3].map(i=>{const u=(t-11.29-i*.08)/.36;return u<0||u>1?'':`<circle cx="${690-u*(150+i*26)}" cy="${Yw(664+u*(20+i*34))}" r="${(14+30*u)*(1-.25*i/3)}" fill="#FFFDF2" stroke="#E7DDB8" stroke-width="4" opacity="${.92*(1-u*u)}"/>`}).join('')+yazi(t,11.3,.46,372,900,'HIK!',76,'#8FE8FF',-9)}
  if(ICI(t,[C7,C8])){for(const q of [11.84,12.18,12.52])h+=[0,1,2].map(i=>{const u=(t-q)/.3;return u<0||u>1?'':`<path d="M${1440-u*30} ${Yw(300+i*70)} q${-24} ${-22+i*22} ${-46} ${-30+i*30}" fill="none" stroke="#FFF" stroke-width="12" stroke-linecap="round" opacity="${1-u}"/>`}).join('');h+=OKL.kapi(t,0,{golge:clamp((t-C7-.02)/.75)})}
  if(ICI(t,[C8,C9])){h+=duman(t,C8+.84,540,470,9,130,'#FFF6E8',.6,40);
   for(const q of ['D','N']){const w=track(q,t),s=q==='D'?-1:1;if(ICI(t,[C8+.16,C8+.86]))for(let i=0;i<3;i++){const u=(t*3.4+i/3)%1;h+=`<circle cx="${w.x+s*(70+u*90)}" cy="${Yw(10+u*40)}" r="${24*(1-u)+4}" fill="#FFF" stroke="${INK}" stroke-width="5" opacity="${1-u*.8}"/>`}}}
  if(ICI(t,[C9,C10]))h+=OKL.kapi(t,KAPK(t),{golge:1});
  if(ICI(t,[C10,C11])){for(let i=0;i<3;i++){const x=[10,278,540][i],u=(t*.8+i*.31)%1;h+=`<path transform="translate(${x+(i%2?-1:1)*118} ${Yw(300-u*70)}) scale(.8)" d="M0 -26 q22 34 0 50 q-22 -16 0 -50Z" fill="#9FE0FF" stroke="${INK}" stroke-width="6" opacity="${Math.sin(u*PI)}"/>`}}
  if(ICI(t,[C12,C13]))h+=puf(t,19.46,545,664,96,'#FFF','#FFB0A0')+kirinti(t,19.48,TBP(19.5),['#FFF6D8','#E8323C','#FFF6D8'])+yazi(t,19.47,.21,846,640,'HART!',68,'#FFE05A',6);
  if(ICI(t,[C14,C15])){h+=yildizlar(t,21.72,250,470,8,520,.8)+yildizlar(t,21.74,860,470,8,520,.8)+kalpler(t,210,300,640,3,21.8)+kalpler(t,820,900,660,3,21.95);if(ICI(t,[21.3,21.62]))h+=[[-1,0],[0,1],[1,2]].map(q=>`<path d="M${560+q[0]*120} ${Yw(455+(q[0]?0:22))} l${q[0]*34} ${-34-(q[0]?0:12)}" stroke="#FFF" stroke-width="13" stroke-linecap="round"/>`).join('')}
  if(ICI(t,[C15,C16]))h+=yazi(t,22.96,.5,330,800,'ÇAK!',92,'#FFE05A',-8)+OKLT(t,22.95,668,432)+kalpler(t,300,470,640,5,23.1);
  if(ICI(t,[C16,C17]))for(let i=0;i<3;i++){const x=[185,530,868][i],a=[318,372,352][i],u=clamp((t-24.72-i*.06)/.16);if(u>0)h+=`<g transform="translate(${x+[122,140,148][i]} ${Yw(a)}) scale(${back(u)}) rotate(${8*Math.sin(t*6+i)})"><text y="24" font-size="78" text-anchor="middle" fill="#FFE05A" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">?</text></g>`}
  if(HAT(t)){h+=puf(t,27.56,600,480,175,'#FFF','#FFE9A0')+yildizlar(t,27.6,330,760,7,260,.8)+yildizlar(t,27.6,850,760,7,260,.8)+puf(t,29.02,590,442,78,'#FFF','#F0D7AC')+kirinti(t,29.04,TBP(29.04),['#FFF','#C99A5A','#FFF'])+yazi(t,29.03,.6,400,800,'HAM!',84,'#FFE05A',-8);if(t<27.5)h+=OKL.toz(t,CIZU(t),6)}
  if(ICI(t,[C19,C20]))h+=yildizlar(t,30.95,270,560,9,560,.85)+yildizlar(t,31.0,830,560,9,560,.85);
  if(ICI(t,[C20,C21])&&t>33.72)h+=`<g transform="translate(610 ${Yw(985)}) scale(${back(clamp((t-33.72)/.2))})"><path d="M-26 2 L-6 24 L34 -28" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 2 L-6 24 L34 -28" fill="none" stroke="#8FF07A" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if(t>=C21)h+=yildizlar(t,34.2,180,420,9,520,.8)+kirinti(t,35.38,TBP(35.4),['#FFF','#5AB4FF','#FFF'])+puf(t,35.36,600,662,104,'#FFF','#FFE9A0')+yazi(t,35.38,.6,214,700,'HAM!',78,'#FFE05A',-8);
  return `<g transform="${LTf(t)}">${h}</g>`},
 screen:(T,t)=>HAT(t)?OKL.bulutKenar(t):'',
 shakes:[[.84,9],[6.08,9],[10.26,7],[13.68,6],[19.46,7],[21.72,6],[22.95,10],[27.56,6],[29.02,6],[35.36,9]],
 qaAllow:(t,id,k)=>false};

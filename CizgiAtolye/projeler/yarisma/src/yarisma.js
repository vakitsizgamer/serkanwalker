/* YANLIŞ BİLEN JÖLEYE DÜŞER! — Bıdık düşer → ahtapot (Pofi bilir) → Jüpiter (Pıtır bilir) → balina (Pıtır düşer) → platform bulutlara çıkar → bilmece: kedi (Pofi "Hoppo Dayı" der, en yüksekten düşer) → düğmeye uykuda Mırmır basar, kazanır → Pıtır sorar, Hoppo düşer → Bıdık yine platformda (başa bağlanır) */
const KR=t=>Math.ceil(t*60-1e-6)/60;
const ICI=(t,...W)=>W.some(a=>t>=a[0]&&t<a[1]);
const CT={a:0,b:1.5,c:3.26,d:5.24,e:8.04,f:10.18,g:11.88,h:15.0,i:17.48,j:20.46,k:21.78,l:24.5,m:25.94,n:27.34,o:28.86,p:31.58,q:33.6,r:34.1,s:37.64,u:40.74,v:42.92,w:43.68,x:45.24,x2:46.76,y:48.1,z:49.58,A:52.56,B:53.62,C:55.74,D:57.54,SON:59.5};
/* ---- olay anları ---- */
const OL={B0:.6,B1:1.1,T0:25.26,T1:25.74,P0:41.52,P1:42.46,H0:54.62,H1:55.2,PATI:43.2,RISE:31.34,VINC:30.94};
const RZ=t=>t<OL.RISE||t>=KR(CT.w)-.001&&t<KR(CT.x)-.001&&false?0:t<KR(CT.z)-.001?KF([[OL.RISE,0],[33.7,2600]],t):0;
const PB=t=>t<OL.VINC?0:t<KR(CT.z)-.001?KF([[OL.VINC,0],[33.2,2750]],t):t<KR(CT.C)-.001&&!ICI(t,[KR(CT.A)-.001,KR(CT.B)-.001])?-260:0;
/* çekim: x, z, odak yüksekliği a0 → ekran y0; sp: sahne kayması; cy: altyazı ortası */
const S_=(t,v,x,z,a0,y0,o={})=>({t:KR(t),v:v.split(' '),shot:'two',on:['PH'],tr:t?'cut':undefined,fix:{x,z,gs:y0+a0*z,push:o.push??.02},a0,y0,sp:o.sp,cy:o.cy||1420,k:o.k});
const SQ=(t,o={})=>S_(t,o.v||'PH N PA C T',545,o.z||1.1,2170,o.y||112,{cy:1362,push:.012,...o});
const SAY=(t,o={})=>S_(t,o.v||'PA C T PH N',548,1.12,620,1138,{cy:1312,push:.02,...o});
const SHOTS=[S_(CT.a,'B PA',95,1.32,620,535,{cy:1490,push:0}),S_(CT.b,'B D',88,1.5,-40,1040,{cy:1290,push:.03}),S_(CT.c,'B PA C T PH N D',475,.76,1190,810,{cy:1415,push:.035}),
 SQ(CT.d),SAY(CT.e),SQ(CT.f,{push:.03}),S_(CT.h,'C T',727,1.95,620,1080,{cy:1292,push:.02}),SQ(CT.i,{push:.03}),SAY(CT.k),
 S_(CT.l,'PA C T PH N B D',500,1.0,620,1050,{cy:1350,push:.01}),SQ(CT.m,{v:'PH N PA C'}),S_(CT.n,'T D B C',828,1.25,-40,1085,{cy:1290,push:.03}),SAY(CT.o,{v:'PH N PA C'}),
 S_(CT.p,'PA C',395,1.45,620,1080,{cy:1390,push:0,sp:t=>RZ(t)}),S_(CT.q,'',545,1,0,0,{push:0}),S_(CT.r,'PH N PA C',545,1.0,2170,170,{cy:1345,push:.012,sp:t=>PB(t)}),S_(CT.s,'PA C',395,1.5,620,1120,{cy:1318,push:.02,sp:t=>RZ(t)}),
 S_(CT.u,'PA C PH N T',480,1.0,620,1200,{cy:1345,push:0,sp:t=>DUS(t)}),S_(CT.v,'C',560,3.0,620,1130,{cy:1500,push:.04,sp:t=>RZ(t)}),S_(CT.w,'B PA T D',467,1.12,-40,880,{cy:1448,push:.03}),
 S_(CT.x,'C PH N',545,1.0,2170,170,{cy:1345,push:.02,sp:t=>PB(t)}),S_(CT.x2,'C',560,2.7,620,1120,{cy:1430,push:.05,sp:t=>RZ(t)}),S_(CT.y,'PA T',517,1.44,-40,1040,{cy:1290,push:.03}),
 S_(CT.z,'T PH N B PA C',555,.72,-40,1500,{cy:1150,push:.015}),S_(CT.A,'PH N',535,1.44,1190,1290,{cy:1500,push:.03,sp:t=>PB(t)}),S_(CT.B,'T PH N B PA C',555,.72,-40,1500,{cy:1150,push:.01}),SQ(CT.C,{v:'N C'}),S_(CT.D,'B PA',95,1.32,620,535,{cy:1490,push:0})];
/* Pofi'nin düşüşü: kamera önce yerinde, sonra arkasından iner */
const YP=t=>{const u=clamp((t-OL.P0)/(OL.P1-OL.P0));return lerp(3220,-100,u*u*.62+u*.38)};
const DUS=t=>t<OL.P0+.12?2600:lerp(2600,-770,easeIO(clamp((t-OL.P0-.12)/.92)));
const cek=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-6)s=q;return s},BLKT=t=>cek(t).t;
const hd=id=>t=>!cek(t).v.includes(id);
const CAST={PA:{rig:'pofi',x:290,y:620,scale:.92,amp:'P',hidden:hd('PA')},PH:{rig:'pofi',x:400,y:1190,scale:1.05,amp:'H',hidden:hd('PH')},T:{rig:'pitir',x:822,y:620,scale:.98,amp:'T',hidden:hd('T')},B:{rig:'bidik',x:-75,y:620,scale:.98,amp:'B',hidden:hd('B')},
 D:{rig:'dog',x:250,scale:1.65,hidden:hd('D')},N:{rig:'dino',x:735,y:1190,scale:1.3,hidden:hd('N')},C:{rig:'cat',x:552,y:620,emo:'sleep',hidden:hd('C')}};
const CSC=1.5;
/* ---- yükseklikler: platform, düşüş, jölede yaylanma ---- */
const dus=(t,t0,t1,a,b)=>{const u=clamp((t-t0)/(t1-t0));return lerp(a,b,u*u*.8+u*.2)};
const jel=(t,t1,b,ph)=>{const T=t-t1;return b-74*Math.exp(-3.6*T)*Math.sin(10.5*T)+6*Math.sin(t*2.1+ph)*clamp(T/.8)};
const SALA=t=>ICI(t,[KR(CT.w)-1e-6,KR(CT.x)-1e-6])?-405:-24;
const YK={B:t=>t>=KR(CT.D)-1e-6||t<OL.B0?620:t<OL.B1?dus(t,OL.B0,OL.B1,620,-100):jel(t,OL.B1,-100,1),
 T:t=>t<OL.T0?620:t<OL.T1?dus(t,OL.T0,OL.T1,620,-70):jel(t,OL.T1,-70,2.4),
 PA:t=>t>=KR(CT.D)-1e-6?620:t<OL.P0?620+RZ(t):t<OL.P1?YP(t):jel(t,OL.P1,-100,.4),
 PH:t=>t<OL.H0?1190+PB(t):t<OL.H1?dus(t,OL.H0,OL.H1,1190+PB(t),-100):jel(t,OL.H1,-100,0),
 N:t=>1190+PB(t),C:t=>620+RZ(t),D:t=>SALA(t)+7*Math.sin(t*1.9)+(t>OL.B1?18*Math.exp(-3*(t-OL.B1))*Math.sin(9*(t-OL.B1)):0)};
const JOL=(id,t)=>({B:t>=OL.B1-.001&&t<KR(CT.D)-1e-6,T:t>=OL.T1-.001,PA:t>=OL.P1-.001&&t<KR(CT.D)-1e-6,PH:t>=OL.H1-.001&&t<KR(CT.D)-1e-6}[id]);/* jölede mi (ıslak) */
/* ---- kapaklar ---- */
const KPK=(t,t0)=>clamp((t-t0)/.09);
const TRP={B:t=>t>=KR(CT.D)-1e-6?0:t<OL.B1+99?KPK(t,OL.B0-.05):0,T:t=>KPK(t,OL.T0-.05),PA:t=>t>=KR(CT.D)-1e-6?0:KPK(t,OL.P0-.05),PH:t=>t>=KR(CT.D)-1e-6?0:KPK(t,OL.H0-.05)};
/* ---- Dino'nun kaldıracı: el [sol,sağ] ---- */
const CEK=[.42,25.1,41.34,54.46];
const LEV=t=>{let v=1;for(const c of CEK)if(t>=c-.16&&t<c+1.3)v=KF([[c-.16,1],[c-.06,1.06],[c+.07,.02,HZL],[c+.75,.02],[c+1.3,1]],t);return v};
const NEL=t=>{const s=DNA.dino.base*CAST.N.scale,w=track('N',t),u=LEV(t);return [w.x+(120+16*u)*s,w.y+(66+84*u)*s]};
const X=(t,x,o={})=>({t:KR(t)-.006,x,dur:.005,...o});
const EK='EK',PTA={m:'pointL',tg:'ASG',len:225};
const TL={
 B:[{t:0,emo:'happy',look:'CAM',H:'hips'},{t:.3,emo:'surprise',look:'ASG'},{t:.52,emo:'shock',H:'up',look:'ASG'},{t:.95,emo:'fear'},
  X(CT.b,-75,{emo:'anger',look:'CAM',H:'gesture'}),{t:2.1,look:'D',emo:'proud'},{t:2.6,look:'CAM',emo:'deadpan',H:'rest'},
  X(CT.c,-75,{look:'PH',emo:'deadpan',H:'rest'}),
  X(CT.l,130,{look:'T',emo:'mischief',H:'rest'}),{t:25.3,emo:'surprise',look:'T'},{t:25.75,emo:'excited',H:'up'},
  X(CT.n,552,{look:'T',emo:'happy',H:'rest'}),{t:28.2,look:'CAM',emo:'deadpan'},
  X(CT.w,135,{look:[620,2600],emo:'shock',H:'up'}),{t:43.98,look:[620,2600],H:'gesture',emo:'surprise'},{t:44.7,look:'PA',emo:'excited',H:'up'},
  X(CT.z,-10,{look:'T',emo:'curiosity',H:'rest'}),{t:50.7,look:'PH'},X(CT.B,-10,{look:'T',emo:'happy',H:'rest'}),{t:54.5,look:'PH',emo:'surprise',H:'up'},{t:55.25,emo:'excited'},
  X(CT.D,-75,{look:'PA',emo:'proud',H:'hips'}),{t:58.2,look:'CAM',emo:'proud',H:'gesture'},{t:58.95,emo:'happy',look:'CAM',H:'hips'}],
 PA:[{t:0,emo:'neutral',look:'B',H:'rest'},{t:.5,look:'B',emo:'surprise'},{t:.68,emo:'shock',H:'up',look:[-60,60]},
  X(CT.c,290,{look:'B',emo:'nervous',H:'rest'}),{t:4.2,look:'PH',emo:'nervous'},
  X(CT.d,290,{look:EK,emo:'curiosity',H:'rest'}),X(CT.e,290,{look:'PH',emo:'focus',H:'cup'}),{t:8.65,look:[420,900],emo:'focus'},{t:9.2,look:'CAM',emo:'curiosity'},{t:9.6,emo:'excited',H:'up',look:'PH',act:'hop'},
  X(CT.f,290,{look:EK,emo:'proud',H:'hips'}),{t:11.2,emo:'happy'},X(CT.g,290,{look:EK,emo:'curiosity',H:'rest'}),X(CT.i,290,{look:EK,emo:'awe',H:'rest'}),
  X(CT.j,290,{look:EK,emo:'curiosity',H:'rest'}),X(CT.k,290,{look:'PH',emo:'focus',H:'cup'}),{t:22.4,look:'T',emo:'suspicion'},{t:23.45,look:'T',emo:'surprise',H:'rest'},
  X(CT.l,290,{look:'T',emo:'nervous',H:'rest'}),{t:25.2,emo:'shock',look:'T',H:'up'},
  X(CT.m,290,{look:EK,emo:'curiosity',H:'rest'}),X(CT.o,290,{look:'PH',emo:'nervous',H:'rest'}),{t:29.6,look:[822,640],emo:'surprise'},{t:30.2,look:'PH',emo:'nervous'},{t:30.95,look:'PH',emo:'shock',H:'up'},
  X(CT.p,290,{look:[290,5000],emo:'shock',H:'up'}),{t:32.36,look:'CAM',emo:'fear',H:'rest'},{t:32.9,look:[290,5000],emo:'nervous'},
  X(CT.r,290,{look:EK,emo:'nervous',H:'rest'}),X(CT.s,290,{look:'CAM',emo:'focus',H:'cup'}),{t:38.2,look:[60,5600],emo:'confusion'},{t:38.75,look:'CAM',emo:'focus'},{t:39.24,emo:'excited',H:'up',look:'CAM',act:'hop'},{t:39.88,look:[400,6000],emo:'proud',H:{m:'point',tg:'YUK',len:215}},
  X(CT.u,290,{look:'PH',emo:'proud',H:'hips'}),{t:41.02,emo:'surprise',look:'PH'},{t:41.4,look:'ASG',emo:'shock',H:'up'},{t:42.5,emo:'fear'},
  X(CT.w,442,{look:'B',emo:'confusion',H:'rest'}),{t:44.5,look:[620,2600],emo:'surprise'},
  X(CT.y,350,{look:'CAM',emo:'deadpan',H:'shrug'}),{t:48.75,look:'T',emo:'confusion'},
  X(CT.z,1092,{look:'T',emo:'curiosity',H:'rest'}),{t:50.9,look:'PH',emo:'mischief'},X(CT.B,1092,{look:'T',emo:'happy',H:'rest'}),{t:54.5,look:'PH',emo:'surprise',H:'up'},{t:55.25,emo:'excited'},
  X(CT.D,290,{look:'B',emo:'suspicion',H:'rest'}),{t:58.6,look:'CAM',emo:'deadpan'},{t:59.1,look:'B',emo:'neutral'}],
 T:[{t:0,emo:'neutral',look:'PH'},X(CT.c,822,{look:'B',emo:'mischief',H:'rest'}),{t:4.3,look:'PH',emo:'excited'},
  X(CT.d,822,{look:EK,emo:'curiosity',H:'rest'}),X(CT.e,822,{look:'CAM',emo:'confusion',H:'cup'}),{t:9.0,look:'PA',emo:'curiosity'},{t:9.9,emo:'surprise'},
  X(CT.f,822,{look:EK,emo:'happy',H:'rest'}),X(CT.g,822,{look:EK,emo:'curiosity',H:'rest'}),
  X(CT.h,822,{look:'CAM',emo:'focus',H:'cup'}),{t:15.6,look:[1100,1300],emo:'confusion'},{t:16.2,look:'CAM',emo:'excited',act:'hop'},{t:16.62,emo:'excited',H:'up',look:'PH'},
  X(CT.i,822,{look:EK,emo:'proud',H:'hips'}),{t:19.0,emo:'excited',H:'up',act:'hop'},
  X(CT.j,822,{look:EK,emo:'happy',H:'rest'}),X(CT.k,822,{look:'CAM',emo:'mischief',H:'rest'}),{t:22.6,look:'PH',emo:'proud'},{t:23.36,emo:'proud',H:'hips',look:'PH',act:'hop'},
  X(CT.l,822,{look:'PH',emo:'proud',H:'hips'}),{t:24.95,emo:'surprise'},{t:25.18,look:'ASG',emo:'shock',H:'up'},{t:25.8,emo:'fear'},
  X(CT.n,822,{look:'CAM',emo:'excited',H:'up'}),{t:28.05,look:'D',emo:'happy',H:'rest'},
  X(CT.u,705,{look:'PA',emo:'shock',H:'up'}),
  X(CT.w,770,{look:'B',emo:'surprise',H:'rest'}),{t:44.4,look:[620,2600],emo:'curiosity'},
  X(CT.y,700,{look:'PA',emo:'happy',H:'rest'}),{t:49.1,look:'CAM',emo:'mischief'},
  X(CT.z,790,{look:'PH',emo:'mischief',H:'rest'}),{t:50.2,look:'CAM'},{t:51.2,look:'PH',emo:'curiosity'},
  X(CT.B,790,{look:'PH',emo:'excited',H:'up'}),{t:54.3,H:{m:'pointL',tg:'PH',len:215},emo:'happy',look:'PH'},{t:55.2,emo:'excited',H:'up'}],
 PH:[{t:0,emo:'happy',look:'CAM'},X(CT.c,400,{look:'CAM',emo:'proud',H:PTA}),{t:4.6,look:'CAM',emo:'mischief'},
  X(CT.d,400,{look:EK,emo:'happy',H:{m:'pointL',tg:'EKH',len:225}}),{t:6.0,look:'CAM',emo:'curiosity'},{t:7.0,H:'hips',look:'ROW'},
  X(CT.e,400,{look:'ROW',emo:'curiosity',H:'hips'}),{t:9.7,emo:'surprise'},
  X(CT.f,400,{look:'PA',emo:'excited',H:'up'}),{t:10.9,look:EK,emo:'happy',H:{m:'pointL',tg:'EKH',len:225}},
  X(CT.g,400,{look:'CAM',emo:'curiosity',H:'rest'}),{t:12.6,look:EK},{t:13.6,look:'CAM',H:{m:'pointL',tg:'EKH',len:225}},
  X(CT.i,400,{look:'T',emo:'excited',H:'up'}),{t:18.2,look:EK,emo:'proud',H:{m:'pointL',tg:'EKH',len:225}},{t:19.6,look:'CAM',emo:'happy'},
  X(CT.j,400,{look:'CAM',emo:'mischief',H:'rest'}),X(CT.k,400,{look:'ROW',emo:'curiosity',H:'hips'}),{t:23.5,look:'T',emo:'mischief'},
  X(CT.l,400,{look:'T',emo:'proud',H:'hips',act:'shakeNo'}),{t:25.5,look:'T',emo:'happy',H:'hips'},
  X(CT.m,400,{look:EK,emo:'happy',H:{m:'pointL',tg:'EKH',len:225}}),{t:26.7,look:'CAM'},
  X(CT.o,400,{look:'PA',emo:'mischief',H:{m:'pointL',tg:'PA',len:225}}),{t:30.62,look:'YUK',emo:'excited',H:'up',act:'hop'},
  X(CT.r,400,{look:'CAM',emo:'mischief',H:'rest'}),{t:34.9,look:EK,emo:'curiosity',H:{m:'pointL',tg:'EKH',len:225}},{t:35.9,look:'CAM'},{t:37.0,look:'PA',H:'hips'},
  X(CT.u,400,{look:'PA',emo:'shock',H:'up',act:'recoil'}),{t:41.2,look:'N',emo:'anger',H:'hips'},{t:41.6,look:'PA',emo:'mischief'},
  X(CT.x,400,{look:'C',emo:'shock',H:{m:'pointL',tg:'C',len:225}}),{t:46.0,look:'CAM',emo:'excited',H:'up'},
  X(CT.z,400,{look:'T',emo:'proud',H:'hips'}),{t:51.4,look:'T',emo:'curiosity'},
  X(CT.A,400,{look:'CAM',emo:'proud',H:'wave2'}),{t:53.2,emo:'happy',H:'wave2'},
  X(CT.B,400,{look:'CAM',emo:'proud',H:'hips'}),{t:54.35,look:'N',emo:'surprise'},{t:54.56,emo:'shock',H:'up',look:'ASG'},{t:55.3,emo:'disappointed',look:'CAM',H:'rest'}],
 D:[{t:0,emo:'excited'},X(CT.b,262,{look:'B',emo:'excited'}),{t:2.4,look:'CAM',emo:'happy'},{t:2.8,look:'B'},X(CT.c,560,{look:'PH',emo:'happy'}),X(CT.l,480,{look:'T',emo:'happy'}),{t:25.2,emo:'surprise',look:'T'},{t:25.8,emo:'excited'},X(CT.n,1085,{look:'T',emo:'excited'}),{t:28.4,look:'CAM'},X(CT.w,640,{look:'CAM',emo:'excited'}),{t:44.3,look:'PA'}],
 N:[{t:0,emo:'happy',look:'PH'},{t:3.3,look:'CAM'},{t:5.2,look:'PH'},{t:6.2,look:'CAM'},{t:9.7,look:'ROW',emo:'excited'},{t:11.8,look:'CAM',emo:'happy'},{t:17.5,emo:'excited',look:EK},{t:20.5,look:'PH',emo:'happy'},{t:23.4,look:'T'},{t:24.7,look:'PH',emo:'happy'},{t:25.05,look:'T',emo:'excited'},{t:26,look:EK,emo:'happy'},{t:28.9,look:'PA'},{t:30.7,look:'CAM',emo:'excited'},{t:34,look:'PH',emo:'happy'},{t:40.8,look:'PH'},{t:41.2,look:'PA',emo:'excited'},{t:45.2,look:'C',emo:'excited'},{t:49.5,look:'CAM',emo:'happy'},{t:51.3,look:'PH'},{t:52.6,look:'PH'},{t:53.0,look:'CAM',emo:'excited'},{t:53.6,look:'T'},{t:54.4,look:'PH',emo:'excited'},{t:55.75,look:EK,emo:'happy'}],
 C:[{t:0,emo:'sleep'}]};
const OBJ={get EK(){return [545,1900+PB(TNOW)]},get EKH(){return [60,1750+PB(TNOW)]},get ROW(){return [560,640]},get ASG(){const t=TNOW;return [t<30?0:t<50?300:400,-200]},ASG2:[822,700],get YUK(){return [560,6000]},UCU:[1,1]};
/* ---- el tutuşları: mikrofon ---- */
const tw=(id,h,a,b,w,o={})=>({id,h,a:a?KR(a)-1e-4:-1,b:KR(b)-1e-4,w,max:330,...o});
const HM=t=>{const p=track('PH',t);return [p.x+150,p.y+150+5*Math.sin(t*5)]},TM=t=>{const p=track('T',t);return [p.x+118,p.y+96+4*Math.sin(t*6)]};
const mk=()=>`<g transform="translate(0 -8) rotate(-14)">${YRS.mik()}</g>`;
const SPKH=[[CT.c,CT.p],[CT.r,CT.s],[CT.u,CT.v],[CT.x,CT.x2]];
const USTA={size:34,obj:()=>[0,0,0],holds:[],points:[],noBlink:[[0,1.5],[25,26],[41,43],[54.4,56],[57.5,59.5]],tut:[...SPKH.map(q=>tw('PH',1,q[0],q[1],HM,{g:mk})),tw('T',1,CT.z,CT.A,TM,{g:mk}),tw('T',1,CT.B,CT.C,TM,{g:mk})]};
/* ---- EKRAN içeriği ---- */
const pk=(t,a)=>{const u=clamp((t-a)/.22);return u<=0?0:back(u)};
const ESC=[[0,t=>LOGO(t)],[CT.d,t=>YRS.ahtapot(t,{b:[pk(t,6.95),pk(t,7.42)],u:clamp((t-10.34)/.75)})],[11.8,t=>YRS.gezegen(t,{b:[pk(t,13.62),pk(t,14.3)],d:clamp((t-17.6)/2.1)})],[20.42,t=>YRS.balina(t,{b:pk(t,20.7),u:clamp((t-26.0)/.9)})],[33,t=>YRS.bilmece(t,{b:[pk(t,34.95),pk(t,35.66)]})],[CT.x,t=>YRS.kazanan(t,KEDI(),pk(t,45.3))],[CT.z,t=>YRS.penguen(t,{f:0,s:0,b:1,ucar:ICI(t,[CT.A,CT.B])})],[CT.C,t=>YRS.penguen(t,{f:clamp((t-55.8)/1.05),s:t>=56.94?clamp((t-56.94)/.62):0})]].map(q=>[KR(q[0]),q[1]]);
const EKR=t=>{let i=0;ESC.forEach((q,k)=>{if(t>=q[0]-1e-6)i=k});const u=(t-ESC[i][0])/.24;if(u<1&&(i===2||i===3)){const e=easeIO(clamp(u));return `<g transform="translate(0 ${-530*e})">${ESC[i-1][1](t)}</g><g transform="translate(0 ${530*(1-e)})">${ESC[i][1](t)}</g>`}return ESC[i][1](t)};
const LOGO=t=>`<rect width="860" height="530" fill="url(#yGc)"/>${[...Array(18)].map((_,i)=>{const a=i*PI/9+t*.3;return `<path d="M430 265 L${430+Math.cos(a)*700} ${265+Math.sin(a)*700} L${430+Math.cos(a+.17)*700} ${265+Math.sin(a+.17)*700}Z" fill="#FFF" opacity=".08"/>`}).join('')}<g text-anchor="middle" fill="#FFE05A" stroke="${INK}" stroke-width="20" paint-order="stroke" stroke-linejoin="round"><text x="430" y="168" font-size="84" fill="#FFF">YANLIŞ BİLEN</text><text x="430" y="310" font-size="138" fill="#FF7FA0">JÖLEYE</text><text x="430" y="456" font-size="138">DÜŞER!</text></g>`;
let _kd=null;const KEDI=()=>{if(!_kd){const g=$('catHead').cloneNode(true);const c=g.querySelector('#crown');c.style.display='';c.removeAttribute('transform');for(const q of ['cEyeL','cEyeR']){const e=g.querySelector('#'+q);e.querySelector('.eo').style.display='none';e.querySelector('.eh').style.display='none';e.querySelector('.ec').style.display='';e.removeAttribute('transform');e.style.display=''}g.removeAttribute('transform');const m=g.querySelector('#cMouth');for(const q of ['.mo','.my','.mt'])m.querySelector(q).style.display='none';m.querySelector('.mw').style.display='';_kd=g.outerHTML.replace(/ id="[^"]*"/g,'')}return _kd};
/* ---- platformlar ---- */
const PLT=t=>{const son=t>=KR(CT.D)-1e-6,r=RZ(t),d=c=>c?'#8FF07A':'#FFF3B0';return [
 {id:'B',ad:'B',no:1,x:-75,a:620,hw:140,k:TRP.B(t),isik:t<1.5?'#FF5A5A':'#FFF3B0'},
 {id:'PA',ad:'PA',no:2,x:290,a:620+r,hw:165,k:TRP.PA(t),isik:ICI(t,[10.2,11.9])?'#8FF07A':t>40.7&&t<43?'#FF5A5A':'#FFF3B0'},
 {id:'C',ad:'C',no:3,x:562,a:620+r,hw:94,k:0,dugme:52,pl:-38,bas:BAS(t),isik:t>43.2&&t<48.1?'#8FF07A':'#FFF3B0'},
 {id:'T',ad:'T',no:4,x:822,a:620,hw:150,k:TRP.T(t),isik:ICI(t,[17.4,20.5])?'#8FF07A':ICI(t,[24.5,26])?'#FF5A5A':'#FFF3B0'}]};
/* Mırmır'ın sarkan patisi ve düğme */
const BAS=t=>t<OL.PATI?0:clamp((t-OL.PATI)/.05);
const PATI=t=>{const w=track('C',t),x=w.x+62,y=w.y+22,u=t<OL.PATI-.16?0:t<KR(CT.z)?KF([[OL.PATI-.16,0],[OL.PATI,1,HZL],[OL.PATI+.12,.9],[OL.PATI+.22,1]],t):1,s=(1-u)*3*Math.sin(t*2.2);const ex=lerp(x+15,614,u)+s,ea=lerp(w.y-6,w.y-32,u);
 const d=`M${x-22} ${Yw(y)} Q${lerp(x+16,x+4,u)} ${Yw(y+lerp(10,14,u))} ${ex} ${Yw(ea)}`;return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="37" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#AEB5C4" stroke-width="24" stroke-linecap="round"/><ellipse cx="${ex}" cy="${Yw(ea)+2}" rx="20" ry="16" fill="#FFF" stroke="${INK}" stroke-width="7"/><path d="M${ex-6} ${Yw(ea)+8} v7 M${ex+6} ${Yw(ea)+8} v7" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`};
const kon=(t,t0,n,x0,x1,a,v=700)=>{const T=t-t0;if(T<0||T>2.6)return '';let h='';for(let i=0;i<n;i++){const x=lerp(x0,x1,RND2(i+3))+40*Math.sin(T*3+i),q=a+RND2(i+50)*380-v*.55*T*(.6+.6*RND2(i+9)),r=T*320*(i%2?1:-1)+i*40;h+=`<g transform="translate(${x} ${Yw(q)}) rotate(${r}) scale(1 ${Math.cos(T*9+i)})"><rect x="-13" y="-9" width="26" height="18" rx="4" fill="${['#FFD25A','#FF6B9A','#5CC8F2','#8BE07A','#B08CFF'][i%5]}" stroke="${INK}" stroke-width="4.5"/></g>`}return h};
/* jöledeki kişinin ve salın olduğu yere süs konmaz (yarım çilek görünmesin) */
const ORT=t=>cek(t).v.filter(id=>'B PA T PH D'.split(' ').includes(id)).map(id=>{const w=track(id,t);return id==='D'?[w.x,205,SALA(t)-130,SALA(t)+130]:[w.x,JW[id]+64,-250,60]});
const DLG=t=>{let q=0;for(const a of [OL.B1,OL.T1,OL.P1,OL.H1])if(t>a)q=Math.max(q,Math.exp(-(t-a)*3.4));return q};
const JW={B:128,PA:164,T:152,PH:196};
const zzz=t=>{if(!cek(t).v.includes('C'))return '';const w=track('C',t);let h='';for(let i=0;i<3;i++){const u=(t*.42+i/3)%1;h+=`<text transform="translate(${w.x+58+u*46+7*Math.sin(u*7)} ${Yw(w.y+150+u*105)}) rotate(${-8+i*8}) scale(${.45+.65*u})" font-size="52" text-anchor="middle" fill="#FFF" stroke="${INK}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" opacity="${Math.min(1,Math.sin(u*PI)*2.2)}">z</text>`}return h};
const mir=(t,x,a,t0)=>{let h='';for(let i=0;i<3;i++){const u=((t-t0)*.62+i/3)%1;if(t-t0-i*.3<0)continue;h+=`<text transform="translate(${x+u*34*(i%2?1:.4)} ${Yw(a+u*150)}) rotate(${-10+i*9}) scale(${.7+.5*u})" font-size="46" text-anchor="middle" fill="#FF9BC4" stroke="${INK}" stroke-width="11" paint-order="stroke" stroke-linejoin="round" opacity="${Math.min(1,Math.sin(u*PI)*2)}">mır</text>`}return h};
/* ---- tepeden bakış: jöle havuzu çok aşağıda ---- */
const TEPE=t=>{const T=t-CT.q,s=1-.10*T,R0=330*s,j=(x,y,c,e)=>`<g transform="translate(${540+x*s} ${930+y*s}) scale(${s})"><circle r="34" fill="${c}" stroke="${INK}" stroke-width="7"/>${e}</g>`;const g=(x)=>`<circle cx="${x}" cy="-4" r="8" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="-5" r="3" fill="${INK}"/>`;let h=`<rect width="1080" height="1920" fill="#8FD98A"/>`;for(let i=0;i<9;i++)h+=`<ellipse cx="${RND2(i)*1080}" cy="${RND2(i+20)*1920}" rx="${120+RND2(i+3)*120}" ry="${90+RND2(i+7)*80}" fill="#7CCB78"/>`;
 h+=`<circle cx="540" cy="930" r="${R0*1.62}" fill="#A08BFA" stroke="${INK}" stroke-width="10"/><circle cx="540" cy="930" r="${R0*1.42}" fill="none" stroke="#C9BCFF" stroke-width="16" stroke-dasharray="16 22"/><circle cx="540" cy="930" r="${R0*1.24}" fill="none" stroke="#FFE39A" stroke-width="18" stroke-dasharray="14 26"/><circle cx="540" cy="930" r="${R0*1.1}" fill="#FFF3DC" stroke="${INK}" stroke-width="9"/><circle cx="540" cy="930" r="${R0*.98}" fill="#FF4A78" stroke="${INK}" stroke-width="7"/><path d="M${540-R0*.7} ${930-R0*.45} q60 -90 170 -110" fill="none" stroke="#FFF" stroke-width="16" stroke-linecap="round" opacity=".7"/>`;
 h+=j(-120,40,'#B68CF2',g(-12)+g(12))+j(110,-70,'#FF9EC4',g(0))+j(60,130,'#F0BE78','<ellipse rx="20" ry="16" fill="#FFC83A" stroke="#1B1B1F" stroke-width="5"/>');
 for(const [x,y,k,o] of [[140,420,1.5,.92],[960,1330,1.8,.92],[170,1560,1.4,.9],[930,360,1.2,.85]])h+=`<g transform="translate(${540+(x-540)*(1+.35*T)} ${930+(y-930)*(1+.35*T)})">${YRS.bulut(0,1500,k,o)}</g>`;h+=`<ellipse cx="540" cy="1990" rx="640" ry="300" fill="#D8920E" stroke="${INK}" stroke-width="14"/><ellipse cx="540" cy="1984" rx="600" ry="262" fill="#FFC93C" stroke="${INK}" stroke-width="9"/><ellipse cx="540" cy="2010" rx="420" ry="200" fill="#E9A91E"/>`;return h};
/* Pofi'nin düşünce balonu: önce "?", bulunca uyuyan Hoppo Dayı (çok uyuyor + horluyor) */
const dusun=t=>{const k=pk(t,37.9)*(t>40.6?clamp((40.74-t)/.14):1);if(k<=0)return '';const b=t>=39.28,q=b?1+.12*Math.exp(-(t-39.28)*7)*Math.sin((t-39.28)*26):1;const top=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF" stroke="${INK}" stroke-width="9"/>`;
 return top(470,596,14*k)+top(500,556,21*k)+`<g transform="translate(566 330) scale(${k*q})"><path d="M-190 96 Q-268 92 -262 14 Q-262 -50 -200 -60 Q-196 -150 -96 -148 Q-46 -206 30 -178 Q110 -204 152 -140 Q236 -138 240 -56 Q292 -20 262 50 Q246 112 170 104 Q120 164 40 132 Q-40 176 -96 130 Q-150 150 -190 96Z" fill="#FFF" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${b?YRS.uykucu(t):`<text y="66" font-size="190" text-anchor="middle" fill="#FFC83A" stroke="${INK}" stroke-width="22" paint-order="stroke" stroke-linejoin="round" transform="rotate(${7*Math.sin(t*4)})">?</text>`}</g>`};
/* ---- SAHNE ---- */
const SCENE={
 room:t=>{const k=cek(t);return k.t<CT.p-.01||k.t>CT.v+.01&&k.t<CT.x-.01||k.t>CT.y-.05||k.t===KR(CT.u)?YRS.havuz(t,DLG(t),ORT(t)):''},
 back:t=>{let h='';const sh=cek(t),s=sh.t,bulutta=ICI(t,[KR(CT.q)-1e-6,KR(CT.w)-1e-6],[KR(CT.x)-1e-6,KR(CT.y)-1e-6]);
  for(const p of PLT(t)){if(bulutta&&(p.id==='B'||p.id==='T')&&s!==KR(CT.u))continue;const q=YRS.plat(p,t);h+=q.ar+q.on}
  const krs=s>=.1&&!ICI(t,[KR(CT.b)-1e-6,KR(CT.c)-1e-6],[KR(CT.h)-1e-6,KR(CT.i)-1e-6],[KR(CT.n)-1e-6,KR(CT.o)-1e-6],[KR(CT.s)-1e-6,KR(CT.u)-1e-6],[KR(CT.v)-1e-6,KR(CT.x)-1e-6],[KR(CT.x2)-1e-6,KR(CT.z)-1e-6])&&s<KR(CT.D)-1e-6;
  if(krs){const b=PB(t);h+=YRS.ekran(t,1640+b,EKR(t),ICI(t,[10.2,11.8],[17.5,20.42])?'#7EDB6B':ICI(t,[24.5,25.95])?'#FF6B6B':'#FFC83A');const q=YRS.kursu(t,{a:1190+b,k:TRP.PH(t)});h+=q.ar+q.on;h+=YRS.kol(852,1190+b,NEL(t))}
  if(sh.v.includes('D')){const w=track('D',t);h+=YRS.sal(w.x,w.y+6,t)}
  for(const id of ['B','PA','T','PH'])if(sh.v.includes(id)&&JOL(id,t))h+=YRS.halkaJ(track(id,t).x,JW[id],t);
  if(t<CT.b)h+=YRS.sicArka(t,OL.B1,-75,1.05);if(ICI(t,[CT.l,CT.m]))h+=YRS.sicArka(t,OL.T1,822,1.05);if(ICI(t,[CT.u,CT.v]))h+=YRS.sicArka(t,OL.P1,290,1.15);if(ICI(t,[CT.B,CT.C]))h+=YRS.sicArka(t,OL.H1,400,1.3);
  if(ICI(t,[CT.x,CT.x2]))h+=kon(t,45.3,46,20,1070,1500+PB(t),620);if(ICI(t,[CT.x2,CT.y]))h+=kon(t,46.76,40,370,750,820+RZ(t),420);
  return h},
 props:t=>{let h='';const sh=cek(t),q=DLG(t);
  /* düşen kişinin önünden geçen tabla kenarı */
  for(const [id,a] of [['B',620],['T',620],['PA',620+RZ(t)]])if(sh.v.includes(id)&&!JOL(id,t)){const y=track(id,t).y;if(y<a-2&&y>a-420){const p=PLT(t).find(z=>z.id===id);h+=YRS.plat(p,t).on}}
  if(sh.v.includes('PH')&&!JOL('PH',t)){const y=track('PH',t).y,a=1190+PB(t);if(y<a-2&&y>a-460)h+=YRS.kursu(t,{a,k:1}).on}
  if(sh.v.includes('C'))h+=PATI(t);
  for(const id of ['B','PA','T','PH'])if(sh.v.includes(id)&&JOL(id,t)){const w=track(id,t);h+=YRS.yama(w.x,JW[id],t,-40,q,lerp(165,84,clamp((t-({B:OL.B1,T:OL.T1,PA:OL.P1,PH:OL.H1})[id]-.7)/.5)))}
  return `<g transform="${LTf(t)}">${h}</g>`+TUTCIZ(t)},
 fx:t=>{let h='';const s=BLKT(t);
  if(t<CT.b)h+=YRS.sicrama(t,OL.B1,-75,1.05);if(ICI(t,[CT.b,2.3]))h+=YRS.sicrama(t,OL.B1+.2,-75,.7);
  if(ICI(t,[CT.l,CT.m]))h+=YRS.sicrama(t,OL.T1,822,1.05,.4);if(ICI(t,[CT.u,CT.v]))h+=YRS.sicrama(t,OL.P1,290,1.15,.4);if(ICI(t,[CT.B,CT.C]))h+=YRS.sicrama(t,OL.H1,400,1.3,.2);
  /* düşüş çizgileri */
  for(const [id,a,b,w] of [['B',OL.B0,OL.B1,80],['T',OL.T0,OL.T1,100],['PA',OL.P0+.1,OL.P1,120],['PH',OL.H0,OL.H1,130]])if(ICI(t,[a+.08,b])&&cek(t).v.includes(id)){const p=track(id,t);for(let i=-1;i<2;i++)h+=`<path d="M${p.x+i*w} ${Yw(p.y+400+Math.abs(i)*-60)} V${Yw(p.y+560)}" stroke="#FFF" stroke-width="13" stroke-linecap="round" opacity=".85"/>`}
  if(ICI(t,[CT.a,1.5]))h+=yazi(t,OL.B1+.03,.34,262,330,'ŞLAP!',84,'#FFE05A',-8);
  if(ICI(t,[CT.l,CT.m]))h+=yazi(t,OL.T1+.03,.17,600,440,'ŞLAP!',78,'#FFE05A',-8);
  if(ICI(t,[CT.u,CT.v]))h+=yazi(t,OL.P1+.02,.45,560,470,'ŞLAAAP!',88,'#FFE05A',-8);
  if(ICI(t,[CT.B,CT.C]))h+=yazi(t,OL.H1+.03,.5,330,540,'ŞLAAAP!',104,'#FFE05A',-6);
  if(ICI(t,[CT.v,CT.w]))h+=yazi(t,OL.PATI+.02,.46,540,470+RZ(t),'BİİP!',40,'#FFE05A',7);
  if(ICI(t,[CT.s,CT.u]))h+=mir(t,640,800+RZ(t),37.7);if(ICI(t,[CT.r,CT.s]))h+=mir(t,650,760+RZ(t),35.62);if(!ICI(t,[CT.s,CT.u],[35.62,CT.s],[CT.v,CT.v+.6],[CT.z,CT.C]))h+=zzz(t);
  if(ICI(t,[CT.x2,CT.y]))h+=[0,1,2,3,4].map(i=>`<path transform="translate(${560+Math.cos(i*1.257+t*1.5)*150} ${Yw(740+RZ(t)+Math.sin(i*1.257+t*1.5)*130)}) scale(${.55+.18*Math.sin(t*6+i)}) rotate(${t*60+i*30})" d="M0 -30 L8.8 -9.3 L31 -9.3 L13.3 4.8 L19.4 26 L0 13.2 L-19.4 26 L-13.3 4.8 L-31 -9.3 L-8.8 -9.3Z" fill="#FFE05A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`).join('');
  if(ICI(t,[OL.RISE,CT.r])&&s<CT.q-.01){for(let i=0;i<7;i++){const u=(t*2.6+i/7)%1,x=[60,86,118,476,690,722,752][i];h+=`<path d="M${x} ${Yw(1500+RZ(t)-u*1500)} v90" stroke="#FFF" stroke-width="9" stroke-linecap="round" opacity="${.55*clamp((t-OL.RISE)*4)*clamp((33.5-t)*4)}"/>`}}
  return `<g transform="${LTf(t)}">${h}</g>`},
 screen:(T,t)=>{let h='';if(ICI(t,[KR(CT.q)-1e-6,KR(CT.r)-1e-6]))return TEPE(t);
  const u=(a)=>pk(t,a),K2=YRS.kart;
  if(ICI(t,[KR(CT.e)-1e-6,KR(CT.f)-1e-6])){const d=t>9.76;h+=K2(222,1470,YRS.kalp(0,0,1.15),'1','#4FB6F2',d?.86:u(8.06),-2)+K2(858,1470,[-74,0,74].map(x=>YRS.kalp(x,0,.86)).join(''),'3',d?'#23A455':'#FF7A6B',d?1.08+.03*Math.sin(t*14):u(8.14),2)+YRS.sayac(t,8.06,.54)}
  if(ICI(t,[KR(CT.h)-1e-6,KR(CT.i)-1e-6])){const d=t>16.72;h+=K2(222,1470,`<g>${YRS.dunya(52)}</g>`,'DÜNYA','#4FB6F2',d?.86:u(15.02),-2)+K2(858,1470,YRS.jupiter(t,56),'JÜPİTER',d?'#23A455':'#E8934A',d?1.08+.03*Math.sin(t*14):u(15.1),2)+YRS.sayac(t,15.04,.54)}
  if(ICI(t,[KR(CT.k)-1e-6,KR(CT.l)-1e-6])){const d=t>23.46,m=`<g transform="translate(-12 6)">${YRS.bal(t,.34)}</g>`;h+=K2(222,1470,m,'BALIK','#4FB6F2',d?1.06:u(21.8),-2)+K2(858,1470,`${m}<path d="M-92 40 L92 -40" stroke="#E8323C" stroke-width="16" stroke-linecap="round"/>`,'DEĞİL','#8E6BF0',d?.9:u(21.88),2)+YRS.sayac(t,21.82,.52)}
  if(ICI(t,[KR(CT.s)-1e-6,KR(CT.u)-1e-6]))h+=dusun(t)+YRS.sayac(t,37.66,.54,540,1440);
  return h},
 overlay:(T,t)=>{let h='';const dg=(a,b,x,y,ok,s=1)=>{if(!ICI(t,[a,b]))return '';const k=back(clamp((t-a)/.18))*(t>b-.1?(b-t)/.1:1);return `<g transform="translate(${x} ${y}) scale(${Math.max(.001,k*s)})"><circle r="92" fill="${ok?'#23A455':'#E8323C'}" stroke="${INK}" stroke-width="13"/><path d="${ok?'M-42 4 L-12 36 L46 -34':'M-34 -34 L34 34 M34 -34 L-34 34'}" fill="none" stroke="#FFF" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></g>`};
  h+=dg(0,.62,540,190,0);if(t<.12)h=h.replace(/scale\([^)]*\)/,'scale(1)');h+=dg(10.26,11.1,930,300,1)+dg(17.56,18.4,930,300,1)+dg(24.58,25.4,890,676,0)+dg(40.86,41.5,486,770,0)+dg(53.72,54.5,602,560,0,.74);if(t>59.36)h+=dg(59.36,99,540,190,0);return h},
 shakes:[[OL.B1,10],[OL.T1,10],[31.36,7],[OL.P1,18],[OL.PATI,6],[OL.H1,20]],
 qaAllow:(t,id,k)=>k==='kesik'&&false};

/* YEŞİL ALARM — PART 1. Mırmır şişeyi iter → Pofi yakalar → Fıstık'ın kuyruğu kavanozu devirir (yeşil damla Pofi'nin eline!) → alarm, Dino kapıya sıkışır → Hoppo zombi → koridor, ışınlar → kontrol odası → "virüs bu odada" → Pofi */
const PAT0=.4,DUS=1.28,YAK=1.84,KUY=3.98,DEV=4.12,KIR=4.62,DAM=5.0,KAP=7.55,HYL=13.55,HZB=17.45,SAR=22.95,KAC=24.62,KPN=25.72,ISN=31.2,BAS=38.95,KPT=39.12,GST=52.35,GOZ=56.15,YZI=57.0;
const KR=t=>Math.ceil(t*60-1e-6)/60;/* kesmeler kare ızgarasında */
const S_=(t,v,x,z,gs,push=.02)=>({t:KR(t),v:v?v.split(' '):[],shot:'two',on:['PA'],tr:t?'cut':undefined,fix:{x,z,gs,push}});
const SHOTS=[S_(0,'PA T PH C',650,1.0,1545,.03),S_(2.05,'PA T',700,1.36,1610,.03),S_(3.82,'PA D',900,1.02,1540,0),S_(5.12,'',540,1.75,2400,.05),S_(7.28,'N T',1150,1.3,1600,.03),S_(9.42,'B T',560,1.12,1500,.03),S_(12.0,'PH',540,1.5,1640,.03),S_(15.42,'T PH',590,1.24,1570,.03),S_(18.42,'T PH',570,1.24,1570,.05),S_(21.72,'B',540,1.02,1500,.02),
 S_(24.42,'PA T B D N C',1010,.92,1500,.02),S_(25.92,'PA T B D N C',610,.8,1470,.02),S_(29.55,'PA T B D N C',610,.86,1490,0),S_(32.85,'B T PA',560,1.12,1500,.03),S_(34.62,'PH',540,1.0,1520,.1),S_(37.42,'PA B',620,.95,1520,.02),S_(39.42,'PA T B D N C',560,.88,1480,.03),S_(42.68,'',600,1.38,2150,.05),
 S_(44.78,'T N D C',560,1.12,1510,.03),S_(47.78,'B T',540,1.22,1540,.03),S_(50.52,'PA',560,1.5,1640,.04),S_(53.55,'T B N D',540,.98,1500,.05),S_(55.35,'PA',560,1.62,1660,.12)];
const cek=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-6)s=q;return s};
const ICI=(t,...W)=>W.some(a=>t>=a[0]&&t<a[1]);
const KOR=t=>ICI(t,[25.92,37.42]),ODA=t=>t>=37.42;
const KAY=t=>KF([[25.92,0],[30.75,4600,LIN],[31.05,4780,YVS],[32.85,4780],[60,4780]],t);
const KOS=t=>ICI(t,[25.92,30.95]);
/* yeşerme 0..1 */
const ZH=t=>KF([[HYL,0],[HYL+.5,.35],[HZB,.45],[HZB+.75,1]],t),ZHE=t=>KF([[HYL,0],[HYL+.35,1]],t);
const ZPE=t=>KF([[7,0],[7.5,1]],t),ZPG=t=>KF([[GOZ+.3,0],[58.6,1]],t);
const GEC=t=>({D:KAC+.25,T:KAC+.42,PA:KAC+.6,B:KAC+.75,C:KAC+.35,N:KAC+.98});/* kapıdan geçiş */
const hd=id=>t=>!cek(t).v.includes(id)||ICI(t,[GEC()[id],25.92]);
const CAST={PA:{rig:'pofi',x:1010,scale:.92,amp:'P',hidden:hd('PA')},PH:{rig:'pofi',x:300,scale:1,amp:'H',hidden:hd('PH')},T:{rig:'pitir',x:600,scale:.98,amp:'T',hidden:hd('T')},B:{rig:'bidik',x:-400,y:0,scale:.98,amp:'B',hidden:hd('B')},
 D:{rig:'dog',x:1000,y:250,get scale(){return TNOW<5.2?1.75:1.55},hidden:hd('D')},N:{rig:'dino',x:1330,y:-20,get scale(){return TNOW<9.4?2.05:TNOW<25.9?1.7:1.35},hidden:hd('N')},C:{rig:'cat',x:655,y:560,hidden:hd('C')}};
const CSC=t=>t<3?1.5:1.55;
const KAHR={C:()=>-1};
const SY=t=>{/* küçük şişe: [x,yük,açı] */if(t<DUS){const u=clamp((t-PAT0)/(DUS-PAT0));return [752+u*38,618+0*u,t<PAT0?Math.sin(t*22)*3:Math.sin(t*20)*5+u*u*42]}if(t<YAK){const u=(t-DUS)/(YAK-DUS);return [lerp(790,846,u),lerp(618,330,u*u),42+u*318]}const w=track('PA',t);return [w.x+(t<2.05?6:0),t<2.05?lerp(330,360,clamp((t-YAK)/.2)):395+Math.sin(t*3)*5,360+Math.sin(t*4)*4]};
const KV=t=>{/* kavanoz: [x,yük,açı] */if(t<DEV-.14)return [1075,250,0];if(t<DEV)return [1075-22*((t-DEV+.14)/.14),250,-5*(t-DEV+.14)/.14];if(t<KIR){const u=(t-DEV)/(KIR-DEV);return [lerp(1053,905,YVS(u)),lerp(250,40,u*u),lerp(-5,-96,u)]}return null};
const OBJ={get SIS(){const s=SY(TNOW);return [s[0],s[1]]},get KAV(){const k=KV(TNOW);return k?[k[0],k[1]+130]:[905,60]},AYL:[540,900],KPI:[1330,350],HOL:[560,640],DGR:[-500,300],SAG:[1900,300],SOL:[-900,300],ISI:[1500,320],get ELH(){return TNOW<15.4?[765,345]:[965,350]},OKP:[770,420],DUG:[405,350],ODA:[500,1190],ELP:[800,360],YER:[700,0],UST:[600,1200],get PEL(){return [TNOW<5?700:420,120]}};
const X=(t,x,o={})=>({t:KR(t)-.006,x,dur:.005,...o});
const TL={
 PA:[{t:0,emo:'surprise',look:'SIS'},{t:.35,emo:'fear',H:'up'},{t:DUS-.1,act:'windup'},{t:DUS+.05,x:846,dur:.48,move:'hop',emo:'surprise'},X(2.05,840,{emo:'proud',look:'SIS'}),{t:2.35,look:'CAM',emo:'excited'},{t:3.2,look:'T',emo:'proud'},X(3.82,620,{look:'T',emo:'happy',H:'rest'}),{t:KUY,look:'KAV',emo:'surprise'},{t:DEV+.05,emo:'shock',H:{m:'point',tg:'KAV',len:190}},{t:KIR,act:'flinch',emo:'fear',H:'up'},{t:DAM,emo:'nervous',look:'PEL'},
  X(24.42,850,{look:'KPI',emo:'fear',H:'pointR'}),{t:KAC,x:1330,dur:.6,move:'walk'},X(25.92,600,{look:'SAG',emo:'fear',H:'rest'}),{t:27.4,look:'DGR'},{t:28.2,look:'SAG'},X(29.55,600,{look:'ISI',emo:'shock'}),{t:32.45,emo:'relief',act:'sigh',look:'T'},X(32.85,930,{look:'B',emo:'curiosity',H:'rest'}),{t:34.2,look:'SOL',emo:'fear'},
  X(37.42,1040,{look:'B',emo:'fear',H:'up'}),{t:38.4,act:'stomp',look:'OKP'},X(39.42,930,{look:'OKP',emo:'relief',H:'rest'}),{t:40.0,look:'CAM',act:'sigh'},{t:40.9,look:'PEL',emo:'nervous'},{t:41.8,look:'CAM'},
  X(50.52,560,{look:'CAM',emo:'nervous',H:'rest'}),{t:51.3,look:'YER',emo:'sad'},{t:52.0,look:'CAM'},{t:GST+.1,look:'ELP',emo:'fear'},X(55.35,560,{look:'ELP',emo:'fear'}),{t:55.8,look:'CAM',emo:'sad'},{t:GOZ,act:'shiver',emo:'surprise'},{t:57.0,emo:'mischief'},{t:57.6,H:'up'}],
 PH:[{t:0,emo:'shock',look:'SIS'},{t:.5,H:'up',act:'shiver'},{t:DUS,act:'flinch'},X(12.0,540,{look:'CAM',emo:'happy',H:'rest'}),{t:12.2,act:'bounce'},{t:12.9,emo:'excited'},{t:HYL,H:'up'},{t:14.2,emo:'proud'},{t:14.9,look:'ELH',emo:'curiosity'},X(15.42,770,{look:'CAM',emo:'happy',H:'up'}),{t:16.7,look:[965,350],emo:'surprise'},{t:HZB,act:'shiver',emo:'deadpan',look:'T',H:'rest'},{t:HZB+.75,act:'stomp'},
  X(18.42,840,{look:'T',emo:'mischief',H:{m:'point',tg:'KOLT',len:200}}),{t:18.7,x:700,dur:2.9,move:'walk'},X(34.62,540,{look:'CAM',emo:'mischief',H:'up'}),{t:35.4,act:'bounce'},{t:36.4,act:'stomp'}],
 T:[{t:0,emo:'shock',look:'SIS',H:{m:'point',tg:'SIS',len:170}},{t:.9,act:'shiver'},{t:DUS,H:'up',act:'jump'},X(2.05,540,{look:'PA',emo:'excited',H:'up'}),{t:2.4,act:'bounce'},{t:3.2,emo:'relief',H:'rest'},X(7.28,480,{look:'KPI',emo:'fear',H:'pointR'}),{t:7.3,x:930,dur:.6,move:'walk'},{t:KAP+.45,act:'flinch',emo:'shock',H:'up'},{t:8.6,look:'N',emo:'confusion',H:'rest'},
  X(9.42,800,{look:'HOL',emo:'curiosity'}),{t:10.6,emo:'shock',H:'up',act:'flinch'},X(15.42,330,{look:'ELH',emo:'shock',H:{m:'point',tg:'ELH',len:190}}),{t:17.5,emo:'fear',H:'up',act:'recoil'},X(18.42,370,{look:'PH',emo:'fear',H:'up'}),{t:19.4,x:305,dur:.5,move:'hop'},{t:20.6,act:'shiver'},
  X(24.42,1085,{look:'PA',emo:'fear',H:'up'}),{t:KAC-.1,look:'KPI',x:1330,dur:.52,move:'walk'},X(25.92,862,{look:'SAG',emo:'fear',H:'up'}),{t:28.6,look:'ISI',emo:'shock'},X(29.55,862,{look:'ISI',emo:'shock',H:{m:'point',tg:'ISI',len:190}}),{t:30.9,H:'rest'},{t:32.45,emo:'relief',H:'rest'},X(32.85,615,{look:'HOL',emo:'curiosity',H:'rest'}),{t:34.2,look:'SOL',emo:'fear'},
  X(37.42,40,{look:'OKP',emo:'fear',H:'up'}),{t:KPT,act:'flinch'},X(39.42,415,{look:'B',emo:'relief',H:'rest'}),{t:40.3,emo:'happy',H:'up',act:'hop'},{t:41.6,look:'PA',H:'rest'},X(44.78,280,{look:'CAM',emo:'confusion',H:'rest'}),{t:45.2,emo:'suspicion',H:'hips'},{t:46.75,look:'N'},{t:47.2,look:'D'},X(47.78,800,{look:'B',emo:'nervous',H:'rest'}),{t:48.95,emo:'proud',act:'nod',look:'CAM'},{t:49.85,look:'SAG',emo:'suspicion'},
  X(53.55,330,{look:'SAG',emo:'shock',H:'up',act:'jump'}),{t:54.2,x:270,dur:.4,move:'hop',emo:'fear'},{t:54.7,act:'shiver'}],
 B:[{t:0,emo:'curiosity'},X(7.28,-300,{}),X(9.42,300,{y:0,look:'CAM',emo:'fear',H:'pointR'}),{t:10.4,look:'HOL'},{t:11.2,look:'CAM',H:'up'},X(21.72,870,{look:'CAM',emo:'fear',H:'up'}),{t:22.7,look:'ZGR',H:'rest',emo:'shock'},{t:23.6,look:'CAM',H:'gesture'},
  X(24.42,620,{y:90,look:'KPI',emo:'fear',H:'pointR'}),{t:KAC+.05,x:1330,dur:.7,move:'slide'},X(25.92,1105,{y:130,look:'SAG',emo:'fear',H:'up'}),{t:27.2,look:'DGR'},{t:28.4,look:'SAG'},X(29.55,1105,{y:130,look:'ISI',emo:'shock'}),{t:31.0,y:0,dur:.18},{t:32.4,y:40,emo:'relief'},X(32.85,270,{y:40,look:'CAM',emo:'proud',H:'pointR'}),{t:33.6,look:'HOL'},{t:34.25,look:'SOL',emo:'fear'},
  X(37.42,190,{y:60,look:'OKP',emo:'fear',H:'rest'}),{t:38.5,look:'DUG',emo:'effort',x:285,y:200,dur:.35,move:'slide',H:[[-110,-100,-150],[195,-250,150]]},{t:BAS+.3,look:'OKP',emo:'surprise'},X(39.42,150,{y:0,look:'CAM',emo:'relief',H:'rest'}),{t:40.0,emo:'proud',H:'hips'},{t:41.2,emo:'happy',look:'T'},X(47.78,320,{y:0,look:'CAM',emo:'fear',H:'up',act:'flinch'}),{t:48.8,look:'T',H:'pointR',emo:'nervous'},{t:49.85,look:'SAG',emo:'suspicion',H:'rest'},
  X(53.55,660,{y:0,look:'SAG',emo:'shock',H:'up',act:'jump'}),{t:54.1,emo:'fear',act:'shiver'}],
 D:[{t:0,emo:'excited',look:'PA'},X(3.82,1185,{y:250,look:'PA',emo:'excited'}),{t:DEV+.1,look:'KAV',emo:'surprise'},{t:KIR,act:'hop',emo:'fear'},X(24.42,1225,{y:-70,look:'KPI',emo:'fear'}),{t:KAC-.15,x:1330,dur:.4,move:'walk'},X(25.92,345,{y:-60,look:'SAG',emo:'excited'}),X(29.55,345,{y:-60,look:'ISI',emo:'fear'}),X(39.42,720,{y:-170,look:'CAM',emo:'excited'}),X(44.78,800,{y:-30,look:'CAM',emo:'surprise'}),{t:46.75,look:'C'},{t:47.2,look:'T'},X(53.55,900,{y:-60,look:'SAG',emo:'fear'})],
 N:[{t:0,emo:'happy'},X(7.28,1330,{y:20,look:'T',emo:'happy'}),{t:KAP+.12,emo:'surprise',act:'flinch'},{t:8.5,look:'CAM'},X(24.42,1330,{y:20,look:'PA',emo:'fear'}),{t:KAC+.75,x:1332,dur:.3,move:'hop'},X(25.92,150,{y:-40,look:'SAG',emo:'fear'}),X(29.55,150,{y:-40,look:'ISI',emo:'surprise'}),X(39.42,560,{y:-200,look:'CAM',emo:'excited'}),X(44.78,560,{y:-30,look:'CAM',emo:'surprise'}),{t:46.75,look:'T'},{t:47.2,look:'D'},X(53.55,470,{y:-170,look:'SAG',emo:'fear'})],
 C:[{t:0,x:655,y:560,look:'SIS',emo:'neutral'},X(24.42,1470,{y:-30,look:'KPI'}),{t:KAC-.05,x:1330,dur:.4,move:'walk'},X(25.92,600,{y:290,look:'SAG'}),X(29.55,600,{y:290,look:'ISI'}),{t:30.98,x:235,y:-70,dur:.2},X(39.42,880,{y:-190,look:'PA'}),X(44.78,965,{y:-20,look:'CAM'})]};
Object.assign(OBJ,{KOLT:[250,330],ZGR:[300,250]});
const pafH=(k)=>t=>{const s=SY(t);return [s[0]+(k?46:-46),s[1]-34]};
const TUT=(w,h,a,b,p,i=.14,o=.2)=>HOLD(w,h,i===.01?KR(a)-.0005:a,o===.01?KR(b)-.0005:b,p,i===.01?.0004:i,o===.01?.0004:o);/* kesmede tutuş tam karede başlar/biter */
const USTA={size:34,obj:()=>[0,0,0],holds:[],noBlink:[[0,5.1],[9.4,12],[15.4,21.7],[29.5,34.6],[39.3,41],[44.7,47.7],[50.5,59.3]],points:[
 TUT('PA',0,YAK-.12,3.82,pafH(0),.14,.01),TUT('PA',1,YAK-.12,3.82,pafH(1),.14,.01),
 TUT('PA',1,3.82,5.12,t=>t<DAM-.12?[775,170]:[790,250],.01,.01),
 TUT('PH',1,HYL-.1,15.42,()=>[765,345],.18,.01),TUT('PH',1,15.42,HZB,()=>[965,350],.01,.2),
 TUT('PH',0,18.42,21.72,t=>[track('PH',t).x-215,235+Math.sin(t*5)*16],.01,.01),TUT('PH',1,18.42,21.72,t=>[track('PH',t).x-150,165+Math.sin(t*5+1)*16],.01,.01),
 TUT('PH',0,34.62,37.42,t=>[track('PH',t).x-235,215+Math.sin(t*6)*18],.01,.01),TUT('PH',1,34.62,37.42,t=>[track('PH',t).x+235,215+Math.sin(t*6+1)*18],.01,.01),
 TUT('PA',1,39.42,42.68,()=>[1000,120],.01,.01),
 TUT('PA',1,50.52,GST,()=>[660,120],.01,.01),TUT('PA',1,GST,55.35,t=>KF([[GST,[660,120]],[GST+.5,[795,360],YAY]],t),.01,.01),
 TUT('PA',1,55.35,57.6,t=>[790,330+Math.sin(t*30)*2],.01,.2)]};
/* ---- parçalar ---- */
const KORK=(x,a,s,c)=>`<g transform="translate(${x} ${Yw(a)}) scale(${s})"><path d="M0 26 C-46 -8 -30 -40 0 -18 C30 -40 46 -8 0 26Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
const kalpler=(t,x0,x1,a,n=5)=>{let h='';for(let i=0;i<n;i++){const u=(t*.55+i/n)%1;h+=KORK(lerp(x0,x1,RND2(i+3))+Math.sin(u*6+i)*22,a+u*380,(1+.5*u)*Math.min(1,Math.sin(u*PI)*2.2),'#A6E84E')}return h};
const golge=(x,w)=>`<ellipse cx="${x}" cy="${Yw(-6)}" rx="${w}" ry="17" fill="#0A0C18" opacity=".28"/>`;
const lekeP=k=>k<=0?'':`<g transform="translate(900 ${Yw(-34)}) scale(${k})"><path d="M-250 0 Q-240 -46 -150 -34 Q-110 -70 -20 -44 Q70 -74 130 -36 Q240 -40 236 6 Q226 48 130 40 Q60 74 -30 46 Q-130 66 -170 36 Q-250 40 -250 0Z" fill="url(#lG)" stroke="${INK}" stroke-width="9"/><path d="M-150 -14 Q-90 -34 -40 -22" fill="none" stroke="#F2FFD0" stroke-width="13" stroke-linecap="round"/><circle cx="90" cy="4" r="17" fill="#D8FF7A" stroke="${INK}" stroke-width="5"/></g>`;
const cam_=(t)=>{const T_=t-KIR;if(T_<0||T_>1.4)return '';let h='';for(let i=0;i<14;i++){const an=.2+RND2(i+20)*2.7,v=520*(.5+RND2(i*3)),x=905+Math.cos(an)*v*T_,a=Math.max(-20-i*7,60+Math.sin(an)*v*1.2*T_-1300*T_*T_);h+=`<path transform="translate(${x} ${Yw(a)}) rotate(${a>-20?T_*600*(i%2?1:-1):i*50})" d="M-26 14 L-4 -28 L24 6Z" fill="#E9FFFF" stroke="${INK}" stroke-width="6" stroke-linejoin="round" opacity=".95"/>`}return h};
const sicra=t=>{const T_=t-KIR;if(T_<0||T_>.9)return '';let h='';for(let i=0;i<18;i++){const an=.25+RND2(i)*2.6,v=700*(.5+RND2(i*5+1)*.7),x=905+Math.cos(an)*v*T_,a=60+Math.sin(an)*v*1.2*T_-1300*T_*T_;if(a>-60)h+=`<circle cx="${x}" cy="${Yw(a)}" r="${9+RND2(i+7)*15}" fill="#A6E84E" stroke="${INK}" stroke-width="5"/>`}return h};
const damla=t=>{/* ipucu: tek damla yay çizip Pofi'nin eline */const u=(t-KIR)/(DAM-KIR);if(u<0||u>1)return '';const x=lerp(905,790,u),a=lerp(80,250,u)+Math.sin(u*PI)*260;return `<circle cx="${x}" cy="${Yw(a)}" r="40" fill="url(#lGg)"/><path transform="translate(${x} ${Yw(a)}) rotate(${-60-u*70})" d="M0 -34 Q28 6 0 24 Q-28 6 0 -34Z" fill="#8BE03A" stroke="${INK}" stroke-width="7"/><circle cx="${x-6}" cy="${Yw(a)+4}" r="6" fill="#FFF"/>`};
const isi=(t)=>{/* koridor ışın çerçevesi: x konumu */const f=t<28.4?null:KF([[28.4,2900],[30.95,1560,LIN],[ISN,1300],[32.35,-330,LIN],[32.8,-900,LIN]],t);return f};
const isikC=(x,t)=>{if(x==null||x<-350||x>1700)return '';let h=`<g>`;for(const s of [0,1]){const xx=x+s*150;h+=`<path d="M${xx} ${Yw(1700)} V${Yw(70)}" stroke="${INK}" stroke-width="58"/><path d="M${xx} ${Yw(1700)} V${Yw(70)}" stroke="#D3DCF0" stroke-width="42"/><path d="M${xx-11} ${Yw(1700)} V${Yw(70)}" stroke="#FFF" stroke-width="9"/>`;for(let i=0;i<8;i++)h+=`<circle cx="${xx}" cy="${Yw(270+i*150)}" r="17" fill="#FF4B4B" stroke="${INK}" stroke-width="6"/>`}return h+'</g>'};
const lazer=(x,t)=>{if(x==null||x<-900||x>1800)return '';let h='';for(let i=0;i<8;i++){const a=270+i*150,k=1+.2*Math.sin(t*60+i);h+=`<g fill="none" stroke-linecap="round"><path d="M${x-150} ${Yw(a)} H${x+300}" stroke="#FF2E3E" stroke-width="${36*k}" opacity=".28"/><path d="M${x-150} ${Yw(a)} H${x+300}" stroke="#FF2E3E" stroke-width="${19*k}"/><path d="M${x-150} ${Yw(a)} H${x+300}" stroke="#FFF" stroke-width="${7*k}"/></g>`}return h};
const surec=t=>180-(t-26.95);
const ZOM=(t,L)=>L.map((q,i)=>golge(q[0],110*q[1])+LAB.zmb(q[0],q[3]||0,q[1],t,i+(q[4]||0),{yon:q[2]})).join('');
/* ---- SAHNE ---- */
const SCENE={
 room:t=>{if(ODA(t)){const ac=t<KPT?1:1-HZL(clamp((t-KPT)/.2)),u=clamp((t-37.42)/1.7);
   return LAB.oda(t,{al:t>42.68,amp:amp('A',t),ac,sure:surec(t),bas:t>BAS&&t<BAS+.35,yuz:t>39.3,vur:ICI(t,[39.6,42.6])&&Math.sin(t*7)>.3?1:0,ic:t<39.4?[[-70,1],[80,0],[0,2]].map((q,i)=>LAB.zmb(770+q[0]*(1-.2*u)+100,lerp(150,40,u),lerp(.42,1.02,u)*(i===2?1.08:.85),t,q[1],{yon:-1})).join(''):''})}
  if(KOR(t)){let h=LAB.kor(t,KAY(t),{al:1});h+=isikC(isi(t),t);
   if(t<29.55)h+=ZOM(t,[[-30+Math.sin(t)*30,.92,1],[-190+Math.sin(t*1.3)*30,1.05,1]]);
   if(ICI(t,[34.62,37.42])){const u=clamp((t-34.62)/2.8);h+=ZOM(t,[[60-u*20,.85,1,30],[1010+u*20,.85,-1,30,1],[235,.72,1,75,3],[850,.72,-1,75,2]])}
   if(ICI(t,[32.85,34.62]))h+=LAB.holo(560,690,1.05,t,'harita');return h}
  const kap=t<KAP?1:t<KAP+.2?lerp(1,.42,HZL((t-KAP)/.2)):t<9?.42+.03*Math.sin(t*22)*(t<8.6?1:.4):t<KAC-.3?.42:t<KPN-.12?KF([[KAC-.3,.42],[KAC,.95]],t):KF([[KPN-.12,.95],[KPN+.03,0,HZL]],t);
  const hl=ICI(t,[9.42,12.0]);let h=LAB.lab(t,{al:t>5.15,amp:amp('A',t),kap,holo:hl});if(hl)h+=LAB.holo(560,720,1.22,t,'virus',9.75);
  if(t<9.4||t>21.7)h+='';if(ICI(t,[3.82,5.12]))h+=LAB.masa(985,1420);if(t>KIR)h+=lekeP(ICI(t,[12,21.7])?0:YVS(clamp((t-KIR)/.3)));
  if(ICI(t,[3.82,5.12])){const k=KV(t);if(k&&t<DEV)h+=`<g transform="translate(${k[0]} ${Yw(k[1])}) rotate(${k[2]}) scale(.74)">${LAB.kavanoz(t)}</g>`}
  if(t>5.1)h+=LAB.gaz(t,-150,1250,t<12?1:.8,16);
  if(ICI(t,[21.72,24.42])){/* sarılınca bulaşıyor */const zx=KF([[21.72,60],[SAR,232]],t),nr=t<SAR+.35;h+=golge(zx,110)+golge(420,110);h+=LAB.zmb(420,0,1,t,1,{norm:nr,yon:-1})+LAB.zmb(zx,0,1.05,t,0,{yon:1})}
  if(t>=24.42)h+=ZOM(t,[[KF([[24.42,360],[25.92,640]],t),.95,1],[KF([[24.42,470],[25.92,800]],t),.8,1,40,3]]);
  return h},
 bidikHeld:()=>'',
 props:t=>'',
 fx:t=>{let h='';
  if(t<3.82){const s=SY(t);h+=`<g transform="translate(${s[0]} ${Yw(s[1])}) rotate(${s[2]}) scale(1.12)">${LAB.sise(t)}</g>`;if(t>PAT0-.1&&t<DUS)h+=[0,1,2].map(i=>`<path d="M${s[0]+66+i*4} ${Yw(s[1]+50-i*46)} q22 6 18 30" fill="none" stroke="#FFF" stroke-width="9" stroke-linecap="round" opacity="${.5+.5*Math.sin(t*30+i)}"/>`).join('');if(t>DUS&&t<YAK)h+=[-34,0,34].map(q=>`<path d="M${s[0]+q} ${Yw(s[1]+110)} v-90" stroke="#FFF" stroke-width="11" stroke-linecap="round" opacity=".8"/>`).join('');
   h+=halka(t,YAK,846,340,'#FFE05A',300,.4)+kiv(t,YAK,846,350,14,['#FFF','#FFE05A','#A6E84E'],480,.45);
   if(t>2.05)for(let i=0;i<5;i++){const a=i*1.26+t*.8,k=.5+.5*Math.sin(t*5+i*2);h+=`<path transform="translate(${s[0]+Math.cos(a)*120} ${Yw(s[1]+10+Math.sin(a)*105)}) scale(${.5*k})" d="${KST.yildiz(38,.3)}" fill="#FFF6B0" stroke="${INK}" stroke-width="6"/>`}}
  if(ICI(t,[3.82,5.12])){const k=KV(t);if(k&&t>=DEV)h+=`<g transform="translate(${k[0]} ${Yw(k[1]+0)}) rotate(${k[2]} 0 -120) scale(.74)">${LAB.kavanoz(t)}</g>`;h+=halka(t,KIR,905,20,'#D8FF7A',620,.5,.3)+puf(t,KIR,905,90,215,'#F2FFD0','#A6E84E')+sicra(t)+cam_(t)+damla(t)+yazi(t,KIR+.02,.48,900,800,'ŞANGIR!',98,'#D8FF7A',-8)+kiv(t,DAM,790,250,8,['#D8FF7A','#FFF'],260,.3);if(t>KUY-.1&&t<DEV+.1)h+=`<path d="M1130 ${Yw(420)} q-26 16 -26 40 M1146 ${Yw(450)} q-26 10 -34 36" fill="none" stroke="#FFF" stroke-width="10" stroke-linecap="round"/>`}
  if(ICI(t,[7.28,9.42]))h+=halka(t,KAP+.18,1330,260,'#FFF',380,.4)+puf(t,KAP+.18,1330,330,210)+yazi(t,KAP+.2,.6,1330,790,'ZINK!',120)+duman(t,KAP+.18,1330,10,8,90,'#D9E4FF',.6,30);
  if(ICI(t,[12.0,15.42])){const w=[765,345];h+=halka(t,HYL,w[0],w[1],'#A6E84E',230,.45);if(t>HYL)for(let i=0;i<5;i++){const u=(t*.9+i/5)%1;h+=`<circle cx="${w[0]+Math.sin(u*7+i)*36}" cy="${Yw(w[1]+20+u*150)}" r="${11*(1-u)+3}" fill="#A6E84E" stroke="${INK}" stroke-width="4" opacity="${1-u}"/>`}}
  if(ICI(t,[15.42,21.72])){const w=track('PH',t);if(t<HZB)h+=`<circle cx="965" cy="${Yw(350)}" r="${62+8*Math.sin(t*9)}" fill="none" stroke="#FFF36B" stroke-width="10" stroke-dasharray="40 18"/>`;h+=halka(t,HZB+.3,w.x,170,'#A6E84E',430,.6)+puf(t,HZB+.3,w.x,180,235,'#E6FFC0','#A6E84E')+yazi(t,HZB+.34,.55,560,760,'VUUUP!',100,'#D8FF7A',7);if(t>18.42)h+=kalpler(t,w.x-230,w.x+130,460)}
  if(ICI(t,[21.72,24.42]))h+=halka(t,SAR+.3,420,150,'#A6E84E',340,.5)+puf(t,SAR+.3,420,170,260,'#E6FFC0','#A6E84E')+(t>SAR?kalpler(t,240,460,310,4):'');
  if(ICI(t,[24.42,25.92]))h+=puf(t,KPN,1330,330,260)+yazi(t,KPN+.01,.3,1200,800,'GÜM!',110)+duman(t,KPN,1330,0,8,80,'#D9E4FF',.5,20);
  if(KOR(t)){if(KOS(t)){for(let i=0;i<8;i++){const v=2300+RND2(i)*900,x=1500-((t*v+i*331)%2300),y=240+RND2(i+4)*1000;h+=`<path d="M${x} ${Yw(y)} h${140+RND2(i+2)*170}" stroke="#FFF" stroke-width="${6+RND2(i)*6}" stroke-linecap="round" opacity=".6"/>`}for(const id of ['PA','T','D','N']){const w=track(id,t);for(let i=0;i<3;i++){const u=(t*2.8+i/3)%1;h+=`<circle cx="${w.x-60-u*130}" cy="${Yw(-16+u*56)}" r="${30*(1-u)+5}" fill="#E4EAFB" stroke="${INK}" stroke-width="5" opacity="${1-u*.8}"/>`}}}
   if(ICI(t,[29.55,32.85])){h+=lazer(isi(t),t);if(ICI(t,[31.45,32.3]))h+=kiv(t,31.5,1140,300,12,['#FF5A4F','#FFE05A'],380,.4)+kiv(t,31.85,660,300,12,['#FF5A4F','#FFE05A'],380,.4)+yazi(t,31.4,.75,420,840,'VIZZZT!',104,'#FF9A8F',-6)}
   if(ICI(t,[34.62,37.42]))h+=puf(t,34.66,540,300,360,'#F2FFD0','#A6E84E')+kalpler(t,140,940,330,8)}
  if(ODA(t)){h+=halka(t,BAS,405,350,'#FFE05A',200,.35)+halka(t,KPT+.2,770,350,'#FFF',560,.45)+puf(t,KPT+.2,770,390,330)+yazi(t,KPT+.2,.3,770,860,'GÜM!',130)+duman(t,KPT+.2,770,10,10,130,'#D9E4FF',.6,30);
   if(ICI(t,[GST-.05,55.35]))h+=halka(t,GST+.35,795,360,'#A6E84E',300,.5)+kiv(t,GST+.35,795,360,14,['#A6E84E','#FFF','#D8FF7A'],420,.5);
   if(t>=50.52&&t>GST+.3&&(t<53.55||t>55.35))for(let i=0;i<5;i++){const u=(t*.9+i/5)%1;h+=`<circle cx="${795+Math.sin(u*7+i)*36}" cy="${Yw(380+u*150)}" r="${11*(1-u)+3}" fill="#A6E84E" stroke="${INK}" stroke-width="4" opacity="${1-u}"/>`}
   if(t>57.3)h+=kalpler(t,340,800,420,6)}
  return `<g transform="${LTf(t)}">${h}</g>`},
 front:t=>'',
 screen:(T,t)=>LAB.on(t,cek(t).t,KOR(t)?KAY(t):0),
 overlay:(T,t)=>{let h='';if(ICI(t,[26.95,37.42])){const s=surec(t),k=clamp((t-26.95)/.25),kr=.5+.5*Math.sin(t*7),tx=`0${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`,b=t<29.4?1.5:lerp(1.5,1,easeIO(clamp((t-29.4)/.15)));h+=`<g transform="translate(${b>1.25?540:lerp(900,540,(b-1)*2)} ${470}) scale(${Math.max(.01,back(k))*b})"><rect x="-132" y="-52" width="264" height="104" rx="30" fill="#1A0D22" stroke="#FF5A4F" stroke-width="${8+3*kr}"/><circle cx="-88" cy="0" r="19" fill="${kr>.5?'#FF4B4B':'#7A1E2B'}"/><text x="28" y="22" font-size="60" text-anchor="middle" fill="#FFF">${tx}</text></g>`}
  if(t>YZI+.3){const k=back(clamp((t-YZI-.3)/.3));h+=`<g transform="translate(540 480) scale(${Math.max(.01,k)*(1+.02*Math.sin(t*6))}) rotate(-3)"><rect x="-450" y="-96" width="900" height="180" rx="50" fill="#2C8A2E" stroke="${INK}" stroke-width="14"/><rect x="-428" y="-76" width="856" height="140" rx="36" fill="none" stroke="#D8FF7A" stroke-width="8"/><text y="24" font-size="76" text-anchor="middle" fill="#FFF" stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">DEVAMI PART 2'DE</text></g>`}return h},
 noCap:t=>false,
 shakes:[[KIR,12],[5.15,5],[KAP+.18,9],[HZB+.3,8],[KPN,10],[34.66,9],[KPT+.2,14],[39.9,4],[41,4],[GST+.35,6],[GOZ,6]],
 qaAllow:(t,id,k)=>ICI(t,[25.9,32.9])&&/C/.test(id)};

/* GÜNEŞİN İÇİNE GİRDİK! — uzun video (1920x1080). Zamanlar satır numarasından (senaryo.txt) gelir: sA(n) başlangıç, eA(n) bitiş. */
const YATAY=1,DD=D;const sA=n=>L[n-1].s,eA=n=>L[n-1].e,wA=(n,i)=>L[n-1].w[i][0];
const tU=sA(17)-.95,tT=sA(30)-1.15,tS=eA(31)+.35,tF=sA(32)-.95,tK=sA(90)-.15,tC=sA(95)-1.05,tC2=eA(97)+.95,tM=sA(118)-.55,tD=sA(133)-1.25,tO=sA(141)-.75,tG=sA(179)-4.15,tH=sA(179)-1.15;
const LV=836,HX=820;
const POSD={P:[120,0],D:[385,0],T:[620,0],N:[855,0],B:[1070,0],C:[1265,0]};
const POSF={N:[-110,0],P:[120,0],D:[348,0],T:[590,0],B:[1080,0],C:[1300,22]};
const POSK={N:[-90,0],D:[80,0],P:[300,0],B:[620,0],T:[985,0],C:[1210,0]};
const POSM={P:[75,230],D:[310,184],T:[545,138],N:[772,92],B:[990,46],C:[1215,0]};
const POSO={P:[130,0],D:[375,0],T:[610,0],B:[1085,0],N:[1295,0],C:[1430,0]};
const BLK=[{t:-1,n:1,pos:POSD,W:{x:650,z:1.14,gs:1745}},{t:tU,n:17,pos:{C:[40,292],P:[182,112],T:[560,118],D:[792,150],B:[1000,100],N:[1190,122]},W:{x:800,z:1.0,gs:1690}},{t:tT,n:30,pos:POSD,W:{x:640,z:1.2,gs:1745}},
 {t:tF,n:32,pos:POSF,W:{x:578,z:1.15,gs:1740}},{t:tK,n:90,pos:POSK,W:{x:740,z:.98,gs:1720}},{t:tC,n:95,pos:{P:[330,20],T:[790,300],B:[-150,-230],D:[-900,0],N:[-1000,0],C:[-1100,0]},W:{x:400,z:.98,gs:1500}},{t:tC2,n:98,pos:POSK,W:{x:740,z:.98,gs:1720}},
 {t:tM,n:118,pos:POSM,W:{x:600,z:1.12,gs:1755}},{t:tD,n:133,pos:POSD,W:{x:680,z:.86,gs:1775}},{t:tO,n:141,pos:POSO,W:{x:690,z:1.14,gs:1740}},{t:tG,n:179,pos:POSD,W:{x:650,z:1.12,gs:1660}},{t:tH,n:179,pos:POSD,W:{x:650,z:1.14,gs:1745}}];
const blkAt=t=>{let b=BLK[0];for(const q of BLK)if(t>=q.t)b=q;return b};
const at=(t,x,y)=>({t,x,y,dur:.01,move:'slide'});
const gone_=(id,t)=>(t>eA(16)&&t<tU&&track(id,t).x>1520)||(t>eA(117)&&t<tM&&track(id,t).x>1360);
const vis_=(id,t)=>{if(gone_(id,t))return false;const s=SHN(t);return !s||!s.show||s.show.includes(id)};
const CAST={P:{rig:'pofi',x:120,amp:'P',hidden:t=>!vis_('P',t)},T:{rig:'pitir',x:620,amp:'T',hidden:t=>!vis_('T',t)},B:{rig:'bidik',x:1070,amp:'B',hidden:t=>!vis_('B',t)},D:{rig:'dog',x:385,hidden:t=>!vis_('D',t)},N:{rig:'dino',x:855,hidden:t=>!vis_('N',t)},C:{rig:'cat',x:1265,hidden:t=>!vis_('C',t)}};
/* ---------- oyunculuk: etiket → duygu + el ---------- */
const EM={surprised:'surprise',sleepy:'deadpan',excited:'excited',worried:'nervous',proud:'proud',suspicious:'suspicion',smug:'mischief',curious:'curiosity',whispering:'nervous',nervous:'nervous',laughing:'happy',determined:'focus',amazed:'awe',serious:'focus',innocent:'happy',annoyed:'anger',embarrassed:'nervous',confused:'confusion',panicked:'fear',shouting:'fear',scared:'fear',echoing:'happy',happy:'happy',impressed:'awe',angry:'anger',shocked:'shock',thoughtful:'sad',straining:'effort',giggling:'happy',groaning:'deadpan',tired:'disappointed',sighing:'disappointed',chewing:'happy',sweetly:'happy',relieved:'relief',crying:'sad',emotional:'relief',softly:'happy',sad:'sad',joyful:'excited'};
const HM={excited:['up','wave'],proud:['hips'],suspicious:['hips'],smug:['hips','shrug'],nervous:['cup'],laughing:['relax'],shocked:['head'],panicked:['up','head'],scared:['cup'],curious:['count'],angry:['dismiss'],annoyed:['hips','dismiss'],determined:['hips'],innocent:['shrug'],embarrassed:['cup'],amazed:['cup','up'],confused:['shrug'],surprised:['up','cup'],worried:['cup','rest'],happy:['wave','relax'],joyful:['up'],shouting:['up'],serious:['count','rest'],impressed:['cup'],sweetly:['cup'],softly:['cup'],relieved:['relax'],echoing:['wave'],giggling:['cup'],emotional:['cup']};
const HBM={up:'up',wave:'up',hips:'hips',cup:'rest',shrug:'gesture',count:'gesture',relax:'up',head:'up',dismiss:'gesture',rest:'rest'};
const NEG=/panicked|scared|nervous|worried|shocked|whispering|sad|crying|shouting/,POSV=/excited|laughing|happy|joyful|amazed|proud|relieved|giggling|sweetly|chewing/;
const TL={P:[],T:[],B:[],D:[],N:[],C:[]};
for(const b of BLK)for(const id in b.pos)TL[id].push({...at(b.t,b.pos[id][0],b.pos[id][1])},{t:b.t+.001,emo:id==='C'?'happy':'neutral',H:'rest',look:'SPK'});
L.forEach((l,j)=>{const n=j+1,g=TAGS[j],s=l.s,e=l.e,w=l.who,h=HM[g]||['rest'];let H=h[n%h.length];if(w==='B')H=HBM[H]||'rest';
 TL[w].push({t:s-.12,emo:EM[g]||'neutral',look:'SPK'},{t:s+.08,H},{t:Math.max(s+.5,e-.1),H:'rest'});
 const pre={surprised:'hop',excited:'hop',panicked:'flinch',shocked:'recoil',scared:'shiver',shouting:'flinch',joyful:'jump',sighing:'sigh',tired:'sigh'}[g];if(pre)TL[w].push({t:s-(pre==='sigh'?.5:.32),act:pre});
 for(const id of ['P','T','B'])if(id!==w){const r=NEG.test(g)?(id==='T'?'surprise':'nervous'):POSV.test(g)?{P:n%3?'suspicion':'surprise',T:'happy',B:n%2?'curiosity':'happy'}[id]:{P:'curiosity',T:'curiosity',B:'neutral'}[id];TL[id].push({t:s+.25+.3*RND0(n+id.charCodeAt(0)),emo:r,look:'SPK'});if((n+id.charCodeAt(0))%4===0&&!NEG.test(g))TL[id].push({t:s+.55*(e-s),act:'nod'})}
 const sid=['D','N','C'];sid.forEach((id,q)=>{if(id==='C'&&s>tF&&s<tK)return;const r=NEG.test(g)?(n%2?'nervous':'surprise'):POSV.test(g)?(n%2?'excited':'happy'):'curiosity';TL[id].push({t:s+.3+.15*q,emo:r,look:'SPK'});if((n+q)%5===0)TL[id].push({t:s+.6*(e-s),act:NEG.test(g)?'shiver':'bounce'})})});
function RND0(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const EX=(id,...k)=>TL[id].push(...k),ALLM=['P','T','B'],ALLC=['P','T','B','D','N','C'];
/* ---------- özel anlar ---------- */
for(const id of ALLC){EX(id,{t:0,look:'SU',emo:'surprise'},{t:.5,emo:'shock',act:'hop'});
 EX(id,{t:sA(8)+1.1,look:'SU'},{t:sA(9)-1.0,look:'SU',emo:'curiosity'});
 EX(id,{t:tU,look:'SN',emo:'awe'},{t:sA(24)-.8,look:'SN'},{t:sA(24)+.9,look:'SN'},{t:sA(26)-.55,look:'SN',emo:'fear'},{t:eA(29)+.1,look:'SN',emo:'fear',act:'shiver'});
 EX(id,{t:tS,emo:'excited',look:'CAM'},{t:tF+.02,look:'PN',emo:'awe',H:'rest'});
 EX(id,{t:sA(41)+.9,look:'PN'},{t:sA(71)-.75,look:'PN',emo:'shock',act:'flinch'},{t:sA(127)-.7,look:'UP',emo:'surprise',act:'flinch'});
 EX(id,{t:sA(47)-.95,look:'FL',emo:'curiosity'},{t:sA(120)-.9,look:'FD',emo:'nervous'},{t:sA(134)-.9,look:'DK',emo:'fear',act:'flinch'},{t:tD+.02,look:'DK',emo:'awe'});
 EX(id,{t:sA(114)-1.6,look:'KP',emo:'curiosity'},{t:sA(114)-.55,look:'KP',emo:'surprise'});
 EX(id,{t:tO,look:id==='B'||id==='N'||id==='C'?'KL':'CAM',emo:'awe'},{t:sA(143)-.5,look:'KL',emo:'surprise'},{t:sA(149),look:'KL'},{t:eA(152),look:'KL',emo:'sad'},{t:sA(159)-1.0,look:'KL'},{t:sA(163)-1.4,look:'KL',emo:'sad'},{t:sA(164)-1.0,look:'KL',emo:'sad'},{t:eA(165)+.1,look:'KL',emo:'sad'},{t:sA(166)+1.9,look:'KL',emo:'awe'},{t:sA(167)-.5,look:'KL',emo:'awe'},{t:sA(169)-.85,look:'KH',emo:'awe'},{t:sA(171)-.4,look:'KH',emo:'happy'},{t:sA(176)-.1,look:'KH',emo:'happy'});
 EX(id,{t:tG+.02,look:'CAM',emo:id==='P'?'fear':'excited'},{t:tH+.02,emo:'surprise'},{t:tH+.42,act:'land',emo:'relief'},{t:sA(183)-1.0,look:'SU',emo:'happy'},{t:sA(189)-1.35,look:'SU',emo:'shock',act:'flinch'});
 EX(id,{t:eA(190)+.35,x:id==='C'?1900:2100+POSD[id][0]*.4,dur:1.5,move:'walk',emo:'fear',look:'RK'})}
EX('T',{t:sA(1)-.55,act:'jump',emo:'excited',H:'up',look:'P'},{t:sA(3)+1.0,look:'SU'},{t:sA(8)-.2,look:'P'});EX('P',{t:sA(1)-.1,emo:'deadpan',look:'T'},{t:sA(2)-.2,emo:'sleep'},{t:sA(2)+.25,emo:'deadpan'},{t:sA(9)-.1,look:'SU',H:'rest'});
EX('B',{t:sA(5)-.15,H:[[-110,-100,-150],[175,-150,150]]},{t:eA(7)+.2,H:'rest'},{t:sA(22)-.3,H:[[-110,-100,-150],[175,-150,150]]},{t:eA(22)+.4,H:'rest'},{t:sA(136)-.3,H:[[-110,-100,-150],[175,-150,150]]},{t:eA(136)+.2,H:'rest'},{t:sA(145)-.3,H:[[-110,-100,-150],[175,-150,150]]},{t:eA(145)+.2,H:'rest'});
/* rokete koş */for(const [id,x] of [['P',1580],['D',1580],['T',1580],['N',1580],['B',1580],['C',1580]])EX(id,{t:eA(16)+.1,x,dur:.35+(1580-POSD[id][0])/1900,move:'walk',look:'RK',emo:'excited'});
/* yutulma: geri çekilme */
/* kol */EX('T',{t:sA(51)-.4,look:'LV'},{t:sA(53)+1,look:'LV',emo:'mischief'},{t:sA(54)+1.2,look:'LV',emo:'mischief'},{t:eA(54)+.75,emo:'shock',act:'recoil',look:'LV'},{t:sA(55)+1.4,look:'CAM'});EX('P',{t:eA(54)+.8,look:'T',emo:'suspicion'},{t:sA(56)-.3,look:'LV',emo:'shock'});
EX('B',{t:sA(63)-.1,look:'LV',H:'pointL'},{t:eA(63)+.3,look:'LV',H:'pointL',emo:'focus'},{t:sA(64)-.8,H:'up',emo:'surprise',look:'UP'});
for(const id of ALLC)for(const [a,b] of [[sA(64)-.9,sA(64)-.1],[eA(66)+.05,sA(67)-.15]])for(let q=a;q<b;q+=.92)if(id!=='P'&&!(id==='C'))EX(id,{t:q,act:'bounce',emo:'excited',H:'up'});EX('P',{t:eA(66)+.3,emo:'deadpan',look:'CAM',H:'hips'},{t:sA(67)-.05,look:'T'},{t:sA(68)+.5,act:'wobble'},{t:sA(68)+1.7,act:'wobble'});
EX('T',{t:sA(76)+.2,look:'SPA'},{t:sA(77)+1.6,look:'SPA',H:'wave'},{t:sA(79)-.2,look:'SPA'},{t:sA(81),look:'SPA',H:'wave'},{t:sA(83),look:'SPA'});EX('P',{t:sA(76)-.1,look:'SPA',H:'cup'},{t:sA(80)+.8,look:'SPA'});
EX('D',{t:sA(38),emo:'surprise'},{t:sA(39)-.1,emo:'excited',act:'bounce'});TL.C=TL.C.filter(e=>!(e.t>tF-.01&&e.t<tK&&e.t!==tF)||e.x!==undefined);EX('C',{t:tF+.01,emo:'sleep'},{t:tK,emo:'neutral'});
/* tırmanış + düşüş */EX('T',{t:sA(95)-.9,emo:'effort',H:'run',look:'YU'},{t:sA(96)+.2,H:'head',look:'P',emo:'mischief'},{t:eA(96)-.7,H:'cup'},{t:sA(97)+.3,emo:'surprise',act:'wobble',H:'up'},{t:eA(97)-.15,x:-900,y:-760,dur:.75,move:'fall',emo:'fear',H:'up'});
EX('P',{t:sA(95)-.9,emo:'effort',H:'run',look:'YU'},{t:sA(96)+.8,look:'T',emo:'shock'},{t:eA(97)+.12,x:-1100,y:-880,dur:.6,move:'fall',emo:'fear',H:'up'});EX('B',{t:sA(95)-.9,emo:'effort',H:'up',look:'YU'},{t:eA(97)+.25,x:-1500,y:-1100,dur:.5,move:'fall',emo:'fear'});
const FL_=sA(98)-.5;EX('P',at(tC2+.002,620,1500),{t:FL_-.42,y:236,dur:.42,move:'fall',emo:'fear',H:'up'},{t:FL_,act:'land',H:'rest',emo:'deadpan'},{t:eA(99)+.02,x:300,y:0,dur:.6,move:'hop'},{t:eA(99)+.62,act:'land'});
EX('T',at(tC2+.002,620,1900),{t:FL_-.3,y:494,dur:.42,move:'fall',emo:'fear',H:'up'},{t:FL_+.12,act:'land',H:'rest',emo:'happy'},{t:eA(99)+.12,x:985,y:0,dur:.65,move:'hop'},{t:eA(99)+.77,act:'land'});EX('B',{t:tC2+.01,look:'YU',emo:'shock',H:'up'},{t:FL_,act:'land',emo:'deadpan',H:'rest'},{t:FL_+.4,emo:'deadpan',look:'CAM'});
/* ekmek */EX('B',{t:sA(101),H:'pointR'},{t:sA(103),H:'pointR',look:'TO'},{t:sA(106),H:'pointR',look:'KP'},{t:eA(106)+.3,H:'up',look:'KP'},{t:sA(109),H:'hips'});for(const id of ['P','T','D','N'])EX(id,{t:sA(106)+.7,look:'KP',emo:'surprise'},{t:sA(107)-1.1,look:'KP',emo:'shock',act:'flinch'});EX('T',{t:eA(107)+.1,emo:'happy',look:'TS'});
EX('T',{t:sA(112)+2.4,look:'KP'},{t:sA(113)-.2,look:'KP',H:'cup',emo:'happy'});
/* kapıdan koş */for(const [id,x] of [['T',1390],['B',1400],['P',1390],['D',1380],['N',1380],['C',1400]])EX(id,{t:eA(117)+(id==='T'?.05:id==='P'?.3:.18),x,dur:1.1,move:'walk',emo:'excited',look:'KP'});
/* el ele */EX('P',{t:sA(121)+.8,H:{m:'reach',tg:'HH',len:600}},{t:eA(125)+.3,H:'rest'});EX('T',{t:sA(121)+1.0,H:{m:'reachL',tg:'HH',len:600}},{t:eA(125)+.35,H:'rest'},{t:sA(125)+1,H:'rest'});for(const id of ['P','T'])EX(id,{t:sA(124)+.1,H:{m:id==='P'?'reach':'reachL',tg:'HH',len:600},look:'HH'},{t:sA(125)+.1,H:{m:id==='P'?'reach':'reachL',tg:'HH',len:600}});for(let q=sA(124);q<eA(126);q+=.8)EX('N',{t:q,act:'shiver',emo:'fear'});for(const id of ['P','T'])EX(id,{t:sA(126)+1.5,look:'N'});
/* kapıyı itme */for(const id of ALLM){EX(id,{t:eA(139)-.2,x:POSD[id][0]+(id==='P'?120:id==='B'?-60:0),dur:.5,move:'walk'},{t:sA(140)-.35,emo:'effort',look:'DK',H:id==='B'?'up':'up',bend:9},{t:eA(140)+.3,emo:'effort',look:'DK'},{t:sA(141)-1.05,bend:0})}EX('N',{t:eA(139)-.2,x:850});
/* kalp */EX('T',{t:sA(146)-.1,look:'KL',bend:6},{t:sA(147),bend:0,look:'P'},{t:sA(148),look:'P'},{t:sA(150),look:'KL'},{t:sA(161)-.1,look:'KL'},{t:sA(163)-1.3,H:{m:'both',tg:'KL',len:330},emo:'happy',x:640,dur:.5,move:'walk'},{t:sA(163)+.09,H:{m:'both',tg:'KL',len:330}},{t:sA(163)+.7,look:'KL'},{t:eA(163)-.09,H:{m:'both',tg:'KL',len:330}},{t:sA(166)+.09,H:{m:'both',tg:'KL',len:330},look:'KL'},{t:eA(166)-.08,H:{m:'both',tg:'KL',len:330}},{t:sA(168)+1.5,H:'up',emo:'excited'},{t:sA(174),look:'KH'});
EX('B',{t:sA(178),H:'up'});for(const id of ALLM)EX(id,{t:tG+.02,H:'up'},{t:tH+.45,H:'rest'});
for(const id in BLK[0].pos)EX(id,at(tH+.002,POSD[id][0],1300),{t:tH+.05,y:0,dur:.37,move:'fall'});
EX('T',{t:sA(186)+.6,look:'CB'},{t:sA(188)-.1,look:'SU'});EX('P',{t:sA(188),H:'head',look:'T'},{t:sA(190)-.2,look:'T'});for(const id of ALLC)EX(id,{t:sA(187)+1.6,look:'SU',emo:'nervous'});
TL.C=TL.C.filter(e=>!(e.t>tF+.011&&e.t<tK));
const OBJ={SU:[985,610],RK:[1570,300],SN:[1500,470],PN:[640,560],UP:[560,700],FL:[640,-60],FD:[1500,-200],DK:[680,430],KP:[1390,280],KL:[HX,60],KH:[HX+30,520],LV:[LV,190],SPA:[742,70],YU:[1500,900],TO:[800,60],TS:[1130,230],HH:[322,385],CB:[690,90]};
/* ---------- çekimler ---------- */
const posAt=(id,t)=>{const b=blkAt(t+1e-3);return b.pos[id]};
const mkShot=(k,t,push)=>{const b=blkAt(t+1e-3);if(k==='W')return {t,fix:{...b.W,push:push??.015},show:null,k};if(typeof k==='object')return {t,fix:{push:.015,...k},show:k.show||null,k:JSON.stringify(k)};
 const hw={P:190,T:160,B:140,D:78,N:78,C:60},xs=[...k].map(c=>b.pos[c]);const a=Math.min(...xs.map(q=>q[0])),z_=Math.max(...xs.map(q=>q[0]));const show=Object.keys(b.pos).filter(i=>b.pos[i][0]>=a&&b.pos[i][0]<=z_);const l=Math.min(...show.map(i=>b.pos[i][0]-hw[i])),r=Math.max(...show.map(i=>b.pos[i][0]+hw[i]));const solo=k.length===1;const z=Math.min(solo?2.05:1.72,1920/(r-l+90));const y=show.reduce((m,i)=>m+b.pos[i][1],0)/show.length;const mid=b.W.x;
 return {t,fix:{x:(l+r)/2+(solo?Math.sign(mid-(l+r)/2)*70:0),z,gs:(solo?1838:1800)+y*z,push:.02},show,k}};
const SHX={1:'W',2:'P',3:'T',4:'W',5:'B',6:'PT',7:'B',8:'W',9:'W',10:'TB',12:'B',13:'W',14:{x:120,z:1.9,gs:1810,show:['P']},15:'T',17:'W',22:'B',24:'W',25:'W',26:'W',27:'T',28:'P',29:'W',30:'W',31:'PT',32:'W',33:'PT',34:'B',35:'W',36:{x:420,z:2.2,gs:1810,show:[]},37:'P',38:{x:330,z:1.9,gs:1810,show:['D','P','T']},39:'P',40:{x:1290,z:2.3,gs:1800,show:['C']},41:{x:640,z:2.3,gs:2715,show:[]},42:'B',43:'W',46:'P',47:'W',50:'P',51:{x:700,z:1.75,gs:1800,show:['T']},52:{x:836,z:2.6,gs:2130,show:[]},53:{x:700,z:1.75,gs:1800,show:['T']},54:'P',55:{x:720,z:1.75,gs:1800,show:['T']},56:'PT',57:'T',58:{x:1080,z:1.45,gs:1930,show:['B','C']},59:{x:1130,z:2.3,gs:2740,show:[]},60:'B',61:'P',62:'PT',63:{x:960,z:1.7,gs:1800,show:['B']},64:'W',65:'B',66:'W',67:'P',68:'PT',69:'P',70:'W',71:{x:640,z:2.3,gs:2715,show:[]},74:'W',75:'B',76:{x:470,z:1.62,gs:1790,show:['P','D','T']},77:{x:660,z:1.95,gs:1820,show:['T']},79:{x:660,z:1.95,gs:1820,show:['T']},81:'W',82:{x:470,z:2.2,gs:1810,show:[]},90:'W',91:{x:1390,z:1.5,gs:2000,show:[]},92:'W',93:'P',94:'T',95:'W',96:{x:560,z:1.42,gs:1800,show:['T','P']},97:'W',98:'W',99:'W',100:'PB',101:{x:700,z:1.8,gs:1815,show:['B']},102:'PB',103:{x:700,z:1.8,gs:1815,show:['B']},104:'T',106:'W',107:'W',108:'T',113:{x:1150,z:1.25,gs:1770,show:['T','C']},114:{x:1390,z:1.6,gs:2030,show:[]},115:'W',117:'W',118:'W',119:'P',120:'W',124:'PT',126:'N',127:'W',133:'W',134:'W',137:'P',138:'T',139:'W',140:'W',141:'W',142:'B',143:{x:740,z:2.1,gs:1840,show:['T']},145:'B',146:{x:740,z:2.1,gs:1840,show:['T']},148:{x:HX,z:7,gs:1580,show:[]},150:{x:740,z:2.1,gs:1840,show:['T']},152:'B',153:'W',159:{x:740,z:2.1,gs:1840,show:['T']},161:'W',163:{x:740,z:2.0,gs:1840,show:['T']},164:'W',166:{x:740,z:2.3,gs:1880,show:['T']},167:'W',168:'W',169:'W',170:'W',171:{x:HX+30,z:1.75,gs:2290,show:[]},173:'B',174:'W',176:{x:HX+30,z:1.75,gs:2290,show:[]},178:'W',179:'W',181:'PT',182:'W',183:'W',186:'T',188:'PT',189:'W',190:'P'};
const SHOTS=[];{let alt=0,last=null,lt=0;const push_=(k,t)=>{const s=mkShot(k,t);if(last&&s.k===last.k&&blkAt(t+1e-3)===blkAt(last.t+1e-3))return;SHOTS.push(s);last=s};
 const X=[];L.forEach((l,j)=>{const n=j+1;let k=SHX[n];const t=n===1?0:l.s-.14;if(!k){const s=l.who,o=L[j-1].who!==s?L[j-1].who:(L[j+1]||l).who;const b=blkAt(t+1e-3);const pr=[s,o].sort().join('');const two=pr==='PT'?(b.pos===POSK?'W':'PT'):pr==='BT'?(b.pos===POSF?'W':'TB'):pr==='BP'?(b.pos===POSK?'PB':'W'):'W';k=[s,two,s,'W'][alt++%4]}X.push([t,k])});
 /* olay çekimleri */X.push([sA(9)-1.0,'W'],[eA(16)+.05,{x:980,z:.92,gs:1700,push:0}],[tU,'W'],[sA(24)-.85,'W'],[eA(29)+.05,'W'],[tT,'W'],[tS,'W'],[tF,'W'],[eA(54)+.15,{x:720,z:1.75,gs:1800,show:['T']}],[sA(58)-.95,'W'],[eA(63)+.05,'W'],[eA(66)+.05,'W'],[sA(71)-.8,'W'],[tC,'W'],[tC2,'W'],[eA(106)+.1,'W'],[sA(114)-1.55,{x:1390,z:1.6,gs:2030,show:[]}],[eA(117)+.02,'W'],[tM,'W'],[tD,'W'],[eA(140)+.1,'W'],[tO,'W'],[eA(152)+.02,'W'],[eA(158)+.1,{x:HX,z:7,gs:1580,show:[]}],[eA(162)+.1,{x:740,z:2.0,gs:1840,show:['T']}],[eA(165)+.3,{x:740,z:2.3,gs:1880,show:['T']}],[tG,'W'],[tH,'W'],[eA(182)+.1,{x:985,z:1.8,gs:2560,show:null}],[eA(188)+.1,'W'],[eA(190)+.25,'W']);
 X.sort((a,b)=>a[0]-b[0]);for(const [t,k] of X)push_(k,t);SHOTS.forEach((s,i)=>{s.shot='two';s.on=['P'];if(i)s.tr='cut'})}
function SHN(t){let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-9)s=q;else break;return s}
/* ---------- nesneler ---------- */
const kAt=sA(54)+2.0,kSn=eA(54)+.72,kRt=eA(62)+.1;
const USTA={size:30,obj:(k,t)=>OPOS(k,t),noBlink:[[eA(162),sA(167)]],points:[{who:'P',hand:1,t0:sA(121)+.9,t1:eA(126),p:t=>[316,352+5*sn_(t*31)*(t>sA(124))]},{who:'T',hand:0,t0:sA(121)+1.1,t1:eA(126),p:t=>[352,350+5*sn_(t*31)*(t>sA(124))]}],holds:[{o:'KO',who:'T',hand:1,grip:'left',reach:kAt,grab:kAt+.55,rel:kRt,out:.3,stay:0,k:1},{o:'TS',who:'T',hand:1,grip:'left',reach:sA(107)+.6,grab:sA(107)+1.1,rel:sA(111)-.1,out:.3,stay:0,k:1}]};
function OPOS(k,t){if(k==='KO'){if(t<kSn)return [LV-4*sn_(clamp((t-kAt-.55)/(kSn-kAt-.55))*PI*6),186,0];const u=easeOut(clamp((t-kSn)/.4)),h=[lerp(LV,790,u),lerp(186,225,u)+4*sn_(t*4)];if(t<kRt)return [h[0],h[1],0];const v=clamp((t-kRt)/.45);return [lerp(790,LV,v),lerp(225,186,v)+120*sn_(v*PI),0]}
 if(k==='TS')return [1150,215+(t>sA(108)?26*Math.abs(sn_((t-sA(108))*6))*(t<eA(108)?1:0):0),0];return [0,0,0]}
const LTf=t=>{const c=cam(t);return `translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`};const Yw=a=>GY-a;
/* tıkırtı: üçlü vuruş zamanları */
const TKN=[[.95,985,610,1.1],[sA(8)-.1,985,610,1.1],[sA(9)-.95,985,610,1.4],[sA(47)-.95,455,30,1],[sA(47)+1.4,455,30,.9],[sA(120)-.95,1090,120,1.2],[sA(120)+1.8,1090,120,1],[sA(134)-.95,680,430,1.7]];
const tikAll=t=>TKN.map(([a,x,y,s])=>t>a-.1&&t<a+1.5?GI.tik(x,y,t,[a,a+.26,a+.52],s):'').join('');
const dark0=t=>{let k=0;for(const [a,b] of [[.18,.42],[.62,.8],[sA(1)+1.5,sA(1)+1.9],[sA(1)+2.4,sA(1)+2.75],[eA(3)+.02,eA(3)+.4],[eA(7)-.2,eA(7)+.15],[sA(11)+1.2,sA(11)+1.5]])k=Math.max(k,Math.min(clamp((t-a)/.06),clamp((b+.1-t)/.1)));return k};
const LMP=t=>{const f=(a)=>1-clamp((t-a)/.12);const fl=a=>t<a-.5?1:t<a?(Math.sin(t*50)>0?1:.2):0;
 if(t>=tH){const z=sA(187)+.4,g=(sA(189)-1.2-z)/4.2;return [0,1,2,3,4].map(i=>1-clamp((t-(sA(189)-1.35+(-i)*.28))/.12))}
 const on=t0=>clamp((t-t0)/.12);const w7=[2,4,6].map(i=>wA(167,i)),w8=[0,1].map(i=>wA(168,i));
 const off=[sA(164)-.75,sA(127)-.6,sA(71)-.45,sA(71)-.7,-9];return [0,1,2,3,4].map(i=>{const o=i===4?0:fl(off[i]);const n=on([...w7,...w8][i]);const ex=i===0&&t>sA(153)-.4&&t<off[0]?(Math.sin(t*23)>-.3?1:.35):1;return Math.max(o*ex,n)})};
const coldF=t=>clamp((t-sA(74)+.8)/(sA(79)-sA(74)))*.92;
const mDuz=t=>(t-tT)*.35+(t>tS?1.7*Math.min(t-tS,.6)**2/.6*1+(t>tS+.6?(t-tS-.6)*3.6:0):0);
/* merdiven adımı */
const MW=[[tM+.3,sA(118)+.2,1],[eA(119)+.1,sA(120)-.95,0],[eA(121)-.4,sA(124)-.2,0],[eA(126)-.2,sA(127)-.75,0],[eA(129),sA(131)-.2,0],[eA(131)-.4,tD+.1,0]].map(([a,b])=>[a,b,Math.max(1,Math.round((b-a)/.62))]);
const mv=t=>{let v=0;for(const [a,b,n] of MW)v+=n*clamp((t-a)/(b-a));return v};
const rv=t=>(t-tG)*1;
const hR=t=>{let r=30;const e=(a,d,v)=>{r=lerp(r,v,easeIO(clamp((t-a)/d)))};e(sA(152)+.6,.8,25);e(sA(159)-.95,.6,20);e(sA(160),.8,17);e(sA(167)-.6,.6,30);e(sA(168),.8,46);e(sA(169)-.9,1.3,165);return r};
const hL=t=>{let l=.55;const e=(a,d,v)=>{l=lerp(l,v,clamp((t-a)/d))};e(sA(152)+.6,.8,.42);e(sA(159)-.95,.6,.3);e(sA(160),.8,.18);e(sA(164)-.8,.3,0);e(eA(165)+.5,1.2,.3);e(sA(167)-.5,.7,.8);e(sA(168),.8,1);return l};
const hP=t=>{const u=easeIO(clamp((t-sA(163)+1.0)/.7)),v=easeIO(clamp((t-sA(169)+.9)/1.2));let x=lerp(HX,806,u),a=lerp(34,140,u);x=lerp(x,HX+30,v);a=lerp(a,520,v)+(v>.5?10*sn_(t*1.7):0);return [x,a]};
const hM=t=>t<sA(153)?(t>sA(146)+1&&t<sA(148)?'look':'sad'):t<sA(163)?'sad':t<sA(164)-.8?'look':t<sA(166)+1.9?'shut':'happy';
const roomL=t=>t<sA(164)-.8?.12*clamp(hL(t)*2):t<sA(167)-.5?0:t<sA(168)?.55*clamp((t-sA(167)+.5)/1.5)+.0:lerp(.55,1,clamp((t-sA(168))/2));
const BL_=(id,t)=>{const o=POS(t);if(id==='P')CUR='P';return bodyCommon(id,t,o,DNA[CAST[id].rig])};
const onBody=(id,t,g)=>{if(hiddenAt(id,t))return '';const b=BL_(id,t);const z=cam(t).z;return `<g transform="translate(${b.px} ${b.py}) rotate(${b.rot}) scale(${z*b.sx} ${z*b.sy})">${g}</g>`};
const iceOn=sA(12)+.5;
const suits=t=>{if(t<iceOn||t>tF+3)return '';const k=t<iceOn+.35?back(clamp((t-iceOn)/.35)):1,m=t>tF+1.2?clamp((t-tF-1.2)/1.6):0;let h='';for(const [id,a,b,mm,c] of [['P',180,345,1,0],['T',150,310,0,1],['B',128,330,0,0]])h+=onBody(id,t,`<g transform="scale(${k} ${k*(1-m*.85)})" opacity="${1-m*m}">${GI.ice(a,b,mm,c)}</g>`+(m>0?`<ellipse cy="6" rx="${a*(.6+m*.6)}" ry="${22*m}" fill="#9FDFF5" stroke="#5FB4E6" stroke-width="5" opacity="${1-clamp((t-tF-2.5)/.5)}"/>`:''));return h};
const puffA=(x,a,t,t0,n=8,s=1,c='#FFF')=>{let h='';for(let i=0;i<n;i++){const u=(t-t0-i*.012)/.7;if(u<0||u>1)continue;const an=i*2.4;h+=`<circle cx="${x+Math.cos(an)*(30+120*easeOut(u))*s}" cy="${Yw(a+Math.sin(an)*(24+70*easeOut(u))*s+40*u)}" r="${(28+14*u)*s*(1-u*.4)}" fill="${c}" stroke="${INK}" stroke-width="4" opacity="${1-u*u}"/>`}return h};
const starB=(x,a,t,t0,s=1)=>{const u=(t-t0)/.45;if(u<0||u>1)return '';let h='';for(let i=0;i<9;i++){const an=i/9*6.28+.3,r=(40+170*easeOut(u))*s;h+=GN.star(x+Math.cos(an)*r,Yw(a)+Math.sin(an)*r,(26-14*u)*s,i%2?'#FFE14F':'#FFF',1-u*u)}return h};
/* ekmekler */
const TOA=[0,1,2].map(i=>wA(106,[1,3,5][i])+.12);
const toasts=t=>{let h='';TOA.forEach((a,i)=>{const T1=.55,b=a+T1,T2=.8;const x1=1390,y1=300+i*20,x2=[285,1150,-215][i],y2=[352,215,14][i];const back_=eA(106)+.25+i*.32;if(t<a)return;if(t<b){const u=(t-a)/T1;h+=GI.toast(lerp(800,x1-150,u),Yw(lerp(130,y1,u)+260*sn_(u*PI)*.8),1.15,u*400,0)}else if(t<back_)h+=GI.toast(x1-60+i*60,Yw(y1-30+i*40),1.05,20*i+8*sn_(t*30),0);else{const u=clamp((t-back_)/T2);if(i===1&&t>sA(107)+1.05)return;if(t>sA(111)+.3&&i!==1)return;h+=GI.toast(lerp(x1-60,x2,u),Yw(lerp(y1,y2+22,u)+330*sn_(u*PI)),1.15,u*720,1)}});return h};
const TB_={c:['#3F7BFF','#7FB8FF','#3E6FE0']},TG_={c:['#2FA84A','#8FE07A','#37A04E']},TP_={c:['#B23FD0','#FF8FC4','#7A45D8']};
const toneF=t=>{const a=sA(58)-.75,g=sA(59)-.25,p=sA(64)-1.45,e=sA(71)-.6;if(t<a||t>e+.4)return {};if(t<g)return {tc:TB_.c,tk:clamp((t-a)/.3)};if(t<p)return {tc:TG_.c,tk:1};return {tc:TP_.c,tk:1-clamp((t-e)/.4)}};
const diskoF=t=>{const a=sA(64)-1.4,e=sA(71)-.6;return t<a||t>e+.3?0:Math.min(clamp((t-a)/.7),clamp((e+.3-t)/.3))};
const ekrF=t=>{const a=sA(58)-.75;if(t<a-.3||t>eA(63)+.2)return undefined;return t<a?null:t<sA(59)-.25?'#2F6BFF':'#4FC63F'};
const yawnF=t=>clamp((t-sA(24)+.85)/2.6)*.55+.45*clamp((t-sA(26)+.6)/1.2);
const swal=t=>clamp((t-eA(29)-.05)/1.35);
const SCENE={
 room:t=>{
  if(t<tU||t>=tH){const e=t>=tH;const wk=(t>wA(3,5)-.1&&t<wA(3,5)+.6)||(e&&t>sA(183)-.85&&t<sA(183)+.1);const k=e?.62*easeIO(clamp((t-sA(189)+1.3)/.25)):dark0(t);const T0=eA(16)+1.25,ry=!e&&t>T0?900*(t-T0)**2:0;
   return GI.bahce(t,k,GI.sun(985,610,112*(e?1.12:1),t,{dark:k,wink:wk,lx:-.7,ly:.7,lid:k>.3?1:0,smile:e}),{ry})}
  if(t<tT){const u=swal(t),yw=yawnF(t);const s=1+13*u*u*u;const a=470,r=300+30*clamp((t-sA(26))/6);const base=GI.uzay(t,{sx:1500,sa:a,sr:r,v:1+u*3,yawn:yw,lid:t<sA(22)?.35+.15*sn_(t*.9):lerp(.5,.72,yw),pull:clamp((t-sA(26)+.5)/.6)})+(u<.75?`<path d="M-50 1500 L-22 ${Yw(284)} H78 L120 1500Z" fill="url(#gRd)" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`:'');
   return u>0?`<g transform="translate(${1500*(1-s)+(-860*u*u)} ${Yw(a-190)*(1-s)+(200*u*u)}) scale(${s})">${base}</g>`:base}
  if(t<tF)return GI.tunel(t,mDuz(t),clamp((t-tS+.2)/.6));
  if(t<tK)return GI.fabrika(t,{L:LMP(t),cold:coldF(t),stop:t>sA(74)-.8,ekran:ekrF(t),disco:diskoF(t),...toneF(t),n:9,m:t<sA(64)-1?'work':t<sA(71)-.6?'dance':t<sA(74)-.8?'happy':t>sA(82)-.8&&t<sA(83)+1?(i=>i%3?'sad':'happy'):'sad'})+GI.lever(LV,t,{gone:t>=kSn&&t<kRt+.45,an:t<kSn?6*sn_(clamp((t-kAt-.55)/(kSn-kAt-.55))*PI*6):t<sA(63)+1.2?0:t<sA(63)+2.1?26*easeIO(clamp((t-sA(63)-1.2)/.5)):lerp(26,-34,easeIO(clamp((t-sA(63)-2.1)/.8)))});
  if(t<tC||(t>=tC2&&t<tM)){const op=easeIO(clamp((t-eA(115)-.05)/1.3));return GI.kapi(t,{cold:.92*(1-op),stop:1,lockF:t>sA(113)+.8,lockJ:t>sA(114)-1.5&&t<sA(114)-.55?1:(t>TOA[0]+.5&&t<TOA[2]+.8?.6:0),unl:t>sA(114)-.5,wheel:clamp((t-sA(114))/2.2),open:op,sm:op>.3?'happy':'sad'})}
  if(t<tC2)return GI.kanal(t,t>eA(97)?-(t-eA(97))*9:(t-tC)*.9);
  if(t<tD)return GI.merdiven(t,mv(t),{panel:t>sA(127)-1.2?LMP(t):null});
  if(t<tO){const op=t<sA(140)?0:t<eA(140)?.1*clamp((t-sA(140))/1.6):.1+.9*easeIO(clamp((t-eA(140)-.05)/1.0));return GI.devkapi(t,op,{lit:clamp(op*3)})}
  if(t<tG){const [x,a]=hP(t);const rg_=t>sA(177)+1?clamp((t-sA(177)-1)/1.2):0;let rb='';if(rg_>0)['#FF5F6D','#FF9F43','#FFE14F','#6FDB6F','#4FB3FF','#9B7BFF'].forEach((c,j)=>{const r=760-j*38;rb+=`<path d="M${x+300-r} 1500 A${r} ${r} 0 0 1 ${x+300+r} 1500" fill="none" stroke="${c}" stroke-width="40" stroke-dasharray="${rg_*3.15*r} 9999"/>`});
   return GI.oda(t,roomL(t),{hx:x,ha:a,sparks:sA(170)-.4})+rb+(hR(t)>60||t<sA(163)-1?GI.heart(x,a,hR(t),t,{m:hM(t),light:hL(t),lx:t>sA(146)?-.8:0,ly:-.6,fast:t>eA(165)&&t<sA(168)}):'')}
  return GI.gok(t,rv(t))+GI.rbow(t,rv(t))},
 props:(t,o)=>{let w='';
  if(t>=tU&&t<tT){const u=swal(t);w+=u>.75?'':GN.hull(t,0)}
  if(t>=tT&&t<tF)w+='';
  if(t<tU){const g=t>sA(5)-.2&&t<eA(7)+.25;if(g)w+=''}
  if(t>=tF&&t<tK){w+=`<g transform="translate(1300 1500) scale(1.75)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M-44 -34 L-32 8 H32 L44 -34 Q0 -14 -44 -34Z" fill="url(#iTeal)"/><path d="M-37 -14 Q0 4 37 -14" fill="none" stroke="#FFF" stroke-width="4" opacity=".6"/></g>`;if(!vis_('C',t))w='';
   if(t>=kSn&&t<kRt+.45){const p=OPOS('KO',t);w+=vis_('T',t)?`<g transform="translate(${p[0]} ${Yw(p[1]-60)}) rotate(${t>kRt?0:12})">${GI.stick()}</g>`:''}}
  if(t>=sA(101)-.5&&t<sA(111)+.2&&t<tM){const J=Math.max(0,...TOA.map(a=>t>=a&&t<a+.25?1-(t-a)/.25:0));w+=`<g transform="translate(0 ${-60*(1-back(clamp((t-sA(101)+.5)/.3)))})">${GI.toaster(800,0,t,J)}</g>`+toasts(t);if(t>sA(107)+1.05&&t<sA(111)-.1&&vis_('T',t)){const p=OPOS('TS',t);w+=GI.toast(p[0]+18,Yw(p[1]),1.15*(t>sA(108)+1?.85:1),10,1)}}
  if(t>=tO&&t<tG&&hR(t)<=60&&t>=sA(163)-1){const [x,a]=hP(t);w+=GI.heart(x,a,hR(t),t,{m:hM(t),light:hL(t),lx:-.8,ly:-.5,fast:t>eA(165)&&t<sA(168)})}
  if(t>=sA(184)-.3&&vis_('T',t)){const k=clamp((t-sA(184)+.3)/.5),y=track('T',t),r=26;w+=`<circle cx="${y.x+70}" cy="${Yw(y.y+84)}" r="${70+12*sn_(t*7)}" fill="url(#iGl)" opacity="${k}"/>`+(t>sA(186)+1.2?GI.heart(y.x+74,y.y+96+6*sn_(t*9),24*back(clamp((t-sA(186)-1.2)/.35)),t,{m:'happy',light:1}):'')}
  let s='';
  for(const [a,b,sp] of [[sA(5)-.1,eA(7)+.15,0],[sA(22)-.2,eA(22)+.35,0],[sA(136)-.2,eA(136)+.15,1],[sA(145)-.2,eA(145)+.15,1]])if(t>a&&t<b&&!hiddenAt('B',t)){const y=track('B',t);s+=GI.gauge(y.x+110,y.y+150,t,sp?t*14:sn_(t*3)*.9,6*sn_(t*2.2))}
  if(t>=sA(38)-.5&&t<tM&&!(t>=tC&&t<tC2)&&vis_('D',t)&&t>tF){const y=track('D',t);const u=clamp((t-sA(38)+.5)/.5);s+=GI.spark(y.x-78+(1-u)*-160,y.y+78+60*sn_(u*PI)+5*Math.abs(sn_(t*8)),.62,t,{i:2,m:'happy'})}
  return `<g transform="${LTf(t)}">${w}</g>`+suits(t)+`<g transform="${LTf(t)}">${s}</g>`+(vis_('T',t)&&(t<tM||vis_('P',t))?frontHands(t):'')},
 fx:t=>{let h=tikAll(t);
  h+=['P','T','B'].map(i=>t<tU&&!hiddenAt(i,t)?puffA(POSD[i][0],150,t,iceOn-.05,9,1.25,'#DFF6FF'):'').join('');
  h+=starB(LV,190,t,kSn,1)+starB(610,560,t,sA(71)-.7,.9)+starB(825,560,t,sA(71)-.45,.9);
  for(const x of [120,590,1080])h+=puffA(x,10,t,tF+.35,6,.8,'#FFF3C4');h+=puffA(620,20,t,FL_,8,1.3)+starB(620,420,t,FL_+.1,1.4);h+=starB(1390,290,t,sA(114)-.5,1.6);
  TOA.forEach((a,i)=>{h+=starB(1330,300+i*20,t,a+.55,.7)});
  for(const x of [120,620,1070])h+=puffA(x,10,t,tH+.42,6,.8,'#FFF8E2');
  if(t>sA(167)-.4&&t<sA(169)+1.5&&t>tO){const [x,a]=hP(t);h+=starB(x,a,t,sA(168),1.4)+starB(x,a,t,sA(169)-.2,2.6)}
  return `<g transform="${LTf(t)}">${h}</g>`},
 front:t=>t>=tT&&t<tF?'':'',
 back:t=>t>=tT&&t<tF?GI.oluk(t,mDuz(t),clamp((t-tS+.2)/.6)):'',
 overlay:(T,t)=>{let h='';const R_=(c,o)=>o>.003?`<rect x="-420" y="840" width="1920" height="1080" fill="${c}" opacity="${o}"/>`:'';
  if(t>tT-.5&&t<tT+.4)h+=R_('#4A0A2A',t<tT?clamp((t-tT+.45)/.35):1-clamp((t-tT)/.4));
  h+=R_('#1A0A38',.52*Math.min(clamp((t-sA(164)+.8)/.3),clamp((sA(167)-t)/.6)));
  if(t>tF-.35&&t<tF+.3)h+=R_('#FFF6D0',t<tF?clamp((t-tF+.35)/.3):1-clamp((t-tF)/.3));if(t>tM-.5&&t<tM+.35)h+=R_('#FFFBE8',t<tM?clamp((t-tM+.5)/.4):1-clamp((t-tM)/.35));if(t>tO-.45&&t<tO+.35)h+=R_('#FFF6D0',t<tO?clamp((t-tO+.45)/.4):1-clamp((t-tO)/.35));if(t>tG-.3&&t<tG+.3)h+=R_('#FFF',1-Math.abs(t-tG)/.3);if(t>tH-.2&&t<tH+.2)h+=R_('#FFF',1-Math.abs(t-tH)/.2);
  if((t>tF+.6&&t<tG)||t>sA(187)-.4)h+=GI.hud(LMP(t),t);return h},
 fade:t=>clamp((t-(DD-.55))/.5),
 shakes:[[kSn,9],[FL_,20],[FL_+.12,14],[sA(71)-.7,12],[sA(71)-.45,12],[tF+.35,14],[tH+.42,14],[eA(16)+1.25,8,40,1.5],[sA(26)-.5,6,38,.35],[tT-.3,16],[sA(69)+.3,6,44,.5],[sA(70)+.2,8,44,.5],[eA(140),10,40,1.2],[sA(114)-.5,8],[sA(134)-.95,9],[sA(134)-.69,9],[sA(134)-.43,9],[TOA[0]+.55,5],[TOA[1]+.55,5],[TOA[2]+.55,7]],
 qaAllow:(t,id,k)=>k==='overlap'&&(t>tC2&&t<sA(100)+.6)||(t>eA(117)&&t<tM)||(t>eA(16)&&t<tU)};

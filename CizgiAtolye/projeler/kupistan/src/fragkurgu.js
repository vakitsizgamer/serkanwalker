/* Kupistan dikey fragman kurgusu: k bolum, a-b film zamani, c kamera izi [[film_t, spec|[[p,h,fov],[p,h,fov]]]..], m altyazi, w konusan, ust: buyuk yazi [metin, bas, bit, y] (cekim icindeki sn) */
const sst=(a,b,t)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)},cz=t=>-16+26.6*sst(454.59,457.84,t);
const X=-6.5,GX=X+6.6,GZ=20.4,PX=-13;
export const FR=[
 {k:1,g:['DNC'],a:.55,b:3.55,w:'P',m:'Düşüyoruz! Herkes birbirine tutunsun!',c:[[.55,'PT:e=.42,a=.18,f=62,z=1.0,t=1,y=-1.5'],[1.72,'HB:e=.34,a=-.1,f=62,z=1.05,t=1,y=-1.6']],ust:['OYUNUN İÇİNE|DÜŞTÜLER!',.25,2.85,430]},
 {k:1,g:['CN'],a:34.06,b:36.66,w:'P',m:'Çıkış yüzüncü günde. Canınız ortak.',c:[[34.06,[[[-5.7,3.0,45.8],[-6.05,17.2,10],80],[[-5.7,3.0,45.3],[-6.05,17.6,10],79]]]]},
 {k:1,g:['PTHBNC'],a:53.9,b:56.27,w:'B',m:'Fener tamamen sönerse oyun biter.',c:[[53.9,'D:a=.24,z=1.35,y=-.42']],ust:['TEK CAN!',.35,2.3,430]},
 {k:2,g:['PHB'],a:87.62,b:91.02,w:'T',m:'Ben de kazma yaptım! Ucuna kocaman bir balık taktım!',c:[[87.62,'T:z=1.95,y=-.6']]},
 {k:3,g:['B',1e9,161.55],a:160.84,b:163.25,w:'B',m:'Kaçın, ev çöküyor!',c:[[160.84,'B:z=1.15,y=-.4'],[161.55,[[[X+1.1,3.6,45.4],[X-.1,4.3,25],80],[[X+.9,3.5,45.0],[X-.1,3.9,25],79]]]]},
 {k:4,g:['GPDHB',195.75],a:194.4,b:196.92,w:'T',m:'Pofi, ağaçların arasında biri duruyor.',c:[[194.4,'T:z=1.45,y=-.5'],[195.75,[[[X+2.0,2.4,36],[GX-.1,3.2,GZ],46],[[X+3.2,2.4,32],[GX-.1,3.2,GZ],42]]]]},
 {k:4,a:206.75,b:208.1,w:'G',m:'Ka... ma...',c:[[206.75,[[[X+3.4,2.4,31.2],[GX-.6,2.6,GZ+1.4],46],[[X+3.7,2.4,30.4],[GX-.6,2.75,GZ+1.4],45]]]]},
 {k:4,g:['HDTNC',1e9,235],a:233.72,b:237.62,w:'B',m:['Yerin altına inen bir basamak.','Birisi gece burayı kazmış!',235.7],c:[[233.72,'B:z=1.2,y=-.4'],[235.0,[[[PX+.5,9.2,43],[PX+.1,.6,28.6],50],[[PX+.2,8.6,42],[PX+.1,.3,28.6],50]]]],ust:['KİM KAZIYOR?',2.05,3.85,430]},
 {k:6,a:372.66,b:374.28,w:'T',m:'Ellerinizi havaya kaldırın!',c:[[372.66,[[[-.7,3.3,12.2],[0,2.6,-1],56],[[-.4,3.2,10.8],[0,2.6,-1],54]]]]},
 {k:7,a:401.92,b:403.56,w:'H',m:'Göbeğim dallara takıldı!',c:[[401.92,'H:z=1.45']]},
 {k:8,a:453.98,b:455.98,w:'B',m:'Pıtır! Zemin çatlıyor!',c:[[453.98,'B:z=1.2,y=-.4'],[454.72,t=>[[2.0,6.2,cz(t)+12],[.8,.2,cz(t)-1],61]]]},
 {k:12,a:649.56,b:653.2,w:'B',m:['Ama önünde Koca Moloz duruyor!','Dağ kadar büyük!',651.75],c:[[649.56,'B:z=1.25,y=-.4'],[650.75,[[[-5.6,1.7,27.2],[-6,4.6,17],84],[[-5.7,1.5,26.4],[-6,5.0,17],84]]]]},
 {k:12,g:['PTHB',736.2],a:734.98,b:738.4,w:'T',m:['Fıstık? Işığımız nereye gitti?','Oyun bitti mi?',737.4],c:[[734.98,'D:z=1.3,y=-.45'],[736.2,'T:z=1.25,y=-.45']]},
 {k:4,a:199.55,b:202.15,son:1,c:[[199.55,[[[X+3.0,2.2,33.4],[GX-.2,2.75,GZ],52],[[X+3.6,2.3,31.6],[GX-.2,2.85,GZ],50]]]]}];
let z=0;for(const s of FR){s.t0=z;z+=s.b-s.a;s.t1=z}export const SURE=z;

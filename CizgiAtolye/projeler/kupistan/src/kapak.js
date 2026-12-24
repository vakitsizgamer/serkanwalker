/* kapak: 1280x720, ?n=1|2 */
import {T} from './ortak.js';import {Kisim,W,H,R} from './motor.js';import {MT,par3} from './dunya.js';import {KH,FEN} from './b1.js';import {TEPE} from './b12.js';import {balikKazma} from './esya.js';import {kubo,gecegoz,moloz} from './yeni.js';import {ust} from './kapakust.js';
document.body.appendChild(R.domElement);const n=+(new URLSearchParams(location.search).get('n')||1),t=652;
const k=new Kisim({r:[165,165],hava:KH,t0:640,t1:670});TEPE(k);k.ekip('P','T','H','B','D','N','C');FEN(k);k.oy('K',kubo(k.S));k.oy('Z',moloz(k.S),{by:5.02});k.oy('G',gecegoz(k.S),{by:1.62});
const Y=n===1?{T:[-6.9,34.0],P:[-9.7,33.2],D:[-4.7,34.6],H:[-3.0,31.4],B:[60,-60],K:[-.3,30.6],N:[60,-62],C:[60,-64],G:[40,-30],Z:[-3.6,19.5]}:{T:[-7.3,34.3],P:[-9.9,32.6],G:[-3.9,31.4],D:[-5.3,34.7],H:[60,-66],B:[-1.5,31.4],K:[60,-68],N:[60,-62],C:[60,-64],Z:[60,-60]};
for(const i in Y){k.yer(i,...Y[i]);k.bak(i,640,i==='Z'?'T':'cam')}k.duy('PHBKDN',640,'korku').duy('T',640,'saskin').duy('C',640,'saskin').duy('Z',640,'kizgin');k.kol('PHB',640,'kork').kol('T',640,'yuk');k.ozel('G',(s)=>{s.ac3=[1,1,1];s.kol=[[.9,.5,.6],[.9,.5,.6]]});k.ozel('P',s=>{s.ac=.8});k.ozel('T',s=>{s.ac=.8});
const kz=balikKazma(1.1);k.elde('T',640,670,1,kz,{p:[.05,.45,.1],r:[.1,0,-.3]});
k.KAM.push([640,(()=>{const q=n===1?[[-5.9,2.3,41.0],[-5.2,3.5,20],46]:[[-6.0,2.0,40.4],[-5.7,2.8,24],45];return [q,q]})()]);k.kur1();k.ciz(t);ust(n);window.hazir=true;

/* bu bölümde nesne yolları balistik/çözümlü: FZ yerine OPOS kullanılır */
FZ.at=(k,t)=>OPOS(k,t);FZ.run=()=>{FZ.ready=true};FZ.ready=true;
{const b0=blinkAt;const NB=[[3,3.6],[6.9,7.8],[13.2,14.3],[16.9,19.2],[21,22.6],[28.4,30]];blinkAt=(id,t,e)=>NB.some(q=>t>q[0]&&t<q[1])?false:b0(id,t,e)}
/* tutan el nesneden ayrılmaz: gövde koruması tutuş sırasında eli itmez */
{const g0=HG.guard;HG.guard=(c,kind,hands,obs)=>{const id=kind==='P'?CUR:'T',g=g0(c,kind,hands,obs);return hands.map((h,i)=>{const q=handGoal(id,i,TNOW);return q&&q.w>.01?[lerp(g[i][0],h[0],q.w),lerp(g[i][1],h[1],q.w)]:g[i]})}}

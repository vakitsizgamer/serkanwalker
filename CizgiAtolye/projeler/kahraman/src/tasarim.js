/* kostüm tasarım karesi */
const CAST={PA:{rig:'pofi',x:200,scale:1,amp:'P'},PH:{rig:'pofi',x:985,scale:1.05,amp:'H'},T:{rig:'pitir',x:575,scale:1.62,amp:'T'},B:{rig:'bidik',x:205,y:640,scale:1.05,amp:'B'},C:{rig:'cat',x:1085,y:812,scale:1.45}};
const KAHR={PA:()=>1,PH:()=>1,T:()=>1,B:()=>1,ucus:()=>1,C:()=>5};
const TL={PA:[{t:0,emo:'focus',look:'CAM',H:'hips'}],PH:[{t:0,emo:'proud',look:'CAM',H:'wave2'}],T:[{t:0,emo:'anger',look:'CAM',H:'hips'}],B:[{t:0,emo:'happy',look:'CAM',H:'gesture'}],C:[{t:0,emo:'happy',look:'CAM'}]};
const OBJ={};const USTA={size:34,obj:()=>[0,0,0],holds:[],points:[],noBlink:[[0,9]]};
const SHOTS=[{t:0,shot:'two',on:['PA'],fix:{x:620,z:.72,gs:1560,push:0}}];
const LTf=t=>{const c=cam(t);return `translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`};
const SCENE={room:t=>SEH.room(t),noCap:()=>true,props:t=>{const z=cam(t).z,a=KST.el.PA,h=KST.el.PH;const H=[h[1][0]+6,h[1][1]];const tip=[H[0]+20*z,H[1]-160*z];
 return `<g transform="translate(${a[0][0]+8} ${a[0][1]-10}) scale(${z*.98})">${KST.kalkan(112,-14)}</g>`+KST.simsek([tip[0]-170,-40],[tip[0],tip[1]-40*z],t,{w:10,dal:6})+`<g transform="translate(${H[0]} ${H[1]}) rotate(8) scale(${z})">${KST.cekic(t,1)}</g><circle cx="${H[0]}" cy="${H[1]}" r="${29*z}" fill="#38A9C4" stroke="${INK}" stroke-width="${9*z}"/>`+[0,1,2].map(i=>KST.simsek([h[0][0]+i*60,h[0][1]+30-i*50],[h[0][0]+90+i*70,h[0][1]+110-i*60],t+i*.3,{n:i+5,w:3.5,dal:1,am:.7})).join('')}};

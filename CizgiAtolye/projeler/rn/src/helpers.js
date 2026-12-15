function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#F6E3C8"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#EBCFA8')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#E3C59C');
 for(let z=-500;z<RZ;z+=110){h+=poly([[-RX+1,320,z],[-RX+1,RY,z],[-RX+1,RY,z+55],[-RX+1,320,z+55]],'#F3DABA')+poly([[RX-1,320,z],[RX-1,RY,z],[RX-1,RY,z+55],[RX-1,320,z+55]],'#EDD3AE')}
 h+=rectW(-RX,0,RX,RY,RZ,'#FBEBD3');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#F6E0C2');
 h+=rectW(-RX,0,RX,300,RZ-2,'#3E9C8E')+rectW(-RX,300,RX,330,RZ-3,'#5FC3B3');
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,300,RZ],[-RX+1,300,-600]],'#368A7E')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,300,RZ],[RX-1,300,-600]],'#317F74');
 h+=rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>'+rectW(-RX,40,RX,170,RZ-3.5,'url(#aoW)');
 /* tablolar */
 h+=rectW(-1080,1000,-760,1300,RZ-3,'#E8A35A',`stroke="${INK}" stroke-width="4"`)+rectW(-1055,1025,-785,1275,RZ-4,'#FFE1B0');
 {const p=P3(-920,1150,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle cy="20" r="60" fill="#FF8FA3" stroke="${INK}" stroke-width="6"/><path d="M-30 -30 q30 -60 60 0" fill="#9BE15D" stroke="${INK}" stroke-width="6"/></g>`}
 h+=rectW(760,1050,1080,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(785,1075,1055,1305,RZ-4,'#2A1E5C');
 {const p=P3(920,1190,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M0 -60 L18 -18 L62 -18 L26 8 L40 52 L0 26 L-40 52 L-26 8 L-62 -18 L-18 -18Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`}
 h+=machineWall(t);
 /* zemin */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#D9A066');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#B97E48" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*760,2,RUG.Z+Math.sin(u)*330]);b.push([RUG.X+Math.cos(u)*680,3,RUG.Z+Math.sin(u)*280])}h+=poly(a,'#E8735A',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#FFD3A6" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function pool(X,Z,r){const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;const p=P3(X+Math.cos(u)*r,1,Z+Math.sin(u)*r*.6);a.push(p[0].toFixed(1)+','+p[1].toFixed(1))}return a.join(' ')}
function sweatD(o,k,t){const f=o[k];if(!f.vis)return '';const ht=headTop(o,k);let h='';for(let i=0;i<2;i++){const ph=((t*2+i*.5)%1);h+=`<path transform="translate(${ht[0]+(i?1:-1)*120*f.s} ${ht[1]+60*f.s+ph*60}) scale(${f.s*1.4})" d="M0 -18 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${INK}" stroke-width="4" opacity="${1-ph}"/>`}return h}
function machineWall(t){let h='';const Z=RZ-3.2;
 h+=rectW(-560,900,-20,1500,Z,'#FFF6E0',`stroke="${INK}" stroke-width="6"`)+rectW(-530,930,-50,1470,Z-.2,'url(#skyG)');
 h+=rectW(-295,930,-275,1470,Z-.4,'#FFF6E0')+rectW(-530,1190,-50,1210,Z-.4,'#FFF6E0');
 h+=poly([[-600,1500,Z-.6],[-470,1500,Z-.6],[-470,880,Z-.6],[-600,840,Z-.6]],'#E8735A',`stroke="${INK}" stroke-width="4"`)+poly([[20,1500,Z-.6],[-110,1500,Z-.6],[-110,880,Z-.6],[20,840,Z-.6]],'#E8735A',`stroke="${INK}" stroke-width="4"`);
 return h}

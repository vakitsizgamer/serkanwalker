/* ===== 2.5D turn system: body silhouette stays round, features travel around the sphere and get clipped by the outline ===== */
function wrapEl(el){const g=document.createElementNS(NS,'g');el.parentNode.insertBefore(g,el);g.appendChild(el);return g}
const sph=(cx,cy,rx,ry,k=.95)=>y=>rx*Math.sqrt(Math.max(0,1-((y-cy)/ry)**2))*k;
function mkFeat(g,bx,by,Rf,cx){const R=Math.max(1,Rf(by));return {g,bx,by,R,cx,phi:Math.asin(clamp((bx-cx)/R,-1,1))}}
function applyFeat(f,th,minS=.32){const p=f.phi+th,x=f.cx+f.R*Math.sin(p),d=Math.cos(p);
 if(Math.abs(th)<1e-4){f.g.removeAttribute('transform');f.g.style.display='';return}
 f.g.setAttribute('transform',`translate(${x.toFixed(2)} 0) scale(${Math.max(minS,d).toFixed(3)} 1) translate(${-f.bx} 0)`);f.g.style.display=d<.03?'none':''}
const yawPt=(cx,R,phi,th)=>[cx+R*Math.sin(phi+th),Math.cos(phi+th)];
const armD=(sx,sy,h,bx,by)=>`M${sx} ${sy} Q${(sx+h[0])/2+bx} ${(sy+h[1])/2+by} ${h[0]} ${h[1]}`;
/* ---------- POFI ---------- */
const PT={};
function setupPofiTurn(extra=[]){const P=$('Ppofi');const Rf=sph(400,420,213,222);
 const clip=document.createElementNS(NS,'g');clip.setAttribute('clip-path','url(#Pbclip)');clip.id='PfaceClip';
 const outline=P.querySelector('path:not([id])[stroke-width="14"]');P.insertBefore(clip,$('PeyesOpen'));
 const cheeks=[...P.querySelectorAll('circle[fill="#FF8FA3"]')];
 ['PeyesOpen','PeyesClosed','PeyesHappy','PbrowL','PbrowR','PmOpen','PmSmile','PmFlat'].forEach(i=>clip.appendChild($(i)));cheeks.forEach(c=>clip.appendChild(c));clip.appendChild($('Pdrool'));
 extra.forEach(e=>clip.appendChild(e.el));
 P.insertBefore(outline,clip.nextSibling);P.insertBefore($('Phair'),outline.nextSibling);
 const F=[];const add=(el,bx,by)=>F.push(mkFeat(wrapEl(el),bx,by,Rf,400));
 add($('PeyeL'),340,360);add($('PeyeR'),460,352);
 const cl=[...$('PeyesClosed').children],hp=[...$('PeyesHappy').children];add(cl[0],340,368);add(cl[1],460,360);add(hp[0],340,360);add(hp[1],460,352);
 add($('PbrowL'),332,268);add($('PbrowR'),466,248);add($('PmOpen'),405,505);add($('PmSmile'),405,500);add($('PmFlat'),405,505);add($('Pdrool'),466,520);
 add(cheeks[0],268,470);add(cheeks[1],548,455);extra.forEach(e=>add(e.el,e.bx,e.by));
 PT.F=F;PT.hair=wrapEl($('Phair'));PT.phS=[Math.asin(-168/213),Math.asin(168/213)];}
function pofiHandsLocal(th){const R=262,ph=[Math.asin(-215/R),Math.asin(215/R)];return ph.map(p=>{const [x,d]=yawPt(400,R,p,th);return {l:[x,585],d}})}
function applyPofiYaw(p,th,PL,PR){
 PT.F.forEach(f=>applyFeat(f,th));
 const hs=Math.cos(th);PT.hair.setAttribute('transform',Math.abs(th)<1e-4?'':`translate(412 0) scale(${(Math.sign(hs)||1)*Math.max(.45,Math.abs(hs))} 1) translate(-412 0)`);
 if(Math.abs(th)<1e-4)return;
 const pl=toL(p,PL),pr=toL(p,PR);
 PT.phS.forEach((ph,i)=>{const [sx,d]=yawPt(400,213,ph,th);const h=i?pr:pl;const bx=(sx<400?-30:30);[i?'ParmRo':'ParmLo',i?'ParmRi':'ParmLi'].forEach(id=>$(id).setAttribute('d',armD(sx,450,h,bx,30)));
  const hand=$(i?'PhandR':'PhandL');const back=d<-.12;const tgt=back?$(hand.id[0]+'hB'):$(hand.id[0]+'hF');if(hand.parentNode!==tgt)tgt.appendChild(hand)});}
/* ---------- PITIR ---------- */
const TT={};
function setupPitirTurn(extra=[]){const T=$('Tfront');const Rf=sph(400,445,212,195);
 const clip=document.createElementNS(NS,'g');clip.setAttribute('clip-path','url(#Tbclip)');clip.id='TfaceClip';
 const outline=T.querySelector('path:not([id])[stroke-width="14"]');T.insertBefore(clip,$('TeyeO'));
 const cheeks=[...T.querySelectorAll('circle[fill="#FF5F8F"]')];
 ['TeyeO','TeyeC','TeyeH','TbrowL','TbrowR','TmOpen','TmSmile','TmFlat','TmSad'].forEach(i=>clip.appendChild($(i)));cheeks.forEach(c=>clip.appendChild(c));['Ttear','Tcrumb','Tshades'].forEach(i=>$(i)&&clip.appendChild($(i)));
 extra.forEach(e=>clip.appendChild(e.el));
 T.insertBefore(outline,clip.nextSibling);
 const F=[];const add=(el,bx,by)=>F.push(mkFeat(wrapEl(el),bx,by,Rf,400));
 add($('TeyeO'),400,395);add($('TeyeC'),400,410);add($('TeyeH'),400,395);add($('TbrowL'),353,290);add($('TbrowR'),447,290);
 ['TmOpen','TmSmile','TmFlat','TmSad'].forEach(i=>add($(i),400,540));add(cheeks[0],270,500);add(cheeks[1],530,500);add($('Ttear'),470,490);add($('Tcrumb'),400,550);add($('Tshades'),400,400);
 extra.forEach(e=>add(e.el,e.bx,e.by));
 TT.F=F;TT.ant=[$('TantL'),$('TantR')].map((g,i)=>({g,line:g.children[0],ball:g.children[1],hl:g.children[2],phi:i?.67:-.67}));TT.phS=[Math.asin(-188/210),Math.asin(188/210)];}
function pitirHandsLocal(th){const R=255,ph=[Math.asin(-215/R),Math.asin(215/R)];return ph.map(p=>{const [x,d]=yawPt(400,R,p,th);return {l:[x,600],d}})}
function applyPitirYaw(q,th,TL,TR,t){
 TT.F.forEach(f=>applyFeat(f,th));
 const aw=Math.sin(t*3.2)*7;
 TT.ant.forEach((a,i)=>{const [bx]=yawPt(400,89,a.phi,th),[tx]=yawPt(400,173,a.phi,th);a.line.setAttribute('x1',bx);a.line.setAttribute('x2',tx+(tx-bx)*.02);a.line.setAttribute('y2',160);a.ball.setAttribute('cx',tx);a.hl.setAttribute('cx',tx-8);
  if(Math.abs(th)>1e-4)a.g.setAttribute('transform',`rotate(${i?-aw+4:aw-4} ${bx} 268)`)});
 if(Math.abs(th)<1e-4)return;
 const tl=toL(q,TL),tr=toL(q,TR);
 TT.phS.forEach((ph,i)=>{const [sx,d]=yawPt(400,210,ph,th);const h=i?tr:tl;const bx=(sx<400?-25:25);[i?'TarmRo':'TarmLo',i?'TarmRi':'TarmLi'].forEach(id=>$(id).setAttribute('d',armD(sx,470,h,bx,30)));
  const hand=$(i?'ThandR':'ThandL');const back=d<-.12;const tgt=back?$(hand.id[0]+'hB'):$(hand.id[0]+'hF');if(hand.parentNode!==tgt)tgt.appendChild(hand)});}

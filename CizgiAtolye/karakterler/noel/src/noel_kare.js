/* Noel Baba tasarım sayfası: her saniye ayrı poz */
const PZ=(typeof POZ!=='undefined')?POZ:[['neutral','rest','CAM'],['happy','wave','CAM'],['excited','up','CAM'],['surprise','shrug','CAM'],['sad','rest','CAM'],['fear','head','CAM'],['mischief','hips','CAM'],['anger','hips','CAM'],['proud','hips','CAM'],['neutral','rest','CAM','L'],['neutral','rest','CAM','R'],['neutral','rest','CAM','B']];
const CAST={PN:{rig:'pofi',noel:1,amp:'N',x:0,scale:1.12}};
const TL={PN:PZ.map((e,i)=>({t:i-.01,emo:e[0],look:e[2],H:e[1],face:e[3]||null}))};
const SHOTS=[{t:0,shot:'wide',x:0,z:1,tr:'cut'}];
const SCENE={noCap:()=>true,room:()=>`<rect x="-6000" y="-6000" width="14000" height="14000" fill="#BFE6F7"/><path d="M-6000 ${GY-46} H8000 V6000 H-6000Z" fill="#F2F8FF"/><path d="M-6000 ${GY-46} H8000" stroke="#C9DCEC" stroke-width="8"/>`};
const USTA={size:34,obj:()=>[0,0,0],holds:[],points:[],noBlink:[[0,60]]};

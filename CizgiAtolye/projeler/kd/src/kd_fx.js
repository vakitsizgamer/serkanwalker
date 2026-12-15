function blob(cx,cy,parts,fill,sw,hl){let o='',f='';for(const [x,y,r] of parts){o+=`<circle cx="${cx+x}" cy="${cy+y}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="${sw*2}"/>`;f+=`<circle cx="${cx+x}" cy="${cy+y}" r="${r}" fill="${fill}"/>`}
 if(hl)for(const [x,y,r] of parts.slice(0,3))f+=`<circle cx="${cx+x-r*.3}" cy="${cy+y-r*.35}" r="${r*.45}" fill="${hl}" opacity=".55"/>`;return o+f}
function cloud2(x,y,s){const P=[[0,0,60],[-62,14,42],[64,12,46],[22,-30,46],[-28,-22,38]];return `<g transform="translate(${x} ${y}) scale(${s})">${blob(0,0,P,'#FFFFFF',3)}<ellipse cx="0" cy="38" rx="96" ry="14" fill="#D8ECFA" opacity=".9"/></g>`}
function sqz(t,L){let q=0;for(const [t0,a] of L){const d=t-t0;if(d>0&&d<.9)q+=a*Math.exp(-d*7)*Math.cos(d*24)}return q}
function hsh(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function puffS(x,y,r,a,col='#FFFAF0'){return `<g opacity="${a}"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#C8B89A" stroke-width="${Math.max(1.5,r*.08)}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#FFFFFF" opacity=".8"/></g>`}
function dustFX(x,y,t0,t,n=6,sz=40,col){const k=(t-t0)/.7;if(k<=0||k>=1)return '';let h='';const eo=1-Math.pow(1-k,3);
 for(let i=0;i<n;i++){const d=i-(n-1)/2;h+=puffS(x+d*sz*.9*(.4+eo),y-k*26-Math.abs(d)*4,sz*(.5+k*.6),.9*(1-k),col)}return h}
function burstFX(x,y,t0,t,r=110,col='#FFF36A',dur=.3){const k=(t-t0)/dur;if(k<=0||k>=1)return '';const sc=k<.3?back(k/.3):1;const pts=[];
 for(let i=0;i<20;i++){const rr=i%2?r*.45:r*(.9+.2*hsh(i+t0));const a=i/20*6.2832;pts.push((Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1))}
 return `<g opacity="${1-k*k}" transform="translate(${x} ${y}) rotate(${t0*170}) scale(${sc})"><polygon points="${pts.join(' ')}" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`}
function ringFX(x,y,t0,t,rmax=170,dur=.35,col='#FFFFFF'){const k=(t-t0)/dur;if(k<=0||k>=1)return '';return `<circle cx="${x}" cy="${y}" r="${(1-Math.pow(1-k,3))*rmax}" fill="none" stroke="${col}" stroke-width="${20*(1-k)+3}" opacity="${1-k}"/>`}
function dropsFX(x,y,t0,t,n,spd,seed,col='#9FE6FF',dur=1,grav=2400,size=1){const a=t-t0;if(a<=0||a>dur)return '';let h='';
 for(let i=0;i<n;i++){const R1=hsh(seed+i),R2=hsh(seed+i*7.3),R3=hsh(seed+i*3.1);const ang=-Math.PI/2+(R1-.5)*2.4,v=spd*(.4+R2*.8);const px=x+Math.cos(ang)*v*a,py=y+Math.sin(ang)*v*a+grav*a*a*.5;const r=(8+R3*12)*size*(1-a/dur*.5);
  h+=`<g opacity="${1-Math.pow(a/dur,3)}"><ellipse cx="${px}" cy="${py}" rx="${r*.8}" ry="${r}" fill="${col}" stroke="${INK}" stroke-width="3"/><ellipse cx="${px-r*.25}" cy="${py-r*.3}" rx="${r*.25}" ry="${r*.3}" fill="#FFF"/></g>`}return h}
function clodsFX(x,y,t0,t,n,seed,dur=.9){const a=t-t0;if(a<=0||a>dur)return '';let h='';
 for(let i=0;i<n;i++){const R1=hsh(seed+i),R2=hsh(seed+i*5.7);const ang=-Math.PI/2+(R1-.5)*2.8,v=380+R2*420;const px=x+Math.cos(ang)*v*a,py=y+Math.sin(ang)*v*a+2200*a*a;const r=8+R2*10;
  h+=`<rect x="${px-r}" y="${py-r*.8}" width="${2*r}" height="${1.6*r}" rx="${r*.4}" fill="${i%3?'#8A5A30':'#5FAE45'}" stroke="${INK}" stroke-width="3" opacity="${1-a/dur}" transform="rotate(${a*400+i*40} ${px} ${py})"/>`}return h}
function sparkFX(x,y,t0,t,n=7,rad=110,dur=.8,col='#FFF6A0'){const k=(t-t0)/dur;if(k<=0||k>=1)return '';let h='';
 for(let i=0;i<n;i++){const a=i/n*6.2832+t0,r=rad*(1-Math.pow(1-k,3))*(.6+.4*hsh(i+t0));const sc=Math.sin(k*Math.PI)*(.6+.5*hsh(i*3+t0));const cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r;
  h+=`<path transform="translate(${cx} ${cy}) rotate(${k*170}) scale(${sc})" d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="${col}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`}return h}
function focusFX(t,a,cx=540,cy=900){if(a<=0)return '';let h='';const sd=Math.floor(t*15);for(let i=0;i<44;i++){const ang=hsh(sd*53+i)*6.2832,r0=480+hsh(sd*17+i)*240;
  h+=`<polygon points="${cx+Math.cos(ang)*r0},${cy+Math.sin(ang)*r0} ${cx+Math.cos(ang+.02)*1600},${cy+Math.sin(ang+.02)*1600} ${cx+Math.cos(ang-.02)*1600},${cy+Math.sin(ang-.02)*1600}"/>`}
 return `<g fill="#FFFFFF" opacity="${.55*a}">${h}</g>`}

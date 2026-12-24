import * as T from 'three';
export {T};
export const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,u)=>a+(b-a)*u,ss=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},
 backO=u=>{u=clamp(u);const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2};
export const INK=0x1B1B1F;
/* deger izi: [[t,v],...] yumusak gecis d sn; dizi degerler de olur */
export const iz=(L,t,d=.22)=>{let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const b=L[i][1];if(!i||typeof b==='string')return b;const a=L[i-1][1],u=ss(L[i][0],L[i][0]+(L[i][2]??d),t);return Array.isArray(b)?b.map((q,j)=>lerp(a[j],q,u)):lerp(a,b,u)};
/* 16x16 piksel doku */
export const doku=(fn,n=16)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');for(let y=0;y<n;y++)for(let x=0;x<n;x++){g.fillStyle=fn(x,y);g.fillRect(x,y,1,1)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapLinearFilter;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t};

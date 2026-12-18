const TEMPK=[[0,30],[3.4,18],[8.2,30],[16.2,24],[22.5,-40],[27.9,18],[33.2,30]];
const SAL_CFG={temp:t=>{let v=30;for(const [a,b] of TEMPK){if(t>=a){const p=v;v=b;if(a===22.5&&t<23.1)v=Math.round(lerp(p,b,(t-a)/.6))}}return v},
 cold:t=>easeIO(clamp((t-22.6)/.8))*(1-easeIO(clamp((t-27.95)/.7)))};

# replik öncesi sessizlikler (sn): senaryodaki + eylem süreleri + elle ayarlanan esler → aralar.json
import json
G={};n=0;ek=0
for l in open('senaryo.txt'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='+':ek=float(l[1:].split('|')[0]);continue
    n+=1;G[n]=ek+.35 if ek else .5;ek=0
G.update({1:1.9,2:.3,3:.35,4:.4,5:.4,6:.35,7:.5,8:.6,9:.55,10:.35,12:.6,13:.45,14:.45,15:.55,16:.6,18:2.6,20:.45,21:2.0,22:.6,24:.9,25:.7,26:.7})
json.dump(G,open('aralar.json','w'));json.dump(G,open('aralar_temel.json','w'))
print(n,round(sum(G.values()),1))

"""misura una volta tutti i campioni, cosi' il guadagno non dipende dall'ordine"""
from song import *
for k in DEF:
    if not DEF[k]:continue
    i=I(k)
    for n in i.keys:
        L=sorted(i.z[int(n)])
        for j in range(len(L)):i.cal(int(n),(j+.5)/len(L))
    G=inst._gn[k];v=np.array(list(G.values()));print(k,len(v),round(float(np.median(v)),1),round(float(v.min()),1),round(float(v.max()),1),flush=True);inst._wc.clear()
savetune()

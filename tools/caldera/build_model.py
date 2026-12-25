# python3 tools/caldera/build_model.py  ->  aggiorna il blocco CDM dentro src/src_caldera.js
# Impacchetta il modello (Caldera-LOD1.glb) con ossa e pesi (rig.py) e i dettagli aggiunti (vene di magma, occhi, crepe) in una stringa base64.
import base64,struct,re,sys
from rig import *
M=load();W,l=weights(M)
# tipi di superficie: 0 osso, 1 ossidiana (tinta della variante), 2 carne, 3 membrana, 4 magma (luminoso), 5 occhi, 6 gola, 7 orbita
tris=[];kinds=[];cols=[];ws=[]
def add(P,C,K,Wt):
    tris.append(P);cols.append(C);kinds.append(K);ws.extend(Wt)
P,C,E_=M['Drago'];K=np.zeros(len(P),int);L=C.sum(1)
K[(C[:,2]>C[:,0])&(L<400)]=1;K[(C[:,0]>60)&(C[:,1]<C[:,0]*.42)]=2;K[L<40]=7;K[l==238]=6;K[(l==268)]=1;K[(l==161)|(l==273)]=2
add(P,C,K,W['Drago']);P,C,_=M['Ali'];add(P,C,np.full(len(P),3),W['Ali'])
P,C,E=M['Cuore'];lv=np.zeros(len(P),int);lv[E[:,0]>50]=70;lv[E[:,0]>150]=150;lv[E[:,0]>220]=255
C=C.copy();K=np.where(lv>0,4,np.where(C[:,0]>60,2,1));C[lv>0]=np.stack([lv[lv>0],0*lv[lv>0],0*lv[lv>0]],1);add(P,C,K,W['Cuore'])
trunk=M['Drago'][0][l==268]
def ray(x,y,z=4.):# punto della superficie del busto davanti a (x,y)
    o=np.array([x,y,z]);d=np.array([0,0,-1.]);b=None
    for t in trunk:
        e1=t[1]-t[0];e2=t[2]-t[0];h=np.cross(d,e2);a=e1@h
        if abs(a)<1e-9:continue
        s=(o-t[0])/a;u=s@h;q=np.cross(s,e1);v=d@q
        if u<0 or v<0 or u+v>1:continue
        k=e2@q
        if k>0 and(b is None or k<b):b=k
    return None if b is None else o+d*b
def tube(pts,r,lev,wf,n=5):
    pts=[np.array(p,float) for p in pts];R=[]
    for i,p in enumerate(pts):
        d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d);u=np.cross(d,[0,0,1.] if abs(d[2])<.9 else [1.,0,0]);u/=np.linalg.norm(u);v=np.cross(d,u);rr=r[i] if hasattr(r,'__len__') else r
        R.append([p+(u*np.cos(a)+v*np.sin(a))*rr for a in np.arange(n)/n*2*np.pi])
    T=[];LV=[];WW=[]
    for i in range(len(R)-1):
        for k in range(n):
            a,b,c,d=R[i][k],R[i][(k+1)%n],R[i+1][(k+1)%n],R[i+1][k];T+=[[a,b,c],[a,c,d]];lq=lev[i%len(lev)] if hasattr(lev,'__len__') else lev;LV+=[lq,lq]
    T=np.array(T);
    for p in T.reshape(-1,3):WW.append(wf(p))
    add(T,np.stack([np.array(LV),0*np.array(LV),0*np.array(LV)],1),np.full(len(T),4),WW)
def cr(P,n):# Catmull-Rom
    P=[np.array(p,float) for p in P];Q=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]];o=[]
    for i in range(len(P)-1):
        a,b,c,d=Q[i:i+4]
        for k in range(n):t=k/n;o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-1]]
nn=['ch','n0','n1','n2','n3','hd'];nv=[-.1,.3,.8,1.3,1.72,2.15]
nw=lambda p:chain(nv,nn,[(p-NP)@NA])[0]
bw=lambda p:(lambda x:{'tor':1-x,'sp':x})(float(sst((p[1]-.1)/1.)))
for s in(-1,1):
    tube(cr([(s*.3,3.4,1.2),(s*.62,3.95,1.12),(s*.62,4.45,.9),(s*.66,4.95,.92),(s*.68,5.45,1.12),(s*.6,5.85,1.4),(s*.36,5.98,1.75)],3),[.1]*4+[.085]*8+[.07]*7,[255,150],nw)
    tube(cr([(s*.35,2.5,1.3),(s*.55,1.7,1.35),(s*.75,.9,1.55),(s*1.0,.2,1.75),(s*1.15,-.5,1.8)],3),[.1,.11,.12]*4+[.13],[150,255,150],bw)
    q='L' if s<0 else 'R';a,b=np.array(ARM[q][1]),np.array(ARM[q][2]);d=b-a;f=np.array([0,.25,.5])
    pt=[a+d*u+f*w*.62+np.array([-s*.12*np.sin(u*9),0,0]) for u,w in((.08,.6),(.25,1),(.45,.95),(.65,.85),(.85,.8),(1.02,.75))]
    tube(cr(pt,2),.055,[255,150],lambda p,q=q:{'f'+q:1})
tube(cr([(0,2.05,1.35),(.06,1.5,1.45),(-.05,.8,1.5),(.03,.1,1.6),(0,-.5,1.65)],3),.09,[150,255],bw)
# crepe nel tronco di ossidiana
rng=np.random.RandomState(5)
for x0,y0,n in((-.95,1.3,6),(-.35,.9,5),(.4,1.15,6),(1.0,1.4,6)):
    pts=[];x,y=x0,y0
    for i in range(n):
        h=ray(x,y)
        if h is not None:pts.append(h+[0,0,.01])
        x+=rng.uniform(-.2,.2);y-=rng.uniform(.2,.34)
    if len(pts)>2:tube(pts,[.05]*(len(pts)-1)+[.02],[255,150],bw,3)
# occhi: brace a rombo
for q,rl in(('L',.12),('R',.12)):
    c=np.array(BN[BI['e'+q]][2]);S=np.array([.2,.15,.13]);V=[c+S*v for v in np.array([[1,0,0],[0,1,0],[-1,0,0],[0,-1,0],[0,0,1],[0,0,-1]],float)];F=[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)]
    T=np.array([[V[i] for i in f] for f in F]);add(T,np.tile([255,0,0],(8,1)),np.full(8,5),[{'e'+q:1}]*24)
P=np.vstack(tris);C=np.vstack(cols).astype(float);K=np.concatenate(kinds);nt=len(P)
# tavolozza: per tipo, raggruppa i colori (k-medie semplice)
pal=[];pi=np.zeros(nt,int);NK={0:70,1:60,2:26,3:30,4:3,5:1,6:12,7:2}
for k in range(8):
    s=np.where(K==k)[0];U,inv,cnt=np.unique(C[s],axis=0,return_inverse=True,return_counts=True);inv=inv.ravel();n=min(NK[k],len(U))
    Z=U[np.linspace(0,len(U)-1,n).astype(int)].copy()
    for _ in range(25):
        a=((U[:,None]-Z[None])**2).sum(2).argmin(1)
        for i in range(n):
            if (a==i).any():Z[i]=np.average(U[a==i],axis=0,weights=cnt[a==i])
    a=((U[:,None]-Z[None])**2).sum(2).argmin(1);pi[s]=len(pal)+a[inv];pal+=[(*[int(round(x)) for x in z],k) for z in Z]
assert len(pal)<256
def wq(w):
    o=sorted(w.items(),key=lambda x:-x[1])[:3];t=sum(x for _,x in o);o=[(BI[n],x/t) for n,x in o]+[(0,0)]*3;a,b=int(round(o[0][1]*63)),int(round(o[1][1]*63))
    if a+b>=63:b=63-a
    return(o[0][0],o[1][0] if b else 0,o[2][0] if a+b<63 else 0,a,b)
WS={};SC=3000;VT={};vs=[];idx=[];F=P.reshape(-1,3)
for i in range(len(F)):
    w=wq(ws[i]);wi=WS.setdefault(w,len(WS));key=(*[int(round(x*SC)) for x in F[i]],wi);
    if key not in VT:VT[key]=len(vs);vs.append(key)
    idx.append(VT[key])
hw=0;ib=bytearray()
for x in idx:
    d=hw-x
    if d==0:hw+=1
    while d>=128:ib.append(d&127|128);d>>=7
    ib.append(d)
V=np.array(vs);b=struct.pack('<5HI',len(vs),nt,len(pal),len(WS),SC,len(ib))+b''.join(bytes(p) for p in pal)+b''.join(bytes(w) for w in WS)+pi.astype(np.uint8).tobytes()+V[:,:3].astype('<i2').T.tobytes()+V[:,3].astype('<u2').tobytes()+bytes(ib)
s64=base64.b64encode(b).decode()
js='/*CDM*/\n/* generato da tools/caldera/build_model.py: non modificare a mano */\nconst CDB=[%s];\nconst CDM=\'%s\';\n/*CDM_END*/'%(','.join("['%s',%d,%s]"%(n,p,','.join('%g'%round(x,3) for x in v)) for n,p,v in BN),s64)
fn=HERE+'/../../src/src_caldera.js';t=open(fn).read();t=t[:t.index('/*CDM*/')]+js+t[t.index('/*CDM_END*/')+11:];open(fn,'w').write(t)
print('triangoli',nt,'vertici',len(vs),'pesi',len(WS),'tavolozza',len(pal),'ossa',len(BN),'byte',len(b),'base64',len(s64))

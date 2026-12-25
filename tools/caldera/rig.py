# Caldera (boss di Pyros): dal GLB dell'utente alle ossa. Usato da build_model.py
import json,struct,os,io
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
def load():
    b=open(HERE+'/Caldera-LOD1.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[20+n+8:]
    def acc(i,c,t):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);return np.frombuffer(B,t,a['count']*c,o).reshape(-1,c).astype(float)
    T=[]
    for im in j['images']:
        v=j['bufferViews'][im['bufferView']];o=v.get('byteOffset',0);T.append(np.array(Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB')))
    out={}
    for nd in j['nodes']:
        if 'mesh' not in nd:continue
        p=j['meshes'][nd['mesh']]['primitives'][0]['attributes'];P=acc(p['POSITION'],3,'<f4').reshape(-1,3,3)+np.array(nd.get('translation',[0,0,0]))
        u=(acc(p['TEXCOORD_0'],2,'<u2').reshape(-1,3,2).mean(1)/65535*32).astype(int).clip(0,31);out[nd['name'].split()[0]]=(P,T[0][u[:,1],u[:,0]].astype(int),T[1][u[:,1],u[:,0]].astype(int))
    return out
def comps(P):
    _,ix=np.unique(np.round(P.reshape(-1,3),3),axis=0,return_inverse=True);ix=ix.reshape(-1,3);p=list(range(ix.max()+1))
    def f(a):
        while p[a]!=a:p[a]=p[p[a]];a=p[a]
        return a
    for a,b,c in ix:
        a,b,c=f(a),f(b),f(c);p[b]=a;p[f(c)]=a
    return np.unique(np.array([f(a) for a in ix[:,0]]),return_inverse=True)[1]
# ---- ossa: nome, padre, perno (coordinate del modello; rotazione a riposo nulla) ----
BN=[];BI={}
def bone(n,par,p):BI[n]=len(BN);BN.append((n,BI[par] if par else -1,tuple(float(x) for x in p)))
bone('tor',None,(0,0,0));bone('sp','tor',(0,.9,-.9));bone('ch','sp',(0,1.9,-1))
bone('n0','ch',(0,4.2,-.55));bone('n1','n0',(0,4.72,-.42));bone('n2','n1',(0,5.22,-.18));bone('n3','n2',(0,5.68,.12));bone('hd','n3',(.05,6.05,.45))
TG=[(.02,6.0,2.2),(.1,5.98,2.9),(.22,5.55,3.45),(.4,4.95,3.62),(.58,4.35,3.66)]
for k,p in enumerate(TG):bone('t%d'%k,'t%d'%(k-1) if k else 'hd',p)
bone('ht','ch',(0,2.91,1.12));bone('eL','hd',(-.5,6.52,2.42));bone('eR','hd',(.52,6.7,2.46))
RY=[3.95,3.5,3.0,2.5,2.0,1.5,1.12]
for s,q in((-1,'L'),(1,'R')):
    for k,y in enumerate(RY):bone('r%s%d'%(q,k),'ch',(s*.2,y,-1.2))
ARM={'L':[(-1.35,4.1,0),(-2.95,3.05,.3),(-2.2,1.2,2.1)],'R':[(1.4,4.0,0),(2.98,2.85,-.15),(2.45,1.05,1.7)]}
FK={'L':[(-2.75,1.2,2.45),(-2.42,1.25,2.45),(-2.12,1.25,2.45),(-1.75,1.2,2.45)],'R':[(1.95,1.05,1.95),(2.35,1.08,1.95),(2.65,1.08,1.95),(3.0,1.05,1.95)]}
for q in 'LR':
    a=ARM[q];bone('a'+q,'ch',a[0]);bone('f'+q,'a'+q,a[1]);bone('h'+q,'f'+q,a[2])
    for k,p in enumerate(FK[q]):bone('c%s%d'%(q,k),'h'+q,p)
WG={'L':dict(r=(-1.0,4.3,-.7),e=(-2.4,4.9,-2.0),w=(-3.75,7.5,-1.25),k=[(-5.8,6.7,-2.4),(-5.3,5.7,-2.5),(-4.3,5.8,-2.3),(-3.5,5.8,-2.1)]),
    'R':dict(r=(1.0,4.3,-.6),e=(2.4,4.95,-1.7),w=(3.75,7.9,-.35),k=[(5.8,7.5,-.4),(5.3,6.4,-.8),(4.3,6.3,-1.1),(3.5,6.1,-1.4)])}
for q in 'LR':
    w=WG[q];bone('w'+q,'ch',w['r']);bone('v'+q,'w'+q,w['e'])
    for k in range(4):bone('d%s%d'%(q,k),'v'+q,w['w']);bone('e%s%d'%(q,k),'d%s%d'%(q,k),w['k'][k])
FC={'L':[(14,16,4,0),(11,15,7,3),(12,10,8),(13,20,28)],'R':[(386,388,396,400),(385,387,394,398),(383,391,393),(384,381,373)]}
HC={'L':[(62,37,38,27),(60,54,55,47),(59,67,68,66),(61,77,78,82)],'R':[(345,325,326,316),(342,334,335,331),(341,353,354,351),(346,370,371,376)]}
def segd(p,a,b):
    a=np.array(a);b=np.array(b);d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);return np.linalg.norm(p-(a+t[:,None]*d),axis=1),t
sst=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
NA=np.array([0,.904,.427]);NP=np.array([0,4.2,-.55])
def neckw(p):# pesi lungo il collo: ch,n0..n3,hd
    s=(p-NP)@NA;return s
def chain(vals,names,s):# fusione lineare tra ossa consecutive (vals = centri)
    W=[]
    for x in s:
        if x<=vals[0]:W.append({names[0]:1});continue
        if x>=vals[-1]:W.append({names[-1]:1});continue
        i=np.searchsorted(vals,x)-1;u=(x-vals[i])/(vals[i+1]-vals[i]);u=float(sst((u-.2)/.6));W.append({names[i]:1-u,names[i+1]:u})
    return W
def weights(M):
    P,C,_=M['Drago'];l=comps(P);N=l.max()+1;R={};SM={}
    q_=[P[l==i].reshape(-1,3) for i in range(N)];nt=[len(x)//3 for x in q_];ce=[(x.min(0)+x.max(0))/2 for x in q_]
    for q in 'LR':
        for k,c in enumerate(FC[q]):
            for i in c:SM[i]=('fin',q,k)
        for k,c in enumerate(HC[q]):
            for i in c:R[i]='c%s%d'%(q,k)
    LR='LR'
    for k,(a,b) in enumerate([(169,230),(166,227),(165,228),(167,226),(170,229),(171,231),(172,232)]):R[a]='rL%d'%k;R[b]='rR%d'%k
    SM[268]=('trunk',);SM[161]=SM[273]=('spine',);SM[157]=SM[271]=('neck',);SM[240]=('tongue',)
    for i in(174,179,182,185):SM[i]=('neckr',)
    for i in(113,292,110,297):R[i]='hd'
    for i in range(N):
        if i in R or i in SM or nt[i]<6:continue
        x,y,z=ce[i];s=1 if x>0 else 0;q=LR[s];ax=abs(x);nk=(ce[i]-NP)@NA
        if y>7.35 and ax>3:R[i]='v'+q
        elif ax>2.2 and z<-.75 and y>4.55 or(ax>2.2 and z<-1.6):R[i]='v'+q
        elif i in(105,304):R[i]='w'+q
        elif i in(18,17,390,389):R[i]='v'+q
        elif y<1.5 and ax>1.3 and z>1.6:R[i]='h'+q
        elif ax>1.25 and y<4.6+.6*(ax>1.9) and z>-.6 and not(y<2.6 and z<-.2 and ax<1.7) and ax<4:
            el=np.array(ARM[q][1]);R[i]='f'+q if (y<el[1]+.02 or(ax>3.05)) and ax>1.9 else 'a'+q
        elif ax<2 and y>4.6 and nk>2.05:R[i]='hd'
        elif ax<1.3 and y>4.05 and(z<.35 or nk>1.2):SM[i]=('neckr',)
        elif y<1.45:R[i]='sp'
        else:R[i]='ch'
    for i in(76,319,107,293):R[i]={76:'aL',319:'aR',107:'n0',293:'n0'}[i];SM.pop(i,None)
    for i in(111,329,89,312,197):R[i]='ch';SM.pop(i,None)
    big=[i for i in range(N) if i in R or i in SM];bv=np.vstack([q_[i] for i in big]);bo=np.concatenate([[i]*len(q_[i]) for i in big])
    for i in range(N):
        if i in R or i in SM:continue
        c=ce[i]
        if c[1]>5.3 and c[2]>1.0 and abs(c[0])<1.6:R[i]='hd';continue
        d=np.linalg.norm(bv[None]-q_[i][:,None],axis=2).min(0);o=bo[np.argmin(d)];
        if o in R:R[i]=R[o]
        else:SM[i]=('fin',)+SM[o][1:] if SM[o][0]=='fin' else ('neckr',)if SM[o][0] in('neck','neckr') else ('spine',)
    for i in range(N):
        if R.get(i)=='ch' and abs(ce[i][0])>1.22 and ce[i][2]>.2 and ce[i][1]>3.4:R[i]='a'+('R' if ce[i][0]>0 else 'L')
    nn=['ch','n0','n1','n2','n3','hd'];nv=[-.1,.3,.8,1.3,1.72,2.15]
    W=[None]*(len(P)*3)
    vid=np.arange(len(P)*3).reshape(-1,3)
    for i in range(N):
        ids=vid[l==i].ravel();p=P.reshape(-1,3)[ids]
        if i in R:w=[{R[i]:1}]*len(ids)
        else:
            k=SM[i]
            if k[0]=='fin':
                q,f=k[1],k[2];g=WG[q];a=np.array(g['w']);b=np.array(g['k'][f]);u=(b-a)/np.linalg.norm(b-a);s=(p-a)@u/np.linalg.norm(b-a);h=sst((s-.82)/.36);w=[{'d%s%d'%(q,f):1-x,'e%s%d'%(q,f):x} for x in h]
            elif k[0]=='neckr':s=(ce[i]-NP)@NA;j=int(np.argmin(np.abs(np.array(nv)-s)));w=[{nn[j]:1}]*len(ids)
            elif k[0]=='neck':w=chain(nv,nn,(p-NP)@NA)
            elif k[0]=='spine':w=[{'sp':1-x,'ch':x} for x in sst((p[:,1]-.7)/1.6)]
            elif k[0]=='trunk':
                w=[]
                for v in p:
                    if v[1]>4.1:w+=chain(nv,nn,[(v-NP)@NA])
                    else:
                        x=float(sst((v[1]-.3)/.9));y=float(sst((v[1]-1.2)/1.3));w.append({'tor':1-x,'sp':x*(1-y),'ch':x*y})
            elif k[0]=='tongue':
                a=np.array(TG+[(.66,3.62,3.55)]);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(a,axis=0),axis=1))]);s=[]
                for v in p:
                    D=[segd(v[None],a[j],a[j+1]) for j in range(5)];j=int(np.argmin([d[0][0] for d in D]));s.append(L[j]+D[j][1][0]*(L[j+1]-L[j]))
                w=chain([(L[j]+L[j+1])/2 for j in range(5)],['t%d'%j for j in range(5)],s)
        for a,b in zip(ids,w):W[a]=b
    out={'Drago':W}
    # membrane: pesi per distanza dalle dita, dall'avambraccio e dall'omero
    P2=M['Ali'][0].reshape(-1,3);W2=[None]*len(P2)
    dv=M['Drago'][0].reshape(-1,3);dl=np.repeat(l,3)
    for q in 'LR':
        g=WG[q];sel=np.where((P2[:,0]<0) if q=='L' else (P2[:,0]>0))[0];p=P2[sel];S=[('w'+q,g['r'],g['e']),('v'+q,g['e'],g['w'])]
        for k in range(4):
            v=dv[dl==FC[q][k][0]];tip=v[np.argmax(np.linalg.norm(v-np.array(g['w']),axis=1))];S+=[('d%s%d'%(q,k),g['w'],g['k'][k]),('e%s%d'%(q,k),g['k'][k],tip)]
        D=np.stack([segd(p,a,b)[0] for _,a,b in S],1);w=1/(D+.05)**3
        for a,r in zip(sel,w):
            o=np.argsort(-r)[:3];x=r[o]/r[o].sum();W2[a]={S[j][0]:float(y) for j,y in zip(o,x)}
    out['Ali']=W2
    P3=M['Cuore'][0].reshape(-1,3);h=np.array([0,2.91,1.12]);d=np.linalg.norm((P3-h)*[1,.8,1],axis=1);out['Cuore']=[{'ht':1-x,'ch':x} for x in sst((d-.6)/.7)]
    return out,l

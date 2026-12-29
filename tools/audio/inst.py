"""Strumenti dai campioni CC0 (VSCO 2 CE, VCSL, Karoryfer). Ogni campione viene accordato misurandone l'altezza vera."""
import numpy as np, soundfile as sf, glob, re, os, json
from dsp import *
R='/home/claude/smp/';V=R+'VCSL/';O=R+'VSCO-2-CE/';K=R+'karoryfer.'
NN={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}
def midi(s):
    m=re.fullmatch(r'([A-Ga-g])([#sb]*)(-?\d)',s);n=NN[m[1].lower()]
    for c in m[2]: n+=1 if c in '#s' else -1
    return n+12*(int(m[3])+1)
_wc={}
def load(p):
    if p not in _wc:
        x,sr=sf.read(p,dtype='float32',always_2d=True)
        if x.shape[1]==1:x=np.repeat(x,2,1)
        x=x[:,:2]
        if sr!=SR:
            from math import gcd;g=gcd(sr,SR);x=sg.resample_poly(x,SR//g,sr//g,axis=0).astype(np.float32)
        _wc[p]=x
    return _wc[p]
def onset(x,thr=.03):
    m=np.abs(x).max(1);p=m.max();k=np.argmax(m>p*thr);return max(0,k-int(.002*SR))
GC='/home/claude/aud/cache/gain.json';_gn=json.load(open(GC)) if os.path.exists(GC) else {}
TC='/home/claude/aud/cache/tune.json';_tn=json.load(open(TC)) if os.path.exists(TC) else {}
def f0(x,lo=24,hi=4400,guess=None):
    """altezza per autocorrelazione normalizzata vicino alla nota attesa (o alle sue ottave)"""
    y=mono(x);a=onset(st(y));y=y[a+int(.06*SR):a+int(.75*SR)]
    if len(y)<4000:y=mono(x)[a:a+int(.5*SR)]
    y=y-y.mean();n=len(y);F=np.fft.rfft(y*np.hanning(n),4*n);P=np.abs(F)**2;fr=np.fft.rfftfreq(4*n,1/SR)
    best=None
    def score(f):
        s=0
        for h in range(1,7):
            if f*h>SR*.45:break
            i=np.searchsorted(fr,f*h);w=max(2,int(f*h*.004/(fr[1])));s+=np.sqrt(P[max(0,i-w):i+w+1].max())/h**.5
        return s
    c=[]
    for o in(-24,-12,0,12,24):
        g=guess+o
        if not 20<g<110:continue
        fs=440*2**((g-69+np.arange(-.9,.91,.03))/12);sc=[score(f) for f in fs];k=int(np.argmax(sc));c.append((sc[k],g+(-.9+k*.03),o))
    return c
def tune(path,guess):
    k=os.path.relpath(path,R)
    if k not in _tn:
        x=load(path);c=f0(x,guess=guess);z=[q for q in c if q[2]==0]
        _tn[k]=[z[0][1]-guess if z else 0.,[[round(float(q[0]),2),q[2]] for q in c]]
    return _tn[k][0]
def savetune(): json.dump(_tn,open(TC,'w'))
class Inst:
    """zone: {midi:{vel:[file..]}}. oct = correzione d'ottava del nome."""
    def __init__(s,pat,rx,oct=0,gain=1.,a=.002,r=.12,loop=False,trim=True,tn=True,vmap=None,off=0.,span=None):
        s.z={};s.gain=gain;s.a=a;s.r=r;s.loop=loop;s.trim=trim;s.off=off;s.rr={};s.nome=None
        fs=sorted(sum([glob.glob(p,recursive=True) for p in([pat] if isinstance(pat,str) else pat)],[]))
        for f in fs:
            m=re.search(rx,os.path.basename(f))
            if not m:continue
            g=m.groupdict();n=midi(g['n'])+12*oct;v=g.get('v') or '1';v=vmap[v] if vmap else float(v);s.z.setdefault(n,{}).setdefault(v,[]).append(f)
        assert s.z,('nessun campione',pat);s.keys=np.array(sorted(s.z));s.tn=tn
        s.vs=sorted({v for z in s.z.values() for v in z})
    def raw(s,n,vel):
        k=int(s.keys[np.argmin(np.abs(s.keys-n))]);L=s.z[k];vs=sorted(L);v=vs[min(len(vs)-1,int(vel*len(vs)*.999))];fl=L[v]
        i=s.rr.get((k,v),int(rng.integers(len(fl))));s.rr[(k,v)]=(i+1)%len(fl);f=fl[i%len(fl)];d=tune(f,k) if s.tn else 0.
        if abs(d)>.45:d=0.
        x=load(f)
        if s.trim:x=x[onset(x):]
        return x,n-k-d
    def note(s,n,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        x,semi=s.raw(n,vel);semi+=det;a=s.a if a is None else a;r=s.r if r is None else r;N=int((dur+r)*SR)
        rate=2**(semi/12);need=int(N*rate)+8
        if s.loop and need>len(x)-1000:
            L=len(x);p0,p1=int(L*.35),int(L*.8);xf=min(int(.35*SR),(p1-p0)//2);seg=x[p0:p1];w=np.linspace(0,1,xf,dtype=np.float32)[:,None];y=x[:p1].copy()
            while len(y)<need:
                y[-xf:]=y[-xf:]*np.cos(w*np.pi/2)+seg[:xf]*np.sin(w*np.pi/2);y=np.concatenate([y,seg[xf:]])
            x=y
        N=min(N,int((len(x)-4)/rate));pos=np.arange(N)*rate
        y=readpos(x,pos);ka=int(a*SR)
        if ka>1:ka=min(ka,N);y[:ka]*=np.sin(np.linspace(0,np.pi/2,ka,dtype=np.float32))[:,None]
        kr=min(int(r*SR),N);y[N-kr:]*=(np.cos(np.linspace(0,np.pi/2,kr,dtype=np.float32))**2)[:,None]
        if cut:y=lp(y,cut)
        # dentro lo stesso strato il volume segue comunque la forza
        return y*(s.gain*s.cal(n,vel)*(.35+.65*vel))
    def cal(s,n,vel):
        """tutti gli strumenti, note e strati allo stesso volume percepito: la dinamica la decide la partitura"""
        if s.nome is None:return 1.
        k=int(s.keys[np.argmin(np.abs(s.keys-n))]);vs=sorted(s.z[k]);i=min(len(vs)-1,int(vel*len(vs)*.999));q=f'{k}/{i}'
        G=_gn.setdefault(s.nome,{})
        if q not in G:
            nome,s.nome=s.nome,None;v=(i+.5)/len(vs);y=s.note(k,.8,v);s.nome=nome;G[q]=float(lufs(y)-20*np.log10(.35+.65*v)) if np.abs(y).max()>1e-5 else -40.
        m=float(np.median(list(G.values())));return db(-17.8-m+.85*np.clip(m-G[q],-14,14))
import atexit;atexit.register(lambda:json.dump(_gn,open(GC,'w')))

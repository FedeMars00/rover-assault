"""Attrezzi di segnale: tutto float32, 44100 Hz, stereo (n,2)."""
import numpy as np, scipy.signal as sg
from numba import njit
SR=44100
rng=np.random.default_rng(11)
def db(x): return 10**(x/20)
def st(x): return np.stack([x,x],1).astype(np.float32) if x.ndim==1 else x.astype(np.float32)
def mono(x): return x if x.ndim==1 else x.mean(1)
@njit(cache=True,fastmath=True)
def _hermite(x,pos,out):
    n=len(x)
    for i in range(len(pos)):
        p=pos[i];k=int(p);f=p-k
        if k<1 or k>=n-2:
            out[i]=x[k] if 0<=k<n else 0.0;continue
        a,b,c,d=x[k-1],x[k],x[k+1],x[k+2]
        c1=.5*(c-a);c2=a-2.5*b+2*c-.5*d;c3=.5*(d-a)+1.5*(b-c)
        out[i]=((c3*f+c2)*f+c1)*f+b
def readpos(x,pos):
    if x.ndim==1:
        o=np.empty(len(pos),np.float32);_hermite(x,pos,o);return o
    return np.stack([readpos(np.ascontiguousarray(x[:,c]),pos) for c in range(x.shape[1])],1)
def pitch(x,semi):
    """cambia altezza e durata insieme"""
    r=2**(np.asarray(semi,float)/12)
    if np.ndim(r)==0:
        n=int((len(x)-3)/r);pos=np.arange(n)*float(r)
    else:
        pos=np.cumsum(r);pos=pos[pos<len(x)-3]
    y=x
    if np.ndim(r)==0 and r>1.15: y=lp(x,min(.46*SR,.46*SR/float(r)),4)
    return readpos(y,pos)
def _sos(kind,f,order=2): return sg.butter(order,np.clip(np.asarray(f,float)/(SR/2),1e-4,.985),kind,output='sos')
def lp(x,f,o=2): return sg.sosfilt(_sos('low',f,o),x,axis=0).astype(np.float32)
def hp(x,f,o=2): return sg.sosfilt(_sos('high',f,o),x,axis=0).astype(np.float32)
def bp(x,a,b,o=2): return sg.sosfilt(_sos('band',[a,b],o),x,axis=0).astype(np.float32)
def _biq(b,a,x): return sg.lfilter(np.array(b)/a[0],np.array(a)/a[0],x,axis=0).astype(np.float32)
def peak(x,f,g,q=1.):
    A=10**(g/40);w=2*np.pi*f/SR;al=np.sin(w)/(2*q);c=np.cos(w)
    return _biq([1+al*A,-2*c,1-al*A],[1+al/A,-2*c,1-al/A],x)
def shelf(x,f,g,hi=True):
    A=10**(g/40);w=2*np.pi*f/SR;c=np.cos(w);al=np.sin(w)/2*np.sqrt(2);s=2*np.sqrt(A)*al;k=1 if hi else -1
    return _biq([A*((A+1)+k*(A-1)*c+s),-2*k*A*((A-1)+k*(A+1)*c),A*((A+1)+k*(A-1)*c-s)],[(A+1)-k*(A-1)*c+s,2*k*((A-1)-k*(A+1)*c),(A+1)-k*(A-1)*c-s],x)
def reson(x,f,q):
    w=2*np.pi*f/SR;al=np.sin(w)/(2*q);return _biq([al,0,-al],[1+al,-2*np.cos(w),1-al],x)
@njit(cache=True,fastmath=True)
def _svf(x,f,q,mode,out):
    a=0.0;b=0.0
    for i in range(len(x)):
        g=np.tan(np.pi*min(f[i],20000.)/44100.);k=1./q[i]
        a1=1/(1+g*(g+k));a2=g*a1;a3=g*a2
        v3=x[i]-b;v1=a1*a+a2*v3;v2=b+a2*a+a3*v3
        a=2*v1-a;b=2*v2-b
        out[i]=v2 if mode==0 else (v1*k if mode==1 else x[i]-k*v1-v2)
def svf(x,f,q=.7,mode='lp'):
    """filtro con frequenza che si muove: f e q numeri o curve"""
    if x.ndim==2: return np.stack([svf(x[:,c],f,q,mode) for c in range(2)],1)
    n=len(x);o=np.empty(n,np.float32);_svf(np.ascontiguousarray(x).astype(np.float64),np.broadcast_to(np.asarray(f,float),n).copy(),np.broadcast_to(np.asarray(q,float),n).copy(),{'lp':0,'bp':1,'hp':2}[mode],o);return o
def os2(x,fn,k=4):
    y=sg.resample_poly(x,k,1,axis=0);return sg.resample_poly(fn(y),1,k,axis=0).astype(np.float32)
def drive(x,g=3.,bias=0.,k=4):
    return os2(x,lambda y:np.tanh(y*g+bias)-np.tanh(bias),k)
def sat(x,g=1.4): return (np.tanh(x*g)/np.tanh(g)).astype(np.float32) if g>0 else x
def env(n,pts):
    """pts=[(tempo s,valore)...] lineare"""
    t=np.arange(n)/SR;a=np.array(pts,float);return np.interp(t,a[:,0],a[:,1]).astype(np.float32)
def expd(n,t60): return np.exp(-6.9078*np.arange(n)/(SR*t60)).astype(np.float32)
def fade(x,a=.002,b=.01):
    x=x.copy();n=len(x);k=min(int(a*SR),n//2);m=min(int(b*SR),n//2);sh=(slice(None),None) if x.ndim==2 else slice(None)
    if k: x[:k]*=np.linspace(0,1,k,dtype=np.float32)[sh]
    if m: x[-m:]*=(.5+.5*np.cos(np.linspace(0,np.pi,m,dtype=np.float32)))[sh]
    return x
def noise(n,color=0,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng
    x=r.standard_normal(n)
    if color:
        X=np.fft.rfft(x);f=np.maximum(np.arange(len(X)),1.)/n*SR;X*=(np.maximum(f,25)/1000)**(-color/2);x=np.fft.irfft(X,n);x/=x.std()
    return (x*.25).astype(np.float32)
def pan(x,p):
    a=(np.clip(p,-1,1)+1)*np.pi/4
    if x.ndim==1: return np.stack([x*np.cos(a),x*np.sin(a)],1).astype(np.float32)*1.414
    l,r=np.cos(a)*1.414,np.sin(a)*1.414;y=x.copy();y[:,0]*=min(l,1.2);y[:,1]*=min(r,1.2);return y
def width(x,w):
    m=x.mean(1,keepdims=True);return (m+(x-m)*w).astype(np.float32)
@njit(cache=True,fastmath=True)
def _follow(x,a,r,o):
    e=0.0
    for i in range(len(x)):
        v=x[i];c=a if v>e else r;e=c*e+(1-c)*v;o[i]=e
def follow(x,a=.005,r=.12):
    m=np.abs(x) if x.ndim==1 else np.abs(x).max(1);o=np.empty(len(m),np.float32);_follow(m.astype(np.float32),np.exp(-1/(a*SR)),np.exp(-1/(r*SR)),o);return o
def comp(x,thr=-18,ratio=3,a=.008,r=.14,make=0,key=None):
    e=20*np.log10(follow(x if key is None else key,a,r)+1e-6);g=np.where(e>thr,(thr-e)*(1-1/ratio),0)+make
    g=db(g).astype(np.float32);return x*(g[:,None] if x.ndim==2 else g)
def duck(x,key,amt=.5,a=.004,r=.16):
    e=follow(key,a,r);e=np.clip(e/(np.percentile(e,99)+1e-6),0,1);g=(1-amt*e).astype(np.float32);return x*(g[:len(x),None] if x.ndim==2 else g[:len(x)])
def limit(x,ceil=.92,la=.003,r=.09):
    m=np.abs(x).max(1) if x.ndim==2 else np.abs(x);k=int(la*SR);from scipy.ndimage import maximum_filter1d,uniform_filter1d
    pk=maximum_filter1d(m,2*k+1);need=np.minimum(1,ceil/np.maximum(pk,1e-9));inv=1-need;o=np.empty(len(inv),np.float32);_follow(inv.astype(np.float32),0.0,np.exp(-1/(r*SR)),o)
    g=1-uniform_filter1d(o,k);y=x*(g[:,None] if x.ndim==2 else g);return np.clip(y,-ceil,ceil).astype(np.float32)
_ir={}
def ir(kind):
    if kind in _ir:return _ir[kind]
    P={'sala':(2.6,.022,6500,180,.9),'chiesa':(4.6,.035,5200,160,1.),'stanza':(.55,.004,8000,150,.6),'piastra':(1.5,.006,9000,300,.9),'grotta':(3.4,.05,3000,90,.8),'corta':(.28,.002,9000,200,.5),'metallo':(1.1,.003,10000,500,.9)}[kind]
    t60,pre,hi,lo,wd=P;n=int(t60*1.15*SR);r=np.random.default_rng(len(kind)*97+int(t60*10));out=[]
    for c in range(2):
        y=np.zeros(n)
        for f0,f1,k in((60,350,1.12),(350,1500,1.),(1500,4500,.78),(4500,14000,.45)):
            y+=sg.sosfilt(sg.butter(2,[f0/(SR/2),f1/(SR/2)],'band',output='sos'),r.standard_normal(n))*np.exp(-6.9078*np.arange(n)/(SR*t60*k))
        b=np.minimum(1,np.arange(n)/(SR*.012*t60));y*=b
        for j in range(9):
            k=int((pre*.4+r.random()*.03*min(t60,2))*SR);y[k]+=r.choice([-1,1])*3.2*(1-j*.08)
        if kind=='metallo':
            for f in(431,1187,2093,3371): y+=sg.lfilter([1],[1,-2*.9992*np.cos(2*np.pi*f/SR),.9992**2],y*.004)
        y=lp(hp(y.astype(np.float32),lo),hi);out.append(np.concatenate([np.zeros(int(pre*SR)),y]))
    h=np.stack(out,1);h=width(h.astype(np.float32),wd);h/=np.sqrt((h**2).sum(0).mean());_ir[kind]=h.astype(np.float32);return _ir[kind]
def verb(x,kind='sala',wet=1.,tail=True):
    h=ir(kind);x=st(x);y=np.stack([sg.oaconvolve(x[:,c],h[:,c]) for c in range(2)],1).astype(np.float32)*wet
    return y if tail else y[:len(x)]
def mix(*xs):
    n=max(len(x) for x in xs);y=np.zeros((n,2),np.float32)
    for x in xs: x=st(x);y[:len(x)]+=x
    return y
def at(y,x,t,g=1.):
    """somma x in y al tempo t (s), allungando se serve"""
    k=max(0,int(t*SR));x=st(x)
    if k+len(x)>len(y): y=np.concatenate([y,np.zeros((k+len(x)-len(y),2),np.float32)])
    y[k:k+len(x)]+=x*g;return y
def norm(x,p=.9): return (x/max(1e-9,np.abs(x).max())*p).astype(np.float32)
def amp(x,g=14,cab=True,tone=0):
    """ampli per chitarra: mono in, mono out"""
    y=hp(x,85);y=peak(y,850,5,.8);y=y/(np.percentile(np.abs(y),99.7)+1e-6)*.5
    y=os2(y,lambda v:np.tanh(np.tanh(v*g*.5+.12)*g*.42)-.0);y=y-lp(y,25)
    if cab: y=hp(lp(lp(y,4300,3),5600,2),95,2);y=peak(y,125,3,1.);y=peak(y,430,-4,.9);y=peak(y,2400,4+tone,.9)
    return y*.35
# ---- misure
def lufs(x,sr=SR):
    import pyloudnorm as pl,warnings;warnings.filterwarnings('ignore')
    if len(x)<sr*.45: x=np.concatenate([x,np.zeros((int(sr*.45)-len(x)+1,)+x.shape[1:],np.float32)])
    return pl.Meter(sr).integrated_loudness(x.astype(np.float64))
def bands(x):
    X=np.abs(np.fft.rfft(mono(x)))**2;f=np.fft.rfftfreq(len(x),1/SR);E=[(20,80),(80,250),(250,700),(700,2000),(2000,5000),(5000,16000)];t=X.sum()
    return ' '.join(f'{10*np.log10(X[(f>=a)&(f<b)].sum()/t+1e-9):5.1f}' for a,b in E)

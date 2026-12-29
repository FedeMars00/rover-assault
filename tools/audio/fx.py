"""Banco per gli effetti: impulsi, corpi risonanti, versi, granelli. Tutto mono, 44100 Hz."""
from song import *
G={}  # nome -> dict(fn,n,p,lv,st)
def s(name,n=1,p='c',lv=-20,st=False):
    def w(f):
        assert name not in G,name
        G[name]=dict(fn=f,n=n,p=p,lv=lv,st=st);return f
    return w
def R(a,b):return float(rng.uniform(a,b))
def T(n):return np.arange(n)/SR
def L(d):return int(d*SR)
def z(d):return np.zeros(L(d),np.float32)
def put(y,x,t=0.,g=1.):
    k=int(t*SR);x=mono(x)
    if k+len(x)>len(y):y=np.concatenate([y,np.zeros(k+len(x)-len(y),np.float32)])
    y[k:k+len(x)]+=(x*g).astype(np.float32);return y
def tut(*a):
    """tut((x,t,g),...)"""
    y=z(.01)
    for q in a:
        x,t,g=(q if isinstance(q,tuple) else(q,0,1)) if not isinstance(q,tuple) or len(q)==3 else(q[0],q[1],1);y=put(y,x,t,g)
    return y
def sw(f0,f1,d,curva=1.,forma='sin',dec=None):
    """fischio che scivola da f0 a f1"""
    n=L(d);u=np.linspace(0,1,n)**curva;f=f0*(f1/f0)**u;ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph) if forma=='sin' else(saw(f) if forma=='saw' else np.sign(np.sin(ph))*.7 if forma=='sq' else 2/np.pi*np.arcsin(np.sin(ph)))
    return (x*(expd(n,dec) if dec else np.ones(n))).astype(np.float32)
def buf(d,a,b,dec,col=0,o=2):
    """soffio di rumore filtrato che si spegne"""
    n=L(d);return bp(noise(n,col),a,min(b,20000),o)*expd(n,dec)*3
def modi(fs,ds,gs,d,jit=.01):
    n=L(d);t=T(n);y=np.zeros(n)
    for f,e,g in zip(fs,ds,gs):y+=g*np.sin(2*np.pi*f*(1+R(-jit,jit))*t+R(0,.6))*np.exp(-6.9*t/e)
    return y.astype(np.float32)
def bip(a,b,d,g=1.):
    """impulso di sintetizzatore che scende: il corpo di tutte le materie"""
    n=L(d);f=sweep(a,b,n,.6);return fade((svf(saw(f).astype(np.float32),np.clip(f*4,200,12000),1.4)*expd(n,d*.9)*g).astype(np.float32),.0005,.01)
def pietra(k=1.,d=.25):return som(bip(330*k,140*k,min(d,.09),.7),nb(min(d,.1),500,5000,.06,.6))
def legno(k=1.,d=.25):return som(bip(520*k,300*k,min(d,.07),.8),nb(.02,800,5000,.015,.4))
def vetro(k=1.,d=.5):return som(bip(2300*k,1500*k,min(d,.1),.5),bip(3400*k,2500*k,min(d,.07),.35))
def ferro(k=1.,d=.5):return som(met(min(d,.28),min(d,.22),1.,.4*max(k,.4)),bip(700*k,260*k,min(d,.12),.6))
def carne(k=1.,d=.25):return som(bip(240*k,70*k,min(d,.14),1.),nb(.05,300,2500,.04,.4))
def bolla(f=500,d=.09,su=1.8):return fade(sw(f,f*su,d,1.6)*env(L(d),[(0,0),(.004,1),(d*.5,.6),(d,0)]),.001,.01)
def schegge(fn,n,d,k0=.7,k1=1.6,g=.5,pow_=1.7):
    y=z(d+.3)
    for i in range(n):y=put(y,fn(R(k0,k1),.18),d*rng.random()**pow_,g*R(.3,1))
    return y
def granelli(d,dens,a,b,dec=.004,env_=None):
    """crepitio: sabbia, brace, ghiaccio sottile"""
    n=L(d);y=np.zeros(n,np.float32);m=int(d*dens)
    for i in range(m):
        t=rng.random();e=1 if env_ is None else np.interp(t,*env_)
        if rng.random()>e:continue
        k=L(R(.5,1.5)*dec*5);x=noise(k)*expd(k,R(.6,1.6)*dec*5);j=int(t*(n-k));y[j:j+k]+=x*R(.2,1)
    return bp(y,a,b)
def aria_(d,f0,f1,q=1.2,pts=None,col=.5):
    """vento o spostamento d'aria con filtro mobile"""
    n=L(d);x=svf(noise(n,col),np.geomspace(f0,f1,n) if np.ndim(f0)==0 else np.interp(np.linspace(0,1,n),np.linspace(0,1,len(f0)),f0),q,'bp')
    return x*env(n,pts or[(0,0),(d*.5,1),(d,0)])*2
def botto(d=.9,f0=120,f1=38,sporco=2.,corpo=.8,cima=.7):
    """esplosione: colpo, corpo, coda. le armoniche del grave la fanno sentire anche dal telefono"""
    f0*=1.3;n=L(d);sub=sw(f0,f1,d,.35)*expd(n,d*.7);x=np.tanh(sub*sporco*1.6)*corpo;r=noise(n,1.);r=svf(r,np.geomspace(5200,260,n),.8)*expd(n,d*.8)*2.6;c=buf(min(.08,d),900,9000,.035)
    y=x+r*cima;y[:len(c)]+=c*1.1;return fade(np.tanh(y*1.5)*.8,.0004,d*.25)
def tubo(x,fs,q=9,g=1.):
    return sum(reson(x,f,q) for f in fs)*g
def verso(x,f,voc='a',k=1.,mischia=.25):
    """fa parlare un suono: formanti"""
    y=np.zeros(len(x),np.float32)
    for F,g in FORM[voc]:y+=reson(x,F*k,F/(80+F*.05))*g
    return y*1.6+x*mischia
def fm(f,ratio,idx,fb=0.):
    ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph+idx*np.sin(ph*ratio+fb*np.sin(ph*ratio)))
def gola(f0,f1,d,voc='a',k=.8,ruv=.5,vib=(0,0),pts=None,sub=.35,breath=.25):
    """verso di creatura: due oscillatori che si modulano dentro un filtro. nessuna voce"""
    n=L(d);t=T(n);f=np.interp(np.linspace(0,1,n),np.linspace(0,1,2) if np.ndim(f0)==0 else np.linspace(0,1,len(f0)),[f0,f1] if np.ndim(f0)==0 else f0).astype(float);f=f*(1+vib[1]*np.sin(2*np.pi*vib[0]*t))*(1+.05*ruv*np.sign(np.sin(2*np.pi*31*t)))
    x=np.tanh(fm(f,.5,2.5*ruv+1)*2);x=svf(x.astype(np.float32),np.clip({'a':1100,'o':700,'u':420,'e':1800,'m':300}[voc]*k*(1+.5*np.sin(2*np.pi*7*t)),100,9000),2.);return (x*env(n,pts or[(0,0),(.03,1),(d*.6,.85),(d,0)])).astype(np.float32)
def _sos_lp(f):return sg.butter(2,f/(SR/2),'low',output='sos')
def stride(f0,f1,d,ruv=1.,taglio=1400):
    """lamiera e archetto elettronici: due seghe stonate in un filtro che trema"""
    n=L(d);t=T(n);f=sweep(f0,f1,n,1.)*(1+.02*ruv*np.sin(2*np.pi*(9+4*t)*t));x=saw(f)+saw(f*1.414)*.6+saw(f*2.03)*.4;return (svf(x.astype(np.float32)*.5,np.clip(taglio*(1+.6*np.sin(2*np.pi*13*t)),150,9000),3.)*env(n,[(0,0),(d*.12,1),(d*.7,.8),(d,0)])).astype(np.float32)
def ringhio(m,d,ap=3.):
    """basso che ringhia: sega e sotto-ottava, filtro che si apre e si chiude"""
    n=L(d);t=T(n);f=hz(m)*(1+.012*np.sin(2*np.pi*5*t));x=saw(f)+saw(f*1.007)+pulse(f*.5,.5)*.8;w=svf(x.astype(np.float32)*.5,np.clip(260+900*(.5+.5*np.sin(2*np.pi*ap*t))*env(n,[(0,.2),(d*.2,1),(d,.15)]),90,6000),2.6);return (np.tanh(w*1.8)*env(n,[(0,0),(.02,1),(d*.7,.8),(d,0)])).astype(np.float32)
def nota(k,m,d=.4,v=.8,**kw):return mono(ins(k).note(m,d,v,**kw))*3
def pc(name,v=.9,semi=0,d=None):
    x=mono(perc(name,v))
    if semi:x=pitch(x,semi)
    return fade(x[:L(d)],.0003,min(.2,d*.5)) if d else x
def eco(x,kind='stanza',g=.3,d=None):
    y=verb(x,kind,g).mean(1);y[:len(x)]+=x
    if d:y=fade(y[:L(d)],0,min(d*.5,.6))
    return y
def ecoS(x,kind='sala',g=.4,d=None):
    """versione larga, per i momenti grandi"""
    y=verb(x,kind,g);y[:len(x)]+=st(x)
    if d:y=fade(y[:L(d)],0,min(d*.5,1.2))
    return y
def rit(x,pts):return x*env(len(x),pts)
def rov(x):return x[::-1].copy()
def livello(x):
    """volume percepito di un effetto: finestra piu' forte di 60 ms, pesata sui medi"""
    y=mono(x);y=peak(hp(y,160),2800,3,.6)+.75*lp(mono(x),170);k=L(.06);e=np.sqrt(np.convolve(y**2,np.ones(k)/k,'same'));return 20*np.log10(e.max()+1e-9)
def cura(x,lv,st_):
    x=(x if x.ndim==2 else x).astype(np.float32);x=hp(x,55 if not st_ else 38)
    m=np.abs(x).max(1) if x.ndim==2 else np.abs(x);on=np.nonzero(m>m.max()*.0025)[0];x=x[max(0,on[0]-8):on[-1]+1];x=fade(x,.0003,min(.02,len(x)/SR*.2))
    if not st_ and x.ndim==2:x=x.mean(1)
    if st_ and x.ndim==1:x=st(x)
    x=x*db(lv-livello(x));p=np.abs(x).max()
    if p>.93:x=os2(x/.93,lambda v:np.tanh(v*1.0)/np.tanh(1.),2)*.93;x=np.clip(x,-.97,.97)
    return x

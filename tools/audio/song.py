"""Partitura -> audio. Una canzone e' fatta di sezioni (segmenti) e di due gruppi: A (sempre) e B (battaglia)."""
from banco import *
# ---- voci sintetiche
FORM={'a':((730,1),(1090,.5),(2440,.18),(3400,.1)),'o':((480,1),(840,.4),(2410,.08),(3300,.05)),'u':((320,1),(800,.18),(2240,.04),(3000,.03)),'e':((530,1),(1840,.3),(2480,.16),(3500,.08)),'m':((250,1),(1100,.06),(2200,.03),(3000,.01))}
def saw(f):
    """dente di sega senza alias (polyBLEP), f = curva in Hz"""
    dt=f/SR;ph=np.cumsum(dt)%1.;y=2*ph-1;a=ph<dt;t=ph/dt;y=np.where(a,y-(2*t-t*t-1),y);b=ph>1-dt;t=(ph-1)/dt;return np.where(b,y-(t*t+2*t+1),y).astype(np.float32)
def N_(s):return midi(s)
def parse(s):
    """'D4:1 F4+A4:.5:.8 r:2' -> (inizio,durata,[note],forza)"""
    t=0;o=[];d=1.
    for w in s.split():
        if w=='|':continue
        p=w.split(':');d=float(eval(p[1])) if len(p)>1 and p[1] else d;v=float(p[2]) if len(p)>2 else None
        if p[0]!='r':o.append((t,d,[midi(x) for x in p[0].split('+')],v))
        t+=d
    return o,t
class Track:
    def __init__(s,S,name,inst,stem='A',g=0.,pan=0.,send=None,fx=None,w=1.,hum=.006,hv=.07,legato=1.,delay=0.):
        s.S=S;s.name=name;s.inst=inst;s.stem=stem;s.g=g;s.pan=pan;s.send=send or{};s.fx=fx;s.w=w;s.hum=hum;s.hv=hv;s.leg=legato;s.delay=delay;s.ev={}
    def n(s,b,d,m,v=.7,**k):s.ev.setdefault(s.S.cur,[]).append((b,d,m,v,k));return s
    def s(s,b,txt,v=.7,tr=0,k=1,**kw):
        o,t=parse(txt)
        for a,d,ms,vv in o:
            for m in ms:s.n(b+a*k,d*k*s.leg,m+tr,v*(vv if vv else 1),**kw)
        return b+t*k
    def m(s,*a,**k):
        """come s, ma e' melodia principale: resta scritta in partitura e non entra nel gioco"""
        return s.s(*a,mel=1,**k)
    def canta(s,f):
        for e in s.ev.get(s.S.cur,[]):
            if f(e[0]):e[4]['mel']=1
    def d(s,b,step=.25,v=.8,**lanes):
        """griglia: nome='x..X..o.' X accento, x normale, o piano, g fantasma"""
        for nm,p in lanes.items():
            p=p.replace(' ','').replace('|','')
            for i,c in enumerate(p):
                if c!='.':s.n(b+i*step,.1,nm,v*{'X':1.18,'x':.85,'o':.6,'g':.38}[c])
        return s
    def p(s,b,step,v,m,g):
        for i,c in enumerate(g.replace(' ','')):
            if c!='.':s.n(b+i*step,.12,m,v*{'X':1.15,'x':.85,'o':.6,'g':.38}[c])
        return s
class Song:
    def __init__(s,name,bpm,swing=0.):mondo(name);s.name=name;s.bpm=bpm;s.T={};s.secs=[];s.cur=None;s.sw=swing;s.bpb=4;s.meta={}
    def sec(s,name,bars,bpb=None,**meta):s.cur=name;s.secs.append((name,bars*(bpb or s.bpb)));s.meta[name]=meta;return s
    def t(s,name,inst=None,**k):
        if name not in s.T:s.T[name]=Track(s,name,inst,**k)
        return s.T[name]
    def tm(s,b):
        if s.sw:
            f=b%1;b=b-f+(f*(1+s.sw) if f<=.5 else .5*(1+s.sw)+(f-.5)*(1-s.sw))
        return b*60/s.bpm
    def render(s,tail=3.,only=None,solo=None,bus=None,due=False):
        """due=True: ritorna (tutto, senza melodia)"""
        out={};ou2={}
        for nm,beats in s.secs:
            if only and nm not in only:continue
            L=int((beats*60/s.bpm+tail)*SR);stem={};ste2={}
            snd={};sn2={}
            for t in s.T.values():
                ev=t.ev.get(nm)
                if not ev or(solo and t.name not in solo):continue
                r=np.random.default_rng(abs(hash_(s.name+nm+t.name)));y=np.zeros((L,2),np.float32);mel=due and any('mel' in e[4] for e in ev);yn=y.copy() if mel else None
                for b,d,m,v,k in ev:
                    t0=max(0,s.tm(b)+r.normal(0,t.hum)*min(1,abs(b)*50)+t.delay+k.get('dt',0));du=max(.02,s.tm(b+d)-s.tm(b));v=float(np.clip(v*(1+r.normal(0,t.hv)),.05,1));kk={q:w for q,w in k.items() if q in('a','r','det','glide','cut')}
                    if isinstance(m,str):
                        x=perc(m,v)
                        if 'det' in k:x=pitch(x,k['det'])
                        if 'cho' in k:x=fade(x[:int(k['cho']*SR)],.0005,min(.08,k['cho']*.4))
                    else:
                        x=ins(t.inst).note(m,du,v,**kk);sw=k.get('sw')
                        if sw:
                            n=len(x);u=np.linspace(0,1,n)*(du+x.shape[0]*0+.0001)/du;u=np.arange(n)/SR/du;z={'<':.35+.65*np.clip(u,0,1),'>':1-.6*np.clip(u,0,1),'<>':.4+.6*np.sin(np.pi*np.clip(u,0,1))}[sw];x=x*z[:,None].astype(np.float32)
                    if 'pn' in k:x=pan(x,k['pn'])
                    i=int(t0*SR);j=min(L,i+len(x))
                    if j>i:
                        y[i:j]+=x[:j-i]
                        if mel and 'mel' not in k:yn[i:j]+=x[:j-i]
                def catena(y):
                    if t.fx:y=t.fx(y)[:L]
                    if t.w!=1:y=width(y,t.w)
                    if t.pan:y=pan(y,t.pan)
                    y=y*db(t.g+BI.get(s.name,{}).get(t.name,0))
                    if len(y)<L:y=np.concatenate([y,np.zeros((L-len(y),2),np.float32)])
                    return y
                y=catena(y)
                if os.environ.get('BIL'):
                    q=catena(yn) if mel else y;l=lufs(q) if np.abs(q).max()>1e-4 else -99;s.__dict__.setdefault('bil',{}).setdefault(t.name,{})[nm]=float(l)
                for ST,SN,z in((stem,snd,y),)+(((ste2,sn2,catena(yn) if mel else y),) if due else()):
                    ST.setdefault(t.stem,np.zeros((L,2),np.float32));ST[t.stem]+=z
                    for kind,g in t.send.items():SN.setdefault((t.stem,kind),np.zeros((L,2),np.float32));SN[(t.stem,kind)]+=z*db(g)
            for ST,SN in((stem,snd),(ste2,sn2)):
                for (q,kind),x in SN.items():ST[q]+=verb(x,kind,tail=False)
            for q in stem:
                x=hp(stem[q],38,2);x2=hp(ste2[q],38,2) if due else None
                if bus and q in bus:x2=bus[q](x2,x) if due else None;x=bus[q](x,x)
                stem[q]=fade(x,.0,min(1.6,tail*.6))
                if due:ste2[q]=fade(x2,.0,min(1.6,tail*.6))
            out[nm]=stem;ou2[nm]=ste2
        if os.environ.get('BIL'):os.makedirs('bil',exist_ok=True);json.dump(s.bil,open(f'bil/{s.name}.json','w'))
        return (out,ou2) if due else out
BI=json.load(open('bilancio.json')) if os.path.exists('bilancio.json') else {}# pesi delle parti: bilancia.py
def hash_(s):
    import zlib;return zlib.crc32(s.encode())
def join(out,S,stems=('A','B'),order=None,gain={}):
    """tutte le sezioni in fila, per ascolto e misure"""
    order=order or[n for n,_ in S.secs if n in out];B=dict(S.secs);y=np.zeros((1,2),np.float32);t=0
    for n in order:
        for q in stems:
            if q in out[n]:y=at(y,out[n][q],t,gain.get(q,1.))
        t+=B[n]*60/S.bpm
    return y
def wav(p,x,sr=SR):sf.write(p,np.clip(x,-1,1),sr,subtype='PCM_16')

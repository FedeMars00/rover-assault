"""Partitura -> audio. Una canzone e' fatta di sezioni (segmenti) e di due gruppi: A (sempre) e B (battaglia)."""
from orch import *
BR=K+'big-rusty-drums/Samples/';MB=V+'Membranophones/Struck Membranophones/'
RUG={ # batteria: nome -> (cartella, {microfono:guadagno})
'cassa':('kick_24/kick',{'kick':1.,'oh':.35}),'rull':('snare_14/center',{'top':1.,'bottom':.4,'oh':.6}),'rim':('snare_14/rimshot',{'top':1.,'bottom':.35,'oh':.6}),
'side':('snare_14/sidestick',{'top':1.,'oh':.5}),'spaz':('snare_14/brush',{'top':1.,'oh':.6}),'tomA':('tom_14/center',{'cl':1.,'oh':.5}),'tomM':('tom_18/center',{'cl':1.,'oh':.5}),'tomB':('tom_22/center',{'cl':1.,'oh':.5}),
'tomBm':('tom_22/mallet',{'cl':1.,'oh':.6}),'hc':('hihat_14/tc',{'cl':.7,'oh':.6}),'hh':('hihat_14/ho',{'cl':.6,'oh':.6}),'ho':('hihat_14/open',{'cl':.6,'oh':.6}),'ride':('ride_22/rd',{'cl':.6,'oh':.7}),'camp':('ride_22/bl',{'cl':.6,'oh':.7}),
'crash':('crash_17/cr',{'cl':.4,'oh':.9}),'china':('china_18/cn',{'cl':.4,'oh':.9}),'stack':('stack_3_layer/ed',{'cl':.6,'oh':.7}),'crashM':('crash_17/mallet',{'cl':.4,'oh':.9})}
PER={ # percussioni: nome -> (glob, regex strato)
'gc':(MB+'Bass Drum 1/*.wav',r'_v(?P<v>\d)'),'timp1':(MB+'Timpani 1/Hit/Timpani1_*.wav',r'_v(?P<v>\d)'),'timp3':(MB+'Timpani 1/Hit/Timpani3_*.wav',r'_v(?P<v>\d)'),'timp5':(MB+'Timpani 1/Hit/Timpani5_*.wav',r'_v(?P<v>\d)'),
'dar1':(MB+'Darbuka/Darbuka_1_*.wav',r'vl(?P<v>\d)'),'dar2':(MB+'Darbuka/Darbuka_2_*.wav',r'vl(?P<v>\d)'),'dar3':(MB+'Darbuka/Darbuka_3_*.wav',r'vl(?P<v>\d)'),'dar4':(MB+'Darbuka/Darbuka_4_*.wav',r'vl(?P<v>\d)'),'dar5':(MB+'Darbuka/Darbuka_5_*.wav',r'vl(?P<v>\d)'),
'telB':(MB+'Frame Drum/HDrumL_Hit_*.wav',r'_v(?P<v>\d)'),'telA':(MB+'Frame Drum/HDrumS_Hit_*.wav',r'_v(?P<v>\d)'),'telM':(MB+'Frame Drum/HDrumS_HitMuted_*.wav',r'_v(?P<v>\d)'),
'bonA':(MB+'Bongos/BongoH_Hit1_*.wav',r'_v(?P<v>\d)'),'bonB':(MB+'Bongos/BongoL_Hit1_*.wav',r'_v(?P<v>\d)'),'con':(MB+'Conga/Conga_HitN_*.wav',r'_v(?P<v>\d)'),'conM':(MB+'Conga/Conga_HitFM_*.wav',r'_v(?P<v>\d)'),'qui':(MB+'Conga/Quinto_HitN_*.wav',r'_v(?P<v>\d)'),'tum':(MB+'Conga/Tumba_HitN_*.wav',r'_v(?P<v>\d)'),
'log1':(SI+'Slit Drum/LogDrumHi_MedM_*.wav',r'_v(?P<v>\d)'),'log2':(SI+'Slit Drum/LogDrumLo_MedM_*.wav',r'_v(?P<v>\d)'),'cajB':(SI+'Cajon/Cajon_hit1_*.wav',r'_(?P<v>pp|mp|mf|f|ff|fff)_'),'caj':(SI+'Cajon/Cajon_hit3_*.wav',r'_(?P<v>pp|mp|mf|f|ff|fff)_'),
'clap':(SI+'Claps/*.wav',None),'shD':(SI+'Shaker, Small/Mid_ShakerDouble_Down*.wav',None),'shU':(SI+'Shaker, Small/Mid_ShakerDouble_Up*.wav',None),'shL':(SI+'Shaker, Large/LShaker_Hit*.wav',None),'cab':(SI+'Cabasa/Cabasa1_Hit*.wav',None),
'tamb':(SI+'Tambourine 1/Tamb1_Hit*.wav',r'_v(?P<v>\d)'),'legn':(SI+'Woodblock/wood_click_f*.wav',None),'clav':(SI+'Claves/Claves1_Hit*.wav',r'_v(?P<v>\d)'),'guiS':(SI+'Guiro/Guiro_Hit*.wav',None),'guiL':(SI+'Guiro/Guiro_Med*.wav',None),
'inc':(SI+'Anvil/Anvil_Hit1*.wav',r'_v(?P<v>\d)'),'inc2':(SI+'Anvil/Anvil_Hit2*.wav',r'_v(?P<v>\d)'),'fre':(SI+'Brake Drum/BrakeDrum1_Hammer*.wav',r'_v(?P<v>\d)'),'cow':(SI+'Cowbells/Cowbell1_Hit*.wav',r'_v(?P<v>\d)'),'ago1':(SI+'Agogo Bells/Agogo_High*.wav',r'_v(?P<v>\d)'),'ago2':(SI+'Agogo Bells/Agogo_Low*.wav',r'_v(?P<v>\d)'),
'tri':(SI+'Triangles/Triangle1_HitFM*.wav',None),'triA':(SI+'Triangles/Triangle1_HitM*.wav',None),'sona':(SI+'Sleigh Bells/Sleighbells_Hit*.wav',None),'vsl':(SI+'Vibraslap/Legacy/*.wav',None),'fru':(SI+'Slapstick/slapstick_rr*.wav',None),'rat':(SI+'Ratchet/Ratchet1_Crank*.wav',None),
'gong':(SI+'Gong 1/gong_mf.wav',None),'gongF':(SI+'Gong 1/gong_fff.wav',None),'gongP':(SI+'Gong 1/gong_p.wav',None),'piaS':(SI+'Suspended Cymbal 1/susCymb1_cresc_1.5s.wav',None),'piaL':(SI+'Suspended Cymbal 2/susCymb2_cresc_4s.wav',None),'piaB':(SI+'Suspended Cymbal 1/susCymb1_bow_13.wav',None),'pia':(SI+'Clash Cymbals 1/*ff*.wav',None),
'mare':(V+'Membranophones/Other Membranophones/Ocean Drum/OceanDrum_Sus_1_Mid.wav',None),'albe':(SI+'Mark Trees/Legacy/*.wav',None),'alA':(SI+'Bell Tree/Stroke/*.wav',None),'marc':(MB+'Legacy Snares/drum3_marching/*.wav',None),'rulG':(MB+'Bass Drum 2/bassdrum_roll_mf.wav',None),'timR':(MB+'Timpani 1/Roll/Timpani3*.wav',r'_v(?P<v>\d)'),'cim':(SI+'Finger Cymbals/*.wav',None)}
_pc={}
def perc(name,vel):
    """un colpo: ritorna l'audio stereo"""
    if name not in _pc:
        L={}
        if name in RUG:
            d,m=RUG[name];mics={k:g for k,g in m.items() if os.path.isdir(BR+d+'/'+k)};b=BR+d+'/'+next(iter(mics))
            for f in sorted(os.listdir(b)):
                q=re.search(r'vl(\d+)',f);L.setdefault(int(q[1]) if q else 1,[]).append([(BR+d+'/'+k+'/'+f,g) for k,g in mics.items() if os.path.exists(BR+d+'/'+k+'/'+f)])
        else:
            g,rx=PER[name];F=sorted(glob.glob(g));assert F,name
            for f in F:
                v=1.
                if rx:
                    q=re.search(rx,os.path.basename(f));
                    if q:v=q['v'];v=float(v) if v.isdigit() else {'pp':1,'p':1,'mp':2,'mf':3,'f':4,'ff':5,'fff':6}[v]
                L.setdefault(v,[]).append([(f,1.)])
        _pc[name]=[L,sorted(L),{},None]
    L,vs,rr,_=_pc[name];v=vs[min(len(vs)-1,int(vel*len(vs)*.999))];o=L[v];i=rr.get(v,int(rng.integers(len(o))));rr[v]=(i+1)%len(o);y=None
    for f,g in o[i%len(o)]:
        x=load(f)*g;y=x if y is None else (y[:min(len(y),len(x))]+x[:min(len(y),len(x))])
    y=y[onset(y,.02):]
    if _pc[name][3] is None:
        # volume di riferimento: il picco dello strato forte
        t=0
        for f,g in L[vs[-1]][0]:t=t+np.abs(load(f)).max()*g
        _pc[name][3]=.7/max(1e-4,t)
    return y*_pc[name][3]*((.45+.55*vel) if len(vs)>1 else vel)
# ---- voci sintetiche
FORM={'a':((730,1),(1090,.5),(2440,.18),(3400,.1)),'o':((480,1),(840,.4),(2410,.08),(3300,.05)),'u':((320,1),(800,.18),(2240,.04),(3000,.03)),'e':((530,1),(1840,.3),(2480,.16),(3500,.08)),'m':((250,1),(1100,.06),(2200,.03),(3000,.01))}
def saw(f):
    """dente di sega senza alias (polyBLEP), f = curva in Hz"""
    dt=f/SR;ph=np.cumsum(dt)%1.;y=2*ph-1;a=ph<dt;t=ph/dt;y=np.where(a,y-(2*t-t*t-1),y);b=ph>1-dt;t=(ph-1)/dt;return np.where(b,y-(t*t+2*t+1),y).astype(np.float32)
class Coro:
    a=.25;r=.7;gain=1.
    def __init__(s,voc='a',n=9,vib=1.,breath=.12):s.voc=voc;s.n=n;s.vib=vib;s.br=breath
    def note(s,m,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        a=a or s.a;r=r or s.r;N=int((dur+r)*SR);t=np.arange(N)/SR;y=np.zeros((N,2),np.float32);up=m>=59
        for i in range(s.n):
            d=rng.normal(0,.09);vr=rng.uniform(4.6,5.8);vd=rng.uniform(.1,.26)*s.vib*np.clip((t-.25)/.6,0,1);dr=np.interp(t,np.linspace(0,dur+r+.1,8),rng.normal(0,.05,8))
            if glide:gl=glide*np.exp(-t/.09)
            else: gl=-.5*rng.random()*np.exp(-t/.07)
            f=440*2**((m+det+d+dr+gl+vd*np.sin(2*np.pi*vr*t+rng.uniform(0,6)))/12-69/12);x=saw(f);x=lp(x,2600+2500*vel,1);z=np.zeros(N,np.float32);k=rng.uniform(.95,1.06)*(1.12 if up else .94)
            x=x+noise(N)*s.br
            for F,g in FORM[s.voc]:z+=reson(x,F*k,F/(70+F*.045))*g
            on=int(rng.uniform(0,.05)*SR);z=np.concatenate([np.zeros(on,np.float32),z])[:N];y+=pan(z,rng.uniform(-.8,.8))
        e=env(N,[(0,0),(a,1),(dur,1),(dur+r,0)]);e=e*e*(3-2*e);return y*e[:,None]*(.30/np.sqrt(s.n))*(.3+.7*vel)*s.gain
class Syn:
    """sub, sinusoide di vetro, sega morbida: usati con parsimonia"""
    def __init__(s,k,a=.01,r=.1,gain=1.):s.k=k;s.a=a;s.r=r;s.gain=gain
    def note(s,m,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        a=a or s.a;r=r or s.r;N=int((dur+r)*SR);t=np.arange(N)/SR;f=440*2**((m+det-69)/12)
        if s.k=='sub':x=np.tanh(1.6*np.sin(2*np.pi*f*t+.0))*.6
        elif s.k=='carillon':# lamella: parziali di una barretta incastrata
            x=sum(g*np.exp(-t*d)*np.sin(2*np.pi*f*q*t) for q,g,d in((1,1,2.6),(2.003,.12,4),(6.27,.28,9),(12.1,.05,22)));x+=.12*noise(N)*np.exp(-t*220)*3
        elif s.k=='vetro':x=(np.sin(2*np.pi*f*t+.6*np.sin(2*np.pi*4.7*t)*.02*f/50)+.25*np.sin(2*np.pi*f*2.01*t))*.5
        elif s.k=='pad':
            x=np.zeros((N,2),np.float32)
            for i in range(6):x+=pan(saw(np.full(N,f*2**(rng.normal(0,.07)/12))),rng.uniform(-.9,.9))
            x=lp(x*.09,(cut or 1400),2);e=env(N,[(0,0),(a,1),(dur,1),(dur+r,0)]);return x*e[:,None]*(.3+.7*vel)*s.gain
        x=x.astype(np.float32)*env(N,[(0,0),(a if s.k!='carillon' else .001,1),(max(dur,.01),1),(dur+r,0)]);return st(x)*(.3+.7*vel)*.5*s.gain
SYN={'coroA':Coro('a'),'coroO':Coro('o'),'coroU':Coro('u'),'coroM':Coro('m',7),'voce':Coro('o',2,1.4,.2),'sub':Syn('sub'),'car':Syn('carillon',r=1.4),'vetro':Syn('vetro',a=.15,r=.6),'pad':Syn('pad',a=.4,r=.8)}
class Power:
    """accordi di chitarra distorta, due riprese a sinistra e destra. q = intervalli"""
    def __init__(s,mute=False,g=14,q=(0,7,12),src=None):s.m=mute;s.g=g;s.q=q;s.a=.001;s.r=.06;s.src=src
    def note(s,n,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        i=I(s.src or('chS' if s.m else 'ch'));o=[]
        for side in(-1,1):
            y=None
            for q in s.q:
                x=i.note(n+q,min(dur,.32) if s.m else dur,.95,r=.05,det=rng.normal(0,.03));x=mono(x);y=x if y is None else y[:min(len(y),len(x))]+x[:min(len(y),len(x))]
            o.append(pan(amp(y,s.g),side*.85))
        n=min(map(len,o));return fade((o[0][:n]+o[1][:n])*(.35+.65*vel)*getattr(s,'gain',1.),.001,.03)
SYN['pwr']=Power();SYN['pwrM']=Power(True);SYN['pwr5']=Power(q=(0,7));SYN['lead']=Power(g=20,q=(0,),src='ch')
TP={1:41.55,2:46.84,3:49.54,4:52.48,5:54.62}
class Timp:
    gain=1.;a=0;r=.3
    def __init__(s,roll=False):s.roll=roll;s.rr=0
    def note(s,n,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        i=min(TP,key=lambda q:abs(TP[q]-n));s.rr+=1
        if s.roll:
            F=sorted(glob.glob(MB+f'Timpani 1/Roll/Timpani{i}*.wav'));f=F[-1 if vel>.6 else 0]
        else:
            v=4 if vel>.72 else(3 if vel>.42 else 2);F=sorted(glob.glob(MB+f'Timpani 1/Hit/Timpani{i}_Hit_v{v}_*.wav'));f=F[s.rr%len(F)]
        x=load(f);x=x[onset(x):];x=x/np.abs(x[:SR]).max()*.6;y=pitch(x,n-TP[i]+det);N=int((max(dur,.05)+(r or(.5 if s.roll else 2.2)))*SR);y=y[:N];return fade(y,.0005,min(1.2,len(y)/SR*.6))*(.3+.7*vel)
SYN['timp']=Timp();SYN['timpR']=Timp(True)
for k_,v_ in SYN.items():
    if k_ in('timp','timpR'):continue
    if 'syn:'+k_ not in inst._gn:
        q=[lufs(v_.note(m,.9,.75)) for m in((50,57,64) if k_!='sub' else (36,40,44))];inst._gn['syn:'+k_]=float(np.mean(q));json.dump(inst._gn,open(inst.GC,'w'))
    v_.gain=db(-20-inst._gn['syn:'+k_])
def ins(k):return SYN[k] if k in SYN else I(k)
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
    def __init__(s,name,bpm,swing=0.):s.name=name;s.bpm=bpm;s.T={};s.secs=[];s.cur=None;s.sw=swing;s.bpb=4;s.meta={}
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
                    y=y*db(t.g)
                    if len(y)<L:y=np.concatenate([y,np.zeros((L-len(y),2),np.float32)])
                    return y
                y=catena(y)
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
        return (out,ou2) if due else out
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

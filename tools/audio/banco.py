"""BANCO DI SINTETIZZATORI (8.3.0, scelta utente: "tutti i suoni piu' digitali", niente violini, campane, pianoforte; 8.4.0: "togliamo la chitarra da qualsiasi parte del gioco"). Nessun campione registrato: tutto e' calcolato qui.
Le partiture chiamano ancora gli strumenti col vecchio nome (vni, pno, car...): FAM dice quale sintetizzatore li suona."""
import os,re,json,glob,numpy as np,soundfile as sf
from dsp import *
# CHITARRA VIETATA: niente accordi distorti, niente quinte sature, niente bassi in saturazione, niente note che si spengono come una corda (attacco secco + filtro che si chiude + coda esponenziale).
# Le note brevi sono impulsi a filtro fermo, con un tetto piatto e una chiusura netta.
NN={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}
def midi(s):
    m=re.fullmatch(r'([A-Ga-g])([#sb]*)(-?\d)',s);n=NN[m[1].lower()]
    for c in m[2]: n+=1 if c in '#s' else -1
    return n+12*(int(m[3])+1)
def hz(m):return 440*2**((np.asarray(m,float)-69)/12)
def _saw(f):
    dt=f/SR;ph=np.cumsum(dt)%1.;y=2*ph-1;a=ph<dt;t=ph/dt;y=np.where(a,y-(2*t-t*t-1),y);b=ph>1-dt;t=(ph-1)/dt;return np.where(b,y-(t*t+2*t+1),y)
def pulse(f,w=.5):
    """onda quadra a larghezza variabile, senza alias"""
    ph=np.cumsum(f/SR);p2=(ph+w)%1.;p1=ph%1.;dt=f/SR
    def bl(p):
        y=2*p-1;a=p<dt;t=p/dt;y=np.where(a,y-(2*t-t*t-1),y);b=p>1-dt;t=(p-1)/dt;return np.where(b,y-(t*t+2*t+1),y)
    return (bl(p1)-bl(p2)+(2*w-1))*.8
def sweep(f0,f1,n,curva=.35):return f0*(f1/f0)**(np.linspace(0,1,n)**curva)
def adsr(n,a,d,su,dur,r):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4))*(su+(1-su)*np.exp(-np.maximum(0,t-a)/max(d,1e-3)));k=t>dur;e=np.where(k,e*np.clip(1-(t-dur)/max(r,1e-3),0,1)**1.6,e);return e.astype(np.float32)
# famiglia -> strumenti
FAM={}
for fam,l in {'pad':'vni vle vlc cb vln saltA arco vibB cali corno','trem':'vniT vleT vlcT','plk':'vniS vleS vlcS cbS vniP vlcP cbP vlnS dan arpa arpaF salt strum danT danV chS chG','brs':'tbn tba trb trbM tbnS tbaS','ld':'fg fgS cl clS fl ob fldA fldB oca arm armN','org':'org orgQ orgP orgR','key':'pno gran clav clavF','muro':'ch','bas':'bas basS basB bpz','blp':'mar xil bal kal kalT mbi','png':'glk vib chime camp'}.items():
    for k in l.split():FAM[k]=fam
CORTI={'vniS','vleS','vlcS','cbS','tbnS','tbaS','fgS','clS','chS','basS'}
# timbro di ogni luogo: taglio del filtro, risonanza, onda (0 sega, altrimenti larghezza dell'impulso), apertura del coro, tremolo d'altezza (Hz, semitoni), altezza della batteria
MONDI={'':(1,1,0,1,(0,0),0),
'robigo':(.95,1.15,0,1,(0,0),0),'fameterna':(1.05,1.25,0,1.2,(0,0),-1),# sega ruvida
'manes':(1.4,1.2,.18,.6,(5.2,.05),3),'candore':(1.45,1.25,.22,.7,(5.2,.05),2),# impulsi stretti, vitrei
'persona':(.95,1.6,.5,.7,(6,.07),1),'dilago':(.9,1.9,.42,.9,(3.1,.14),-1),# quadre che gorgogliano
'favilla':(.72,1.1,0,1.5,(.7,.08),-3),'deriva':(.9,1.35,0,1.9,(.8,.1),-3),# scuro, largo, stonato
'augura':(.85,.9,.33,1.8,(.35,.12),-2),'numen':(1.1,1.1,.33,1.6,(.5,.08),-1),# liquido, lento
'zarko':(1.15,1.4,.3,.4,(6.5,.12),4),'casino':(1.25,1.4,.3,.4,(6.5,.1),4)}# console da fiera
_m=['']
def mondo(n):_m[0]=n if n in MONDI else ''
def voce(fam,m,dur,vel,cut=None,glide=None,det=0.):
    """una nota mono o stereo"""
    REL={'pad':.35,'trem':.25,'plk':.07,'brs':.12,'ld':.12,'org':.08,'key':.15,'muro':.14,'bas':.06,'blp':.06,'png':.24,'cor':.6,'sub':.08}[fam]
    dur=min(dur,{'plk':.14,'blp':.07,'png':.13}.get(fam,99.))
    n=int((dur+REL)*SR);t=np.arange(n)/SR;TG,RI,ON,CO,VB,_=MONDI[_m[0]];g=(glide or 0)*np.exp(-t/.06)+VB[1]*np.sin(2*np.pi*VB[0]*t)*np.minimum(1,t/.25);f=hz(m+det+g);br=.35+.65*vel
    if 1:
        def ss(k,sp,w=None):
            o=np.zeros((n,2),np.float32)
            for i in range(k):
                q=f*2**(((i/(k-1)-.5) if k>1 else 0)*sp*CO/12);x=(pulse(q,ON) if ON else _saw(q)) if w is None else pulse(q,w);x=np.roll(x,int(rng.integers(400)));o+=pan(x.astype(np.float32),(i/(k-1)-.5)*1.5 if k>1 else 0)
            return o/np.sqrt(k)
        def flt(x,b,env_,q=1.):
            fc=np.clip(b*TG*(1+env_),60,15000);return svf(x,fc,q*RI)
        ex=np.exp(-t/.16)
        if fam=='sub':y=np.tanh(1.6*np.sin(2*np.pi*np.cumsum(f)/SR));e=adsr(n,.004,.5,.9,dur,.06)
        elif fam=='bas':y=flt((_saw(f)*.35+np.sin(2*np.pi*np.cumsum(f)/SR)*.9+pulse(f*2,.5)*.12).astype(np.float32),420+300*vel,0.,.8);e=adsr(n,.006,.3,.85,dur,.05)
        elif fam=='muro':y=flt(ss(5,.3),700+900*vel,.4*np.sin(np.pi*np.clip(t/max(dur,.1),0,1)),.8);e=adsr(n,.03,.5,.8,dur,.13)
        elif fam=='brs':y=flt(ss(5,.16),500+1700*vel,2.4*np.minimum(1,t/.05)*np.exp(-t/.35),1.2);e=adsr(n,.015,.4,.7,dur,.12)
        elif fam in('pad','cor'):y=flt(ss(7,.26),(cut or 700+1100*vel),.5*np.sin(np.pi*np.clip(t/max(dur,.1),0,1)),.9);e=adsr(n,min(.16,dur*.3),1.,.85,dur,REL)
        elif fam=='trem':y=flt(ss(5,.2),1500,.6,1.2);e=adsr(n,.01,.5,.8,dur,.1)*(.3+.7*(np.sin(2*np.pi*12*t)>0))
        elif fam=='org':y=flt(ss(3,.08,.5),1900,.3,1.);e=adsr(n,.006,.5,.85,dur,.07)
        elif fam=='ld':y=flt(ss(3,.1,.35),1300+1500*vel,.8*ex,1.3);e=adsr(n,.012,.4,.8,dur,.1)
        elif fam=='key':y=flt(ss(3,.1,.4),600+700*vel,.3*ex,.9);e=adsr(n,.014,.6,.5,dur,.14)
        elif fam=='plk':y=flt(ss(3,.1,.5),900+900*vel,0.,.9);e=adsr(n,.007,.5,.85,dur,.06)
        elif fam=='blp':y=flt(ss(1,0,.5),float(np.mean(f))*2.6,0.,.8);e=adsr(n,.003,.5,.9,dur,.05)
        else:y=flt(ss(2,.05,.5),float(np.mean(f))*2.4,0.,.8);e=adsr(n,.004,.5,.9,dur,.22)
        y=st(y);return (y*e[:,None]*br*.42).astype(np.float32)
_g={}
class Dig:
    a=0;r=.1;gain=1.
    def __init__(s,k,fam=None):s.k=k;s.fam=fam or FAM[k]
    def note(s,m,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        if s.k in CORTI:dur=min(dur,.12)
        ch=(s.fam,_m[0])
        if ch not in _g:
            q=[lufs(st(voce(s.fam,x,.6,.75))) for x in((36,43) if s.fam in('bas','sub') else (55,62,69))];_g[ch]=db(-19.5-float(np.mean(q)))
        y=st(voce(s.fam,m,max(dur,.03),vel,cut,glide,det)*_g[ch])
        if a and a>.02:y=y*env(len(y),[(0,0),(a,1),(len(y)/SR+1,1)])[:,None]
        return fade(y,.0008,.004)
class Pow:
    """il vecchio posto delle chitarre: ora impulsi di basso (brevi) o un muro morbido di seghe (lunghi). mai quinte, mai distorsione"""
    gain=1.
    def __init__(s,mute,q=None):s.m=mute;s.a=Dig('bas');s.b=Dig('ch')
    def note(s,n,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        if s.m:return s.a.note(n+12,min(dur,.12),vel,det=det)
        x=s.b.note(n+12,dur,vel,det=det);y=s.a.note(n,dur,vel*.8,det=det);k=min(len(x),len(y));return width(x[:k]+.6*y[:k],1.3)
class TimD:
    gain=1.
    def note(s,n,dur,vel=.7,a=None,r=None,det=0.,glide=None,cut=None):
        k=int(.55*SR);f=hz(n+det)*(1+1.6*np.exp(-np.arange(k)/SR/.018));x=np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*1.6)*expd(k,.5);return st((x*.6*(.3+.7*vel)).astype(np.float32))
class TimR(TimD):
    def note(s,n,dur,vel=.7,**k):
        o=np.zeros((int((dur+.4)*SR),2),np.float32);t=0
        while t<dur:o=at(o,TimD.note(s,n,.1,vel)*.5,t);t+=.0625
        return o
# ---- percussioni
def rum(n,f0,f1=None):
    """rumore digitale: a gradini nel chip, bianco filtrato altrove"""
    return noise(n)*2.6
def colpo(f0,f1,d,g=1.,cu=.3):
    n=int(d*SR);f=sweep(f0,f1,n,cu);return (np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*1.5)*expd(n,d)*g).astype(np.float32)
def som(*a):
    n=max(map(len,a));y=np.zeros(n,np.float32)
    for x in a:y[:len(x)]+=x
    return y
def nb(d,lo,hi,dec,g=1.):
    n=int(d*SR);return bp(rum(n,hi),lo,hi)*expd(n,dec)*g
def met(d,dec,g=1.,k=1.):
    """metallo elettronico: sei quadre stonate, filtrate in alto"""
    n=int(d*SR);y=sum(pulse(np.full(n,q*k),.5) for q in(2050,3040,3690,5220,5400,8000));return hp(y.astype(np.float32)*.25,6500)*expd(n,dec)*g
PD={'cassa':lambda:som(colpo(190,44,.32,1.1,.22),nb(.012,1500,8000,.01,.5)),'rull':lambda:som(colpo(290,170,.13,.55),nb(.2,900,9000,.16,.75)),'rim':lambda:som(colpo(420,260,.09,.7),nb(.16,1500,11000,.12,.8)),'side':lambda:nb(.05,1500,6000,.03,.8),'spaz':lambda:nb(.14,2500,9000,.12,.5),
'tomA':lambda:colpo(330,150,.24,.9),'tomM':lambda:colpo(250,105,.28,.95),'tomB':lambda:colpo(190,72,.34,1.),'tomBm':lambda:colpo(150,46,.5,1.1),'hc':lambda:som(met(.05,.035,.7),nb(.04,7000,15000,.03,.4)),'hh':lambda:som(met(.1,.09,.7),nb(.08,7000,15000,.07,.4)),'ho':lambda:som(met(.3,.3,.7),nb(.25,7000,15000,.25,.4)),'ride':lambda:met(.25,.22,.6,.8),'camp':lambda:met(.35,.3,.7,.6),
'crash':lambda:som(nb(1.1,3000,15000,1.,.8),met(.9,.8,.5)),'china':lambda:nb(.8,2000,12000,.6,.9),'stack':lambda:nb(.18,2500,12000,.14,.9),'crashM':lambda:nb(.9,2500,12000,.8,.7),
'gc':lambda:colpo(120,40,.55,1.1),'rulG':lambda:colpo(120,40,.55,1.),'telB':lambda:colpo(200,78,.3,1.),'telA':lambda:colpo(300,130,.2,.9),'telM':lambda:colpo(330,190,.08,.9),'dar1':lambda:colpo(260,120,.14,.9),'dar2':lambda:colpo(620,430,.06,.6),'dar3':lambda:colpo(900,640,.04,.6),'dar4':lambda:som(colpo(420,190,.12,.7),nb(.06,1500,7000,.05,.4)),'dar5':lambda:colpo(500,300,.1,.7),
'bonA':lambda:colpo(560,380,.08,.7),'bonB':lambda:colpo(400,260,.1,.8),'con':lambda:colpo(360,250,.14,.8),'conM':lambda:colpo(380,300,.05,.8),'qui':lambda:colpo(460,330,.12,.8),'tum':lambda:colpo(270,180,.18,.9),'log1':lambda:colpo(700,600,.09,.7),'log2':lambda:colpo(480,410,.11,.8),'cajB':lambda:colpo(230,95,.12,.95),'caj':lambda:som(colpo(300,190,.09,.6),nb(.08,1200,7000,.06,.5)),
'clap':lambda:nb(.16,1000,7000,.12,1.),'shD':lambda:nb(.05,6000,14000,.04,.6),'shU':lambda:nb(.035,7000,15000,.025,.5),'shL':lambda:nb(.07,5000,13000,.06,.6),'cab':lambda:nb(.06,5500,14000,.05,.6),'tamb':lambda:som(met(.12,.1,.5),nb(.08,6000,14000,.07,.4)),'legn':lambda:colpo(1300,1050,.035,.7),'clav':lambda:colpo(2100,1800,.03,.6),'guiS':lambda:nb(.06,2000,7000,.05,.6),'guiL':lambda:nb(.14,2000,7000,.12,.6),
'inc':lambda:som(met(.25,.2,.9,.45),colpo(900,500,.05,.5)),'inc2':lambda:som(met(.25,.2,.9,.38),colpo(700,350,.06,.5)),'fre':lambda:som(met(.18,.14,.9,.33),colpo(520,300,.07,.5)),'cow':lambda:met(.15,.12,.9,.28),'ago1':lambda:met(.15,.12,.8,.36),'ago2':lambda:met(.15,.12,.8,.27),'tri':lambda:met(.2,.18,.5,1.1),'triA':lambda:met(.3,.28,.5,1.1),'sona':lambda:met(.12,.1,.5),'cim':lambda:met(.2,.18,.5),'vsl':lambda:nb(.3,1500,6000,.25,.6),'fru':lambda:nb(.07,1500,10000,.045,1.),'rat':lambda:som(*[np.concatenate([np.zeros(int(j*.022*SR),np.float32),nb(.012,2000,8000,.01,.8)]) for j in range(5)]),
'gong':lambda:colpo(90,55,1.2,.9),'gongF':lambda:som(colpo(90,45,1.3,1.),nb(.9,300,3000,.7,.4)),'gongP':lambda:colpo(80,55,1.2,.8),'piaS':lambda:sale(1.5),'piaL':lambda:sale(3.6),'piaB':lambda:sale(1.2),'pia':lambda:nb(1.,2500,13000,.9,.9),'mare':lambda:sale(3.,.4),'albe':lambda:scala(12),'alA':lambda:scala(9),'marc':lambda:nb(.15,900,8000,.12,.8)}
def sale(d,g=.8):
    n=int(d*SR);x=svf(rum(n,3000,12000),np.geomspace(300,9000,n),2.,'bp');return (x*np.linspace(0,1,n)**2*g*1.6).astype(np.float32)
def scala(k):
    y=np.zeros(int((k*.045+.2)*SR),np.float32)
    for j in range(k):x=mono(voce('blp',86+[0,2,4,7,9][j%5]+12*(j//5),.05,.6));i=int(j*.045*SR);y[i:i+len(x)]+=x[:len(y)-i]
    return y
_p={}
def perc(name,vel):
    q=(name,int(rng.integers(3)),_m[0])
    if q not in _p:
        x=PD[name]();k=MONDI[_m[0]][5];x=pitch(x,k) if k else x;_p[q]=st(x*(.62/max(.01,np.abs(x).max()))*(.9+.1*min(1,np.abs(x).max())))
    return _p[q]*(.35+.65*vel)
_I={}
def I(k):
    if k not in _I:_I[k]=Dig(k)
    return _I[k]
SYN={'coroA':Dig('coroA','cor'),'coroO':Dig('coroO','cor'),'coroU':Dig('coroU','cor'),'coroM':Dig('coroM','cor'),'voce':Dig('voce','ld'),'car':Dig('car','png'),'vetro':Dig('vetro','png'),'pad':Dig('pad','pad'),'sub':Dig('sub','sub'),
'pwr':Pow(False,(0,7,12)),'pwrM':Pow(True,(0,7)),'pwr5':Pow(False,(0,7)),'lead':Dig('lead','ld'),'timp':TimD(),'timpR':TimR()}
def ins(k):return SYN[k] if k in SYN else I(k)

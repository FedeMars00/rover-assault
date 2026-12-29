"""tre evoluzioni da ascoltare. ogni versione: s inizio (0-1,36), a apertura e carica (1,37-2,45), b scoppio e ricomposizione (2,45...), f fine (3,75)"""
from sfx_s import *
def onde(f,g=1.,det=.006):return ((saw(f)+saw(f*(1+det))+saw(f*(1-det*.8)))*.33*g).astype(np.float32)
def fl(x,a,b,q=1.,cu=1.):n=len(x);return svf(x.astype(np.float32),a*(b/a)**(np.linspace(0,1,n)**cu),q)
def largo(x,ms=9):x=mono(x);k=L(ms/1000);return np.stack([x,np.concatenate([np.zeros(k,np.float32),x])[:len(x)]*.9],1)
# ---- 1 ENERGIA: una sola onda che si gonfia, un attimo di vuoto, un'onda d'urto profonda
def e1s():
    d=1.5;n=L(d);x=fl(onde(np.full(n,hz(38.))),160,900,1.,1.4)*env(n,[(0,0),(.25,.5),(1.2,.8),(d,0)]);r=svf(noise(n)*1.6,np.interp(T(n),[0,.32,1.1,d],[4200,4200,500,400]),2.2,'bp')*env(n,[(0,0),(.32,.05),(.5,.5),(1.1,.4),(1.2,0),(d,0)]);return ecoS(largo(x+r),'sala',.2,2.)
def e1a():
    d=1.05;n=L(d);u=np.linspace(0,1,n);f=hz(38+24*u**2.2);x=fl(onde(f)+np.sin(2*np.pi*np.cumsum(f*.5)/SR)*.5,220,6500,1.3,1.5)*(.12+.88*u**1.6)
    r=svf(noise(n)*2,500*(12**(u**1.3)),1.4,'bp')*u**2*.7;return largo((x+r)*env(n,[(0,0),(.05,1),(d-.012,1),(d,0)]),6)
def e1b():
    d=2.6;n=L(d);sub=sw(190,33,d,.28)*expd(n,2.8);r=svf(noise(n)*2.2,9000*(200/9000)**(np.linspace(0,1,n)**.45),.8)*expd(n,2.2);p=fl(onde(np.full(n,hz(38.)))+onde(np.full(n,hz(50.)))*.7,3800,260,1.,.5)*expd(n,3.6)
    y=np.tanh(sub*1.5)*.95+r*.42+p*.8;return ecoS(largo(fade(y.astype(np.float32),.0005,.3)),'sala',.3,3.)
def e1f():
    d=1.1;n=L(d);x=fl(onde(np.full(n,hz(50.)))+onde(np.full(n,hz(62.)))*.5,300,1500,.9)*env(n,[(0,0),(.22,1),(.5,.7),(d,0)]);return ecoS(largo(x),'sala',.3,1.8)
# ---- 2 MECCANICA: servomotori, sblocco, bobina che carica, colpo d'acciaio, pezzi che si incastrano, blocco finale
def morsa(g=1.,k=1.):return tut((colpo(240*k,62*k,.12,1.*g),0,1),(nb(.03,900,7000,.02,.7*g),0,1),(met(.09,.06,.35*g,.42*k),0,1))
def servo_(a,b,d,g=1.):n=L(d);f=a*(b/a)**np.linspace(0,1,n);return (lp((pulse(f,.5)*.35+saw(f*2.01)*.2).astype(np.float32),1500)*env(n,[(0,0),(.05,1),(d-.06,1),(d,0)])*g).astype(np.float32)
def e2s():
    return ecoS(tut((servo_(120,210,.32,.5),0,1),(servo_(230,95,.76,.9),.33,1),(aria_(.76,2600,700,1.8,[(0,0),(.1,1),(.7,.8),(.76,0)]),.33,.3),(morsa(.9,1.),1.12,1)),'stanza',.2,1.6)
def e2a():
    d=.58;n=L(d);u=np.linspace(0,1,n);f=70*(5.5**(u**1.4));tr=.55+.45*np.sin(2*np.pi*np.cumsum(10+34*u)/SR);b=fl(onde(f),300,4200,1.5)*tr*(.25+.75*u);b=b*env(n,[(0,0),(.03,1),(d-.02,1),(d,0)])
    return ecoS(tut((aria_(.3,3600,800,1.1,[(0,0),(.008,1),(.3,0)]),0,.9),*[(morsa(.55,1.5-.18*j),t,.8) for j,t in enumerate((0,.1,.19,.27))],(b.astype(np.float32),.46,1.)),'stanza',.15,1.15)[:L(1.05)]
def e2b():
    return ecoS(tut((botto(.8,150,38,1.8,1.,.7),0,1),(met(.35,.28,.5,.36),0,1),(aria_(.7,3000,500,1.,[(0,0),(.01,1),(.7,0)]),0,.6),(servo_(100,260,.42,.5),.36,1),*[(morsa(g,k),t,.9) for t,g,k in((.40,.45,1.7),(.50,.5,1.5),(.58,.55,1.35),(.65,.6,1.25))],(morsa(1.2,.78),.86,1.1),(colpo(120,40,.35,.9),.86,1)),'stanza',.25,2.2)
def e2f():
    return ecoS(tut((morsa(.6,1.25),0,1),(morsa(1.,.9),.09,1),(aria_(.35,2600,700,1.2,[(0,0),(.01,1),(.35,0)]),.1,.5)),'stanza',.2,1.2)
# ---- 3 POTENZIAMENTO: gradini che salgono sempre piu' fitti, scatto, accordo tagliato a impulsi
def grad(ms,ds,g=1.,w=.5,cut=3.2):
    o=[];t=0
    for m,d in zip(ms,ds):n=L(d);f=np.full(n,float(hz(m)));o.append((svf((pulse(f,w)*.55+np.sin(2*np.pi*f*T(n))*.4).astype(np.float32),np.full(n,min(9000,f[0]*cut)),.9)*env(n,[(0,0),(.003,1),(d*.8,.95),(d,0)])*g).astype(np.float32));t+=d
    return np.concatenate(o)
def e3s():
    k=[74,71,69,66,62,59,57,54,50,47];return ecoS(tut((grad(k,[.078]*10,.6),.32,1),(grad([50,62],[.05,.11],.9),1.13,1),(las(200,620,.3,.4,1.2,dec=2.),0,.7)),'stanza',.18,1.6)
def e3a():
    ms=[];ds=[];t=0;i=0
    while t<1.03:
        d=max(.026,.105*(1-t/1.03)**.8+.022);ms.append(45+30*(t/1.03)**1.1+(12 if i%2 else 0));ds.append(d);t+=d;i+=1
    x=grad(ms,ds,.8,.35)[:L(1.05)];n=len(x);return ecoS(largo(x*np.linspace(.35,1,n).astype(np.float32)+fade(aria_(n/SR+.01,400,5000,1.4,[(0,0),(n/SR*.97,1),(n/SR,0)])[:n],0,.005)*.3,7),'stanza',.12,1.06)
def e3b():
    d=1.5;n=L(d);f0=0
    for m,g in((50,1.),(57,.8),(62,.8),(66,.6)):f0=f0+onde(np.full(n,hz(m)))*g
    ta=np.where((T(n)%.13)<.085,1.,0.);ta=lp(np.maximum(ta,(T(n)<.2)*1.).astype(np.float32),60);c=fl(f0*.6,4200,700,1.,.6)*ta*expd(n,2.8)
    return ecoS(tut((botto(.5,170,45,1.6,.95,.6),0,1),(las(260,2600,.24,.5,.8,dec=.5),0,.8),(c.astype(np.float32),.0,.9)),'sala',.25,2.4)
def e3f():return ecoS(tut((grad([69,74],[.07,.16],.9),0,1)),'stanza',.25,1.)
V={1:(e1s,e1a,e1b,e1f),2:(e2s,e2a,e2b,e2f),3:(e3s,e3a,e3b,e3f)};LV={1:(-31,-19,-13,-25),2:(-24,-14,-13,-19),3:(-21,-17,-13,-19)};TT=(0,1.37,2.45,3.76)
if __name__=='__main__':
    import json
    for k,v in V.items():
        o=np.zeros((L(6.5),2),np.float32)
        for f,lv,t in zip(v,LV[k],TT):
            x=cura(f(),lv,True);sf.write(f'fxout/evo{k}_{f.__name__[-1]}.wav',x,SR,subtype='FLOAT');i=L(t);x=x[:len(o)-i];o[i:i+len(x)]+=x;print(k,f.__name__,round(len(x)/SR,2),'picco',round(float(np.abs(x).max()),2),bands(x))
        sf.write(f'/home/claude/digi/clip/evo{k}.wav',o,SR,subtype='FLOAT');print('  ogni 0,25 s',[round(20*np.log10(np.sqrt((o[int(a*SR):int((a+.25)*SR)]**2).mean())+1e-6)) for a in np.arange(0,5.5,.25)]);print('  totale LUFS',round(lufs(o),1),'picco',round(float(np.abs(o).max()),2))

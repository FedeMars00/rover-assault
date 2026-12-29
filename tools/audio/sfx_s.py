"""Armi, colpi, rover, corsa e menu disegnati per i sintetizzatori: vengono dopo le ricette comuni e le sostituiscono."""
from sfx_d import *
from sfx_a import cicla
def d(name,n=None,lv=None,st_=None):
    def w(f):
        G[name]['fn']=f
        if n:G[name]['n']=n
        if lv is not None:G[name]['lv']=lv
        if st_ is not None:G[name]['st']=st_
        return f
    return w
def las(a,b,du,g=1.,cu=.45,dec=None,w=.25):
    """laser: onda che scivola, il cuore di quasi tutti i colpi"""
    n=L(du);f=sweep(a,b,n,cu);e=expd(n,dec or du)
    x=.6*svf(saw(f).astype(np.float32),np.clip(f*3.2,300,14000),2.6)+.5*np.sin(2*np.pi*np.cumsum(f)/SR)
    return fade((x*e*g*.8).astype(np.float32),.0006,.008)
def tono(m,du,g=1.,w=.25,dec=None):
    """impulso a filtro fermo, tetto piatto: niente corda pizzicata"""
    n=L(du);f=np.full(n,float(hz(m)));p=min(dec or du,du);e=env(n,[(0,0),(.003,1),(p*.55,.9),(p,0)])
    x=svf((pulse(f,.5)+.5*saw(f*1.004)).astype(np.float32)*.6,np.clip(hz(m)*2.6,200,9000)*np.ones(n),.8)
    return fade((x*e*g*.7).astype(np.float32),.001,.008)
def arpe(ms,st_,du,g=1.,dec=.12):return tut(*[(tono(m,du,g,dec=dec),j*st_,1) for j,m in enumerate(ms)])
V8=[1,1.04,.97,1.07,.94,1.02,1.1,.98]
@d('blaster')
def _(i):k=V8[i];return tut((las(2300*k,420*k,.085,.9),0,1),(las(1150*k,240*k,.07,.5,w=.5),0,.7),(nb(.012,3000,12000,.01,.5),0,1))
@d('blasterK')
def _(i):return tut((las(3100+200*i,700,.1,.9),0,1),(tono(86+[0,2,5][i],.09,.5,dec=.09),.012,1))
@d('blasterC')
def _(i):return tut((las(2600,110,.32,1.,.35),0,1),(botto(.35,170,55,2.,.8,.5),0,.7),(las(900,60,.3,.6,.3,w=.5),.01,.8))
@d('blasterH')
def _(i):return tut((las(900,90,.2,1.,.35,w=.5),0,1),(botto(.22,190,60,2.,.8,.5),0,.7))
@d('blasterR')
def _(i):return tut((las(500,1500,.09,.7,1.),0,1),(tono(81,.1,.6,dec=.1),.08,1))
def zap(du,k,n):
    """scarica digitale: tono impazzito a scatti piu' rumore"""
    m=L(du);f=np.repeat(rng.uniform(300,3400,int(du*150)+2)*k,L(1/150)+1)[:m];x=saw(f)
    g=np.repeat(rng.choice([0,1,1],int(du*90)+2),L(1/90)+1)[:m];y=x*.55*g+noise(m)*2.2*.6*g;return fade((bp(y.astype(np.float32),350,11000)*expd(m,du*.9)).astype(np.float32),.0004,du*.25)
@d('fulmine')
def _(i):return tut((zap(.26,1+.07*i,6),0,1.),(las(3600,160,.12,.8,.3),0,.8),(botto(.2,180,60,1.6,.8,.3),0,.55))
@d('fulmineS')
def _(i):return zap(.09,1.3+.1*i,3)
@d('gatling')
def _(i):# raffica: colpetti tondi e asciutti, si sentono sedici volte al secondo
    k=V8[i];return tut((las(980*k,260*k,.04,.85,.5),0,1),(colpo(190*k,80,.035,.6),0,1),(nb(.012,2200,8000,.009,.4),0,1))
@d('gatlingH')
def _(i):k=V8[i];return tut((las(1250*k,240*k,.05,.9,.45),0,1),(colpo(230*k,75,.045,.8),0,1),(nb(.03,900,6000,.022,.6),0,1))
@d('perforante')
def _(i):# scarica di rotaia: schiocco e coda che scappa via
    return tut((nb(.02,3000,13000,.014,.8),0,1),(las(4600+150*i,1500,.09,.9,.3),0,1),(las(1500,260,.2,.6,.3),0,.8),(aria_(.24,5200,1300,1.6,[(0,0),(.01,1),(.24,0)]),.01,.6))
@d('ventaglio')
def _(i):# colpo d'aria pieno, una sola botta larga: niente raffica di laser
    k=V8[i];return tut((colpo(230*k,52,.2,1.1),0,1),(botto(.24,190*k,60,1.5,.8,.6),0,.8),(aria_(.26,3200,500,.9,[(0,0),(.004,1),(.26,0)]),0,1.1),(las(900*k,140,.12,.45,.35),0,1))
@d('aculei')
def _(i):# spina che parte: sottile e asciutta, senza coda
    return tut((las(2300*V8[i],1150,.03,.7,.7),0,1),(nb(.016,2200,8000,.01,.35),0,1))
@d('ricerca')
def _(i):return tut((las(380,1700,.13,.7,1.3),0,1),(nb(.2,900,6000,.12,.5),.02,1))
@d('sonico')
def _(i):return tut((las(700-30*i,90,.34,1.,.4,w=.5),0,1),(las(1400,180,.3,.45,.4),.03,1))
@d('fiaC')
def _(i):return nb(.2,500+60*i,5000,.16,1.)
@d('fiaX')
def _(i):return tut((botto(.4,170,55,1.8,.8,1.),0,1),(las(1200,120,.25,.4,.4),0,1))
@d('fiaB')
def _(i):return tut((las(220,1500,.5,.5,1.2,dec=3.),0,1),(nb(.5,700,7000,.45,.8),0,1))
@d('L_fiamma')
def _(i):
    n=L(2.3);b=noise(n,.6)*2.4+.25*saw(np.full(n,55.))
    x=bp(b.astype(np.float32),160,4200)*1.*(1+.3*lp(noise(n)*4,8));return cicla(x,.3)
@d('gelS')
def _(i):return tut(*[(tono(96-[0,3,7,12][j]+i,.06,.5,dec=.06),j*.022,1) for j in range(4)],(nb(.1,4000,14000,.07,.7),0,1))
@d('gelC')
def _(i):return tut((tono(91+3*i,.05,.6,dec=.05),0,1),(tono(98+3*i,.05,.5,dec=.05),.03,1))
@d('gelF')
def _(i):return tut((las(3200,1100,.25,.5,.6),0,1),(nb(.25,4000,14000,.2,.6),0,1))
@d('rugF')
def _(i):return tut((las(420,130,.16,.8,w=.12),0,1),(met(.2,.16,.7,.35),0,1),(nb(.14,700,5000,.1,.6),0,1))
@d('rugP')
def _(i):return tut((las(520,240,.08,.8,w=.12),0,1),(met(.1,.08,.5,.4),0,1))
@d('allarme')
def _(i):return tut((tono(74,.09,.9),0,1),(tono(68,.12,.9),.12,1))
@d('male')
def _(i):return tut((las(900,70,.2,1.,.4,w=.5),0,1),(nb(.13,500,8000,.1,1.),0,1),(colpo(180,50,.22,.9),0,1))
@d('maleF')
def _(i):return tut((las(1300,45,.42,1.,.4,w=.5),0,1),(nb(.34,300,7000,.28,1.1),0,1),(colpo(170,38,.45,1.1),0,1),(tono(39,.3,.5,.12),.03,1))
@d('cuore')
def _(i):return tut((colpo(150,60,.13,1.),0,1),(tono(50,.06,.5,.5,dec=.06),0,1),(colpo(170,70,.11,.8),.2,1),(tono(50,.05,.4,.5,dec=.05),.2,1))
@d('para')
def _(i):return tut((las(700,2400,.07,.7,.7),0,1),(tono(81+[0,3,-2][i],.22,.8,.5,dec=.2),.03,1),(nb(.05,2000,10000,.03,.6),0,1))
@d('vita')
def _(i):return arpe((74,78,81,86),.05,.11,.8,.13)
@d('scudoSu')
def _(i):return tut((las(260,1500,.3,.5,1.1,dec=2.),0,1),(arpe((69,74,81),.06,.12,.7,.15),.04,1))
@d('veloSu')
def _(i):return arpe((81,86,93),.04,.09,.7,.1)
# ---- colpi a segno: tic digitali diversi per materia
def tac(a,b,du,lo,hi,w=.25):return tut((las(a,b,du,.8,w=w),0,1),(nb(du*.7,lo,hi,du*.4,.7),0,1))
@d('hit_pietra')
def _(i):return tac(620*V8[i],260,.045,900,6000,.5)
@d('hit_ghiaccio')
def _(i):return tac(2700*V8[i],1900,.035,4000,13000)
@d('hit_legno')
def _(i):return tac(900*V8[i],560,.04,800,4000,.5)
@d('hit_basalto')
def _(i):return tac(430*V8[i],150,.05,600,5000,.12)
@d('hit_molle')
def _(i):return tac(480*V8[i],820,.05,700,3000,.5)
@d('hit_grosso')
def _(i):return tut((las(420*V8[i],90,.1,.9,w=.5),0,1),(nb(.07,500,5000,.05,.8),0,1))
@d('hit_gelo')
def _(i):return tono(98+i,.04,.6,dec=.04)
@d('piastra')
def _(i):return tut((met(.3,.24,1.,.3),0,1),(las(1200,120,.25,.9,.35),0,1),(nb(.2,800,9000,.15,.8),0,1))
# ---- morti: la nota la intona il motore (kal 74, mar 62, glk 86)
@d('pop')
def _(i):return tut((tono(74,.05,.8,.5,dec=.06),0,1),(tono(86,.07,.5,.25,dec=.07),.03,1))
@d('popM')
def _(i):return tut((tono(62,.07,.9,.5,dec=.08),0,1),(tono(74,.09,.5,.25,dec=.09),.04,1))
@d('popG')
def _(i):return tut((tono(86,.04,.7,.25,dec=.05),0,1),(tono(98,.08,.45,.12,dec=.08),.03,1))
@d('cassa')
def _(i):return tut((las(700,180,.1,.8,w=.5),0,1),(nb(.14,900,8000,.1,.9),0,1))
@d('cassaR')
def _(i):return tut((G['cassa']['fn'](i),0,1),(arpe((86,90,93,98),.045,.08,.6,.09),.04,1))
@d('boom')
def _(i):return tut((botto(.5+.05*i,[165,185,150,175,160][i],45,2.2,.9,1.),0,1),(las(900*V8[i],70,.22,.45,.35,w=.5),0,1))
@d('boomG')
def _(i):return tut((botto(1.2,[145,130,155,138][i],34,2.8,1.1,1.1),0,1),(las(1500,45,.5,.5,.35,w=.5),0,1),(nb(.9,200,3500,.8,.6),.05,1))
@d('comparsa')
def _(i):return las(180+30*i,1300,.24,.6,1.2,dec=3.)
@d('cade')
def _(i):return tut((las(2200-200*i,420,.72,.5,1.1,dec=6.),0,1))
@d('sibilo')
def _(i):return las(1900+250*i,700,.13,.6,.8,dec=.4)
@d('passaggio')
def _(i):return las(900+120*i,300,.24,.6,1.,dec=.6)
@d('sparoN')
def _(i):return tut((las(760+50*i,220,.1,.9,w=.12),0,1),(nb(.03,1500,6000,.02,.5),0,1))
@d('mortaio')
def _(i):return tut((colpo(300,70,.28,1.),0,1),(las(300,900,.25,.5,1.),.02,1))
@d('conta')
def _(i):return tono(74,.1,.9,.5,dec=.14)
@d('via')
def _(i):return tut((tono(86,.32,.9,.5,dec=.4),0,1),(las(400,2400,.3,.4,1.),0,1),(nb(.25,2000,12000,.2,.5),0,1))
@d('ondata')
def _(i):return tut((tono(50,.16,1.,.12),0,1),(tono(57,.16,.8,.12),0,1),(tono(51,.26,1.,.12),.2,1),(tono(58,.26,.8,.12),.2,1))
@d('livello')
def _(i):return tut((arpe((69,74,78,81,86,90),.055,.12,.8,.16),0,1),(las(300,2600,.35,.3,1.2,dec=2.),0,1))
@d('ui')
def _(i):return tono(81+2*i,.03,.8,.5,dec=.035)
@d('tab')
def _(i):return tut((tono(74+2*i,.03,.8,.5,dec=.04),0,1),(tono(81+2*i,.03,.6,.5,dec=.04),.028,1))
@d('no')
def _(i):return tut((tono(50,.08,.9,.12),0,1),(tono(44,.13,.9,.12),.09,1))
@d('blip')
def _(i):return tono(62+[0,2,3,5,-2][i],.03,.8,.5)
@d('avv_buono')
def _(i):return arpe((81,86),.07,.1,.8,.12)
@d('avv_male')
def _(i):return tut((tono(50,.1,.9,.12),0,1),(tono(49,.16,.9,.12),.11,1))
@d('pausaOn')
def _(i):return arpe((86,81,74),.06,.09,.8,.11)
@d('pausaOff')
def _(i):return arpe((74,81,86),.05,.09,.8,.11)
@d('arma')
def _(i):return tut((las(300,900,.06,.8,1.),0,1),(tono(81,.07,.7,.5,dec=.08),.06,1))
@d('drone')
def _(i):# piccolo, tondo, a due voci
    k=V8[i];return tut((las(1500*k,820*k,.06,.8,.6),0,1),(las(2250*k,1230*k,.05,.4,.6),.012,1))
# ================= EVOLUZIONE DELL'ARMA (8.6.0, scelta utente fra tre: "potenziamento"). Quattro gesti legati alla scena, niente rumorini
def onde(f,g=1.,det=.006):return ((saw(f)+saw(f*(1+det))+saw(f*(1-det*.8)))*.33*g).astype(np.float32)
def fl(x,a,b,q=1.,cu=1.):n=len(x);return svf(x.astype(np.float32),a*(b/a)**(np.linspace(0,1,n)**cu),q)
def largo(x,ms=9):x=mono(x);k=L(ms/1000);return np.stack([x,np.concatenate([np.zeros(k,np.float32),x])[:len(x)]*.9],1)
def grad(ms,ds,g=1.,w=.5,cut=3.2):
    """gradini: una nota dietro l'altra, a filtro fermo"""
    o=[]
    for m,d_ in zip(ms,ds):n=L(d_);f=np.full(n,float(hz(m)));o.append((svf((pulse(f,w)*.55+np.sin(2*np.pi*f*T(n))*.4).astype(np.float32),np.full(n,min(9000,f[0]*cut)),.9)*env(n,[(0,0),(.003,1),(d_*.8,.95),(d_,0)])*g).astype(np.float32))
    return np.concatenate(o)
def cancello(ms,du,dec,g=1.):
    """accordo tagliato a impulsi"""
    n=L(du);f0=0
    for m,a in ms:f0=f0+onde(np.full(n,hz(m)))*a
    ta=lp(np.maximum(np.where((T(n)%.13)<.085,1.,0.),(T(n)<.2)*1.).astype(np.float32),60);return (fl(f0*.6*g,4200,700,1.,.6)*ta*expd(n,dec)).astype(np.float32)
@d('ev_start',1,-21,True)
def _(i):# la lama scende: gradini verso il basso, poi l'aggancio (1,13 s)
    return ecoS(tut((grad([74,71,69,66,62,59,57,54,50,47],[.078]*10,.6),.32,1),(grad([50,62],[.05,.11],.9),1.13,1),(las(200,620,.3,.4,1.2,dec=2.),0,.7)),'stanza',.18,1.6)
@d('ev_charge',1,-17,True)
def _(i):# da 1,37 s allo scoppio (2,45): gradini che salgono sempre piu' fitti
    ms=[];ds=[];t=0;k=0
    while t<1.03:
        q=max(.026,.105*(1-t/1.03)**.8+.022);ms.append(45+30*(t/1.03)**1.1+(12 if k%2 else 0));ds.append(q);t+=q;k+=1
    x=grad(ms,ds,.8,.35)[:L(1.05)];n=len(x);a=fade(aria_(n/SR+.01,400,5000,1.4,[(0,0),(n/SR*.97,1),(n/SR,0)])[:n],0,.005);return ecoS(largo(x*np.linspace(.35,1,n).astype(np.float32)+a*.3,7),'stanza',.12,1.06)
@d('ev_boom',1,-13,True)
def _(i):return ecoS(tut((botto(.5,170,45,1.6,.95,.6),0,1),(las(260,2600,.24,.5,.8,dec=.5),0,.8),(cancello(((50,1.),(57,.8),(62,.8),(66,.6)),1.5,2.8),0,.9)),'sala',.25,2.4)
@d('ev_mile',1,-17,True)
def _(i):# livelli 5 e 10: sopra lo scoppio sale una seconda scala, con l'accordo un'ottava piu' in alto
    return ecoS(tut((grad([62,66,69,74,78,81,86,90],[.055]*8,.8),.13,1),(cancello(((74,.9),(78,.7),(81,.8)),1.1,1.6),.57,.8),(las(500,3200,.3,.3,1.1,dec=2.),.13,.5)),'sala',.3,2.4)
@d('ev_done',1,-19,True)
def _(i):return ecoS(tut((grad([69,74],[.07,.16],.9),0,1)),'stanza',.25,1.)
# ---- bivi di Gatling e Aculei (8.7.0)
@d('gatV')
def _(i):return tut((botto(.5,150,42,1.7,.9,.8),0,1),(aria_(.75,3600,300,.9,[(0,0),(.015,1),(.75,0)]),0,1.1),(las(700,90,.4,.4,.5),0,1))
@d('acuB')
def _(i):return tut((nb(.09,1800,11000,.06,.8),0,1),*[(las(R(1700,3200),R(700,1200),.05,.4,.6),j*.018,1) for j in range(6)],(colpo(210,80,.1,.7),0,1))
@d('acuR')
def _(i):return tut((rov(aria_(.28,500,3400,1.6)),0,.8),*[(las(900+260*j,1500+300*j,.045,.4,1.),.035*j,1) for j in range(6)],(colpo(260,90,.09,.7),.25,1))
# ---- Ricerca e Onda sonica (8.8.0)
def vum(du,a,b,hz_=17,g=1.,q=1.8,fm=(1900,170),dep=.55):
    """colpo d'onda: seghe gravi con il filtro che si chiude e il volume che increspa"""
    n=L(du);t=T(n);f=sweep(a,b,n,.5);x=(saw(f)+saw(f*1.008))*.35+np.sin(2*np.pi*np.cumsum(f)/SR)*.6;cu=fm[1]+(fm[0]-fm[1])*np.exp(-t/du*3.4);w=1-dep*(.5+.5*np.cos(2*np.pi*hz_*t+np.pi));return fade((svf(x.astype(np.float32),cu*(.7+.3*w),q)*w*expd(n,du*.85)*g).astype(np.float32),.002,.02)
def razzo(du,a,b,g=1.):return aria_(du,a,b,1.3,[(0,0),(.012,1),(du*.4,.6),(du,0)])*g
@d('ricerca')
def _(i):# parte il missile: spinta tonda e scia d'aria che sale
    k=V8[i];return tut((colpo(170*k,62,.09,.8),0,1),(razzo(.3,700*k,3600*k),0,1.),(las(260*k,760*k,.2,.45,1.4,w=.5),.012,1))
@d('ricB')
def _(i):return tut((botto(.45,150,42,1.8,.95,.6),0,1),(razzo(.55,400,3000),0,1.1),(las(130,520,.42,.6,1.5,w=.5),.02,1))
@d('ricL')
def _(i):return tut((las(1500,2100,.028,.6,1.),0,1),(las(2100,2100,.03,.45,1.),.036,1))
@d('ricF')
def _(i):return grad([74,81,86],[.045,.045,.1],.75)
@d('ricH')
def _(i):k=V8[i];return tut((botto(.26,210*k,58,1.9,.8,.6),0,1),(las(1100*k,140,.13,.5,.35,w=.5),0,1),(nb(.05,1500,8000,.03,.5),0,1))
@d('ricX')
def _(i):return tut((botto(.8,165,36,2.4,1,.7),0,1),(las(1600,60,.42,.6,.3,w=.5),0,1),(aria_(.7,3800,260,.9,[(0,0),(.01,1),(.7,0)]),0,.9))
@d('sonico')
def _(i):k=V8[i];return tut((vum(.4,150*k,58*k,16+1.5*i),0,1.2),(colpo(150*k,50,.12,.7),0,1),(aria_(.3,500,2400,1.2,[(0,0),(.05,1),(.3,0)]),0,.35))
@d('sonB')
def _(i):return tut((vum(.95,110,36,12,1.2,2.,(2600,120)),0,1.2),(botto(.8,150,36,2.2,1,.5),0,.9),(aria_(.8,400,3000,1.1,[(0,0),(.12,1),(.8,0)]),0,.5))
@d('sonC')
def _(i):# colpo nemico inghiottito: scivola in su e si chiude
    return las(420,1250,.055,.7,1.6,w=.5)
@d('sonR')
def _(i):return tut((vum(.42,300+30*i,120,26,.9,2.2,(3600,400),.75),0,1),(colpo(200,60,.12,.8),0,1))
# ---- Gelo e Ruggine (8.9.0)
def grana(du,a,b,passo,g=1.):
    """scricchiolio: scatti di rumore a filtro mobile, sempre piu' radi"""
    n=L(du);x=np.zeros(n,np.float32);t=0.;p=passo
    while t<du-.02:
        q=t/du;m=nb(.018,a*(1-q)+b*q,min(15000,(a*(1-q)+b*q)*3.2),.012,g*(1-.6*q)*R(.6,1));i=L(t);k=min(len(m),n-i);x[i:i+k]+=mono(m)[:k];t+=p*R(.7,1.3);p*=1.13
    return x
@d('gelF')
def _(i):# si congela: il suono sale e si blocca di colpo, sopra lo scricchiolio
    return tut((las(700,3400+200*i,.16,.6,1.7),0,1),(grana(.3,5200,2600,.012,.9),.1,1),(colpo(320,150,.07,.6),.16,1),(aria_(.3,2600,7000,1.2,[(0,0),(.16,1),(.17,.25),(.3,0)]),0,.5))
@d('gelS')
def _(i):# in frantumi: colpo secco e pioggia di schegge digitali
    k=V8[i];return tut((colpo(260*k,70,.1,.9),0,1),(nb(.05,2200,12000,.03,.9),0,1),(grana(.34,6500,3000,.009,1.),.015,1.1),*[(las(R(3600,5200),R(1500,2400),.045,.3,.5),.03+j*.035,1) for j in range(5)])
@d('gelC')
def _(i):return tut((grana(.16,4200,2400,.016,.8),0,1),(las(2600+300*i,1500,.05,.35,.6),.02,1))
@d('rugF')
def _(i):# la corazza cade: strappo ruvido e tonfo
    k=V8[i];return tut((las(330*k,70,.24,.8,.5,w=.12),0,1),(colpo(170*k,55,.16,1.),.03,1),(grana(.3,1500,700,.014,1.),.02,1.2),(nb(.12,500,4200,.08,.6),0,1))
@d('rugP')
def _(i):# piastra: si aggancia al rover
    k=V8[i];return tut((las(300*k,560*k,.05,.7,1.2,w=.14),0,1),(colpo(240*k,120,.05,.7),.045,1),(nb(.03,1200,6000,.02,.4),.045,1))

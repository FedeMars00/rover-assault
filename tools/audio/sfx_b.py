"""Nemici, colpi nemici, ambienti dei cinque pianeti."""
from sfx_a import *
from fx import _sos_lp
WT=K+'war-tuba/Samples/';DG=V+'Aerophones/Lip Aerophones/Didgeridoo/Didgeridoo1_';SIR=V+'Aerophones/Free Aerophones/Siren/Main_SirenWhistle-';FX_=V+'Chordophones/Zithers/Dan Tranh/FX/';SU=SI+'Suspended Cymbal 1/susCymb1_'
def tuba(n='a0',semi=0,d=1.,k='sus'):
    f=glob.glob(WT+f'{n}_{k}_dyn.wav')or sorted(glob.glob(WT+f'{n}_{k}_*dyn.wav'));return camp(f[0],0,d*2**(max(0,semi)/12)+.05,semi)[:L(d)]
def didge(k='Bark1_Main_rr3',semi=0,d=1.):return camp(DG+k+'.wav',0,None,semi)[:L(d)]
# ---- ROBIGO: insetti e pietra. secchi, ticchettanti
@s('v0_p',4,'p0',-25)
def _(i):return tut(*[(pc('guiS',.5,4+i*2+R(-1,1),.03),j*.045,.5) for j in range(3+i%2)],(gola(900+80*i,600,.16,'e',1.5,.9,sub=0),0,.12))
@s('v0_g',3,'p0',-20)
def _(i):return tut((gola([95,140,80],[0,0,0],.5,'o',.8,.9) if 0 else gola([95+10*i,130,70],0,.5,'o',.8,.9),0,.8),(schegge(pietra,6,.4,.4,.8,.5,1),0,.5),(pc('guiL',.5,-7+i,.4),0,.25))
@s('e0_p',5,'p0',-19)
def _(i):return tut((schegge(pietra,5,.12,.9,1.7),0,.7),(pc('cajB',.8,2+i,.06),0,.6),(gola(1100,380,.1,'e',1.5,.7,sub=0),0,.25),(granelli(.15,100,700,4500),.02,.4))
@s('e0_g',3,'p0',-15)
def _(i):return tut((botto(.35,150,55,1.7,.8,.6),0,.8),(schegge(pietra,12,.45,.45,1.1),.0,.8),(gola([170,120,55],0,.45,'o',.8,.9),0,.5),(granelli(.5,110,400,3000,.006),.05,.6))
# ---- MANES: vetro e gelo, campanelle storte
@s('v1_p',4,'p1',-26)
def _(i):return tut((nota('glk',[84,87,90,85][i],.12,.4)[:L(.2)],0,.4),(nota('glk',[85,88,91,86][i],.12,.4)[:L(.2)],.05,.35),(granelli(.15,90,3500,11000,.002),0,.3))
@s('v1_g',3,'p1',-21)
def _(i):return tut((camp(SU+'bow_%d.wav'%[13,17,7][i],0,.7,-7+3*i),0,.35),(granelli(.5,60,1800,8000,.004),0,.5),(gola([120,150,100],0,.5,'u',.8,.5),0,.3))
@s('e1_p',5,'p1',-19)
def _(i):return tut((schegge(vetro,7,.18,.6,1.5),0,.8),(pietra(1.6,.08),0,.6),(nota('glk',[86,90,93,88,91][i],.1,.5)[:L(.2)],0,.12))
@s('e1_g',3,'p1',-15)
def _(i):return tut((botto(.3,170,65,1.5,.6,.4),0,.7),(schegge(vetro,18,.5,.35,1.2),0,.9),(schegge(pietra,6,.3,.8,1.4),0,.6),(camp(SU+'hit_bell_mf1.wav',0,.5,-9-i),0,.12))
# ---- PERSONA: legno vuoto, vocine da maschera
@s('v2_p',5,'p2',-23)
def _(i):f=[(520,760),(700,480),(430,620),(820,560),(600,900)][i];return tut((gola(f[0],f[1],.14,['a','o','e','u','a'][i],1.35,.25,(18,.04),sub=0),0,.7),(gola(f[1],f[0]*.8,.12,['o','a','a','o','e'][i],1.35,.25,sub=0),.15,.6),(pc('legn',.4,-3+i,.04),0,.4))
@s('v2_g',3,'p2',-19)
def _(i):return tut((gola([150+20*i,210,120],0,.55,['o','a','u'][i],1.,.6,(9,.05)),0,.8),(pc('log2',.8,-3+i,.2),0,.5),(pc('vsl',.5,-4,.5),.05,.2))
@s('e2_p',5,'p2',-19)
def _(i):return tut((legno(1.1+.1*i,.16),0,.9),(pc('log1',.8,3+i,.12),0,.5),(gola([900,1300,500][0:2]+[420],0,.17,'a',1.4,.3,sub=0),0,.35),(schegge(legno,4,.12,1,1.8),.02,.4))
@s('e2_g',3,'p2',-15)
def _(i):return tut((pc('tomB',.9,1+i,.4),0,.7),(schegge(legno,12,.4,.5,1.2),0,.9),(gola([330,420,120],0,.5,'a',1.,.5,(14,.05)),0,.5),(pc('vsl',.7,-6,.7),.05,.3))
# ---- FAVILLA: basalto, soffi, brace
@s('v3_p',4,'p3',-24)
def _(i):return tut((granelli(.25,120,1500,8000,.004),0,.7),(gola([420+50*i,300],[0,0],.18,'e',1.1,.9,sub=.2) if 0 else gola(420+50*i,300,.18,'e',1.1,.9),0,.35))
@s('v3_g',3,'p3',-19)
def _(i):return tut((didge(['Bark1_Main_rr3','BarkDown2_Main','Short1_Main_rr2'][i],2,.7),0,.7),(aria_(.6,300,900,1.2),0,.6),(granelli(.5,60,800,5000,.006),0,.4))
@s('e3_p',5,'p3',-18)
def _(i):return tut((botto(.22,210+15*i,80,1.5,.6,.9),0,.8),(schegge(pietra,4,.12,.7,1.2),0,.5),(granelli(.25,140,1200,8000,.004),.02,.6))
@s('e3_g',3,'p3',-14)
def _(i):return tut((botto(.6,140,45,2.2,.9,1.),0,.9),(schegge(pietra,12,.5,.35,.9),0,.8),(didge('BarkDown2_Main',-3+i,.6),0,.4),(granelli(.6,120,700,6000,.005),.05,.6))
# ---- AUGURA: acqua profonda, canto di balena in piccolo
@s('v4_p',4,'p4',-24)
def _(i):return tut(*[(bolla(R(500,1100),.07,1.5),j*.06,.5) for j in range(3)],(sw(900+100*i,1300+90*i,.2,1,'sin')*env(L(.2),[(0,0),(.05,1),(.2,0)]),.02,.25))
@s('v4_g',3,'p4',-20)
def _(i):f=[[300,420,260],[220,330,360],[380,250,300]][i];return tut((gola(f,0,.9,'u',.9,.1,(5,.02),sub=.1,breath=.05),0,.8),(nota('saltA',62+i,.6,.5)[:L(.8)],0,.15))
@s('e4_p',5,'p4',-19)
def _(i):return tut((carne(1.3,.15),0,.7),*[(bolla(R(350,1200),R(.04,.09),1.7),R(0,.16),.5) for _ in range(6)],(sw(1200,300,.12,.6)*expd(L(.12),.12),0,.4))
@s('e4_g',3,'p4',-15)
def _(i):return tut((botto(.4,130,45,1.6,.8,.3),0,.8),*[(bolla(R(140,700),R(.06,.16),1.7),R(0,.5),.45) for _ in range(14)],(gola([420,300,110],0,.6,'u',.9,.2,(6,.03)),0,.5),(aria_(.5,1500,350,1),0,.5))
# ================= COLPI NEMICI: lancio e impatto
def lancio(nome,n,lv,f):
    s(nome,n,'c',lv)(f)
lancio('es_sasso',3,-20,lambda i:tut((pietra(.8+.1*i,.14),0,.7),(aria_(.22,600,1500,1.6),0,.6)))
lancio('es_spine',4,-22,lambda i:tut((pc('legn',.6,2+i,.04),0,.4),(aria_(.09,3000,1200,2.5,[(0,0),(.005,1),(.09,0)]),0,.8)))
lancio('es_lob',3,-18,lambda i:tut((pc('tomB',.7,3+i,.25),0,.8),(aria_(.35,400,1300,1.4),0,.6),(granelli(.2,90,500,3500),0,.4)))
lancio('es_mira',1,-19,lambda i:tut((nota('vlnS',81,.08,.7),0,.5),(nota('vlnS',81,.08,.8),.09,.6),(nota('vlnS',81,.08,.9),.18,.7)))
lancio('es_cristallo',3,-20,lambda i:tut((vetro(.55+.08*i,.25),0,.6),(aria_(.2,1500,3200,2),0,.5)))
lancio('es_spezza',3,-21,lambda i:schegge(vetro,5,.12,.7,1.4))
lancio('es_aurora',1,-19,lambda i:tut((nota('vibB',74,.6,.6),0,.4),(nota('vibB',80,.6,.6),0,.4),(aria_(.5,900,3000,2),0,.4)))
lancio('es_seme',3,-20,lambda i:tut((pc('log1',.7,5+i,.08),0,.6),(gola(500,900,.08,'o',1.4,.2,sub=0),0,.4),(aria_(.12,900,1800,2),0,.4)))
lancio('es_rimb',3,-23,lambda i:tut((bolla(260+50*i,.08,1.5),0,.8),(pc('log1',.4,2+i,.05),0,.3)))
lancio('es_bolla',3,-20,lambda i:tut((bolla(200+40*i,.16,1.9),0,.9),(bolla(420,.08,1.5),.05,.4)))
lancio('es_magma',3,-19,lambda i:tut((botto(.25,190,70,1.4,.6,.8),0,.8),(granelli(.25,120,1000,7000),0,.5)))
lancio('es_vuoto',3,-19,lambda i:tut((rov(sw(420-40*i,120,.3,.6)*expd(L(.3),.3)),0,.6),(gola([200,280],0,.3,'u',.9,.1) if 0 else gola(200,280,.3,'u',.9,.1),0,.4),(rit(nota('vibB',57,.3,.5)[:L(.3)],[(0,1),(.3,0)]),0,.2)))
lancio('es_riflesso',2,-21,lambda i:tut((nota('vib',76+3*i,.2,.7)[:L(.25)],0,.5),(vetro(.7,.15),0,.4)))
lancio('es_lamento',2,-19,lambda i:tut((gola([500,640,420],0,.6,'u',1.1,.1,(6,.03),sub=0,breath=.1),0,.8),(gola([505,660,400],0,.6,'o',1.1,.1,(5,.03),sub=0,breath=.1),.03,.5)))
lancio('h_pietra',3,-17,lambda i:tut((pietra(.7+.08*i,.2),0,.9),(schegge(pietra,5,.15,.8,1.4),0,.5),(pc('caj',.8,-2,.1),0,.6)))
lancio('h_punta',3,-19,lambda i:tut((pc('legn',.8,-3+i,.05),0,.5),(carne(1.4,.12),0,.7)))
lancio('h_zap',3,-18,lambda i:tut((scarica(.16,1.1,3),0,.9),(ferro(.9,.12),0,.2)))
lancio('h_ghiaccio',3,-17,lambda i:tut((schegge(vetro,8,.2,.5,1.2),0,.9),(pietra(1.2,.12),0,.6)))
lancio('h_luce',2,-18,lambda i:tut((nota('cali',74+3*i,.25,.7),0,.4),(nota('glk',86+3*i,.2,.8)[:L(.3)],0,.4),(buf(.2,2500,9000,.12),0,.4)))
lancio('h_spora',3,-18,lambda i:tut((carne(1.,.2),0,.8),(aria_(.3,1500,500,1.2,[(0,0),(.02,1),(.3,0)]),0,.8)))
lancio('h_acido',3,-18,lambda i:tut((carne(.9,.2),0,.7),*[(bolla(R(400,1100),.05,1.6),R(.02,.35),.35) for _ in range(6)],(granelli(.45,160,2500,9000,.002),.03,.5)))
lancio('h_molle',4,-18,lambda i:tut((carne(.7+.08*i,.28),0,1),*[(bolla(R(150,500),.08,1.6),R(0,.18),.4) for _ in range(4)]))
lancio('h_lava',3,-16,lambda i:tut((botto(.35,160,55,1.8,.8,.9),0,.9),(granelli(.5,130,900,7000,.005),.02,.6)))
lancio('h_cenere',2,-19,lambda i:tut((aria_(.5,900,250,1,[(0,0),(.02,1),(.5,0)],1),0,1.2),(pc('caj',.6,-4,.2),0,.6)))
lancio('h_scossa',2,-12,lambda i:tut((botto(.8,110,36,2.6,1.1,.7),0,1),(schegge(pietra,10,.5,.35,.9),.03,.6),(pc('tomBm',1,-3,.7),0,.5)))
lancio('h_vuoto',3,-18,lambda i:tut((sw(500,60,.3,.5)*expd(L(.3),.3),0,.8),(rov(aria_(.2,400,1600,1.5)),0,.4),(gola(240,90,.25,'u',.9,.2),0,.4)))
lancio('h_fantasma',2,-18,lambda i:tut((gola([700,300],0,.35,'u',1.1,.1,sub=0,breath=.3) if 0 else gola(700,300,.35,'u',1.1,.1,sub=0,breath=.3),0,.7),(sw(400,120,.25,.6)*expd(L(.25),.25),0,.4)))
lancio('h_spruzzo',3,-18,lambda i:tut((aria_(.35,2600,700,1,[(0,0),(.01,1),(.35,0)]),0,1),*[(bolla(R(400,1300),.05,1.5),R(0,.2),.3) for _ in range(5)]))
lancio('spinta',1,-16,lambda i:tut((pc('caj',1,-5,.25),0,.9),(aria_(.35,900,250,1.2),0,.7)))
lancio('zona',2,-19,lambda i:tut((granelli(.4,150,1200,8000,.004),0,.8),(carne(.8,.2),0,.6)))
# ================= MOSSE (bx)
lancio('bx_vetro',2,-13,lambda i:tut((schegge(vetro,20,.5,.35,1.3),0,1),(pietra(.8,.2),0,.6),(botto(.35,150,60,1.5,.6,.3),0,.6)))
lancio('bx_spora',3,-25,lambda i:aria_(.4,500+80*i,1500,1.4,[(0,0),(.05,1),(.4,0)]))
lancio('bx_sputo',3,-18,lambda i:tut((carne(1.1,.15),0,.7),(gola([500,220],0,.12,'o',1.1,.4) if 0 else gola(500,220,.12,'o',1.1,.4),0,.5),(bolla(350,.08,1.6),0,.4)))
lancio('bx_crepa',2,-15,lambda i:tut((schegge(pietra,14,.4,.6,1.6,.7,1.2),0,.9),(granelli(.4,130,700,5000),0,.6)))
lancio('bx_salto',2,-18,lambda i:tut((aria_(.35,500,2200,1.4),0,.9),(pc('dar4',.8,-3,.1),0,.5)))
lancio('bx_tonfo',2,-14,lambda i:tut((botto(.35,130,50,2,.9,.4),0,1),(schegge(legno,5,.2,.7,1.1),0,.4)))
lancio('bx_emerge',2,-13,lambda i:tut((botto(.6,120,42,2.2,1,.6),0,1),(granelli(.8,150,350,3500,.007),0,.8),(schegge(pietra,12,.6,.4,1),0,.6)))
lancio('bx_scava',2,-17,lambda i:tut((granelli(.6,150,300,2500,.008,([0,1],[1,.1])),0,1),(pc('tomBm',.6,-5,.4),0,.5)))
lancio('bx_passo',3,-17,lambda i:tut((pc('tomBm',.8,-5+i,.45),0,1),(schegge(pietra,3,.15,.5,.8),.02,.4)))
lancio('bx_fenice',2,-14,lambda i:tut((gola([700,1500,1100,1400],0,.7,'e',1.2,.35,(11,.04),sub=.1),0,.7),(aria_(.7,900,2600,1.5),0,.5)))
lancio('bx_picchiata',1,-15,lambda i:tut((gola([1500,600],0,.6,'e',1.2,.3) if 0 else gola(1500,600,.6,'e',1.2,.3,sub=.1),0,.5),(aria_(.7,2600,400,1.2),0,1)))
lancio('bx_via',2,-22,lambda i:tut((gola(420,900,.28,'u',1.1,.05,sub=0,breath=.3),0,.6),(rov(aria_(.3,600,2200,2)),0,.5)))
lancio('bx_qui',2,-21,lambda i:tut((gola(900,420,.3,'u',1.1,.05,sub=0,breath=.3),0,.6),(aria_(.3,2200,600,2),0,.5)))
lancio('bx_mira',1,-16,lambda i:(lambda d:tut((sw(220,880,d,1.3,'tri')*env(L(d),[(0,0),(d*.9,1),(d,0)]),0,.3),(rit(nota('vniT',74,d,.7)[:L(d)],[(0,.1),(d,1)]),0,.7),(aria_(d,500,3500,2,[(0,0),(d*.95,1),(d,0)]),0,.4)))(1.1))
lancio('bx_raggio',2,-12,lambda i:tut((scarica(.45,.8,5),0,.6),(botto(.5,170,55,2,.8,.5),0,.8),(nota('org',62,.35,.9),0,.35),(nota('org',63,.35,.9),0,.35)))
lancio('bx_eruz',2,-11,lambda i:tut((botto(1.1,130,36,2.6,1.,1.1),0,1),(granelli(1.,130,700,6000,.006),.03,.6),(schegge(pietra,10,.6,.35,.9),.05,.5)))
# ================= AMBIENTI (ciclo di 7 s, larghi)
def amb(f):
    def w(i):x=f();return cicla(st(x),1.2)
    return w
def vento(d,a,b,vel=.25,q=1.1,col=1.):
    n=L(d);o=[]
    for c in range(2):
        l=sg.sosfilt(_sos_lp(vel),rng.standard_normal(n+SR*4))[SR*4:];l=l/np.abs(l).max();o.append(svf(noise(n,col),np.sqrt(a*b)*(b/a)**(l*.5),q,'bp')*(.6+.4*l))
    return np.stack(o,1)*3
def sparsi(d,fn,n,g=.4):
    y=np.zeros((L(d),2),np.float32)
    for _ in range(n):x=pan(mono(fn()),R(-.9,.9));y=at(y,x,R(0,max(.1,d-len(x)/SR)),g*R(.2,1))
    return y[:L(d)]
s('amb0',1,'p0',-29,True)(amb(lambda:vento(8.2,180,1100)+sparsi(8.2,lambda:granelli(.8,90,900,5000,.004,([0,.5,1],[0,1,0])),7,.3)+sparsi(8.2,lambda:pc('guiL',.2,-9,.4),2,.05)))
s('amb1',1,'p1',-30,True)(amb(lambda:vento(8.2,400,2600,.2,2.2)+sparsi(8.2,lambda:eco(nota('glk',float(rng.choice([88,91,93,95])),.3,.3)[:L(.5)],'sala',.6),6,.05)+sparsi(8.2,lambda:granelli(.3,50,3000,11000,.002),6,.2)))
def grillo():
    f=R(2300,3400);return np.concatenate([np.concatenate([sw(f,f*1.02,.022)*env(L(.022),[(0,0),(.008,1),(.022,0)]),z(R(.02,.03))]) for _ in range(rng.integers(4,10))])
def uccello():
    f=R(900,1800);return np.concatenate([sw(f*a,f*b,R(.07,.13))*env(L(.13),[(0,0),(.03,1),(.07,0)])[:0] if 0 else fade(sw(f*a,f*b,R(.07,.13)),.02,.03) for a,b in((1,1.3),(1.25,.9),(1.1,1.5))])
s('amb2',1,'p2',-30,True)(amb(lambda:vento(8.2,250,900,.2,.9)*.5+sparsi(8.2,grillo,14,.05)+sparsi(8.2,lambda:eco(uccello(),'sala',.7),4,.09)+sparsi(8.2,lambda:bolla(R(300,700),.08),9,.08)))
s('amb3',1,'p3',-28,True)(amb(lambda:vento(8.2,50,260,.4,.8,2.)*1.6+sparsi(8.2,lambda:granelli(1.2,60,900,6000,.004),7,.35)+sparsi(8.2,lambda:lp(botto(.9,80,35,1.4,.8,.4),500),4,.3)))
def onda():
    d=R(2.6,3.6);return aria_(d,[300,900,1400,500],0,.7,[(0,0),(d*.4,1),(d,0)],.8)
s('amb4',1,'p4',-28,True)(amb(lambda:vento(8.2,120,500,.15,.7,1.4)+sparsi(8.2,onda,6,.5)+sparsi(8.2,lambda:eco(gola([190,260,170],0,1.6,'u',.8,.05,(4,.015),sub=.1,breath=.02),'chiesa',1.2,3.),2,.12)))

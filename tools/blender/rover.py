# ROVER 11 E LE SUE CINQUE ARMATURE (6.2.0). python3 tools/blender/rover.py -> src/src_rover_m.js (blocco RM)
# misure del gioco: x destra, y alto, davanti = -z. Origini: ch = R.ch, hd = R.head (0,.86,.02), pod = perno della ruota motrice (+-.6,.42,+-.42).
# pod, parafanghi e ruote sono simmetrici in x: una sola geometria per i quattro angoli (dietro girata di mezzo giro)
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import mondi
from mondi import *
SL=['body','bodyD','plate','plateD','dark','steel','steelD','acc','accD','x1','x2','x3','x4','glowS','glowA','glowW']
PAL={n:0 for n in SL}   # i colori veri stanno in RVP (src/src_rover.js), uno per armatura
OFF=dict(hd=(0,.86,.02),vis=(0,.86,.02),pup=(0,.86,.02),pod=(.6,.42,-.42),fen=(.6,.42,-.42),whl=(.6,.13,-.62),spr=(.6,.42,-.42),ant=(.21,1.28,.16),gear=(0,0,0))
def start(name):
    k=W(name,PAL);k.ms=.17;k.ls=.17;k.off=dict(OFF);return k
def rot(k,n0,M):
    for q in k.parts[n0:]:q[3].transform(M)
T=lambda x,y,z:Matrix.Translation((x,y,z))
Rm=lambda a,ax:Matrix.Rotation(a,4,ax)
def rivets(k,m,P,r=.016,ax='x',s=1):
    for x,y,z in P:k.lathe(m,[(r,0),(r,.012*s)] if s>0 else [(r,.012*s),(r,0)],x,y,z,5,axis=ax)
# ---------------------------------------------------------------- IL ROVER 11
def body(k):
    k.on('ch')
    # scafo a cuneo: fianchi stretti fra i quattro cingoli, muso basso, coda tagliata
    k.prism('body',[(-.52,.5),(-.56,.6),(-.4,.86),(.34,.92),(.5,.8),(.52,.52),(.4,.42),(-.4,.42)],.62,0,b=.035)
    k.prism('dark',[(-.44,.34),(-.5,.44),(.46,.44),(.4,.34)],.5,0,b=.03)
    # ponte superiore chiaro, con botola e giunture
    k.prism('plate',[(-.36,.885),(-.34,.915),(.3,.95),(.36,.93),(.34,.9)],.5,0,b=.01)
    k.box('dark',.52,.02,.018,0,.925,-.06,0);k.box('bodyD',.2,.02,.12,-.1,.95,.22,.006)
    for sd in(-1,1):
        # fianchi: lastra chiara smussata, tre feritoie, fascia ambra con scasso
        k.prism('plate',[(-.4,.56),(-.3,.8),(.2,.84),(.34,.72),(.34,.56),(.22,.5),(-.3,.5)],.05,sd*.325,b=.014)
        k.prism('bodyD',[(-.1,.56),(-.06,.76),(.2,.78),(.27,.7),(.27,.58),(.2,.545)],.02,sd*.352,b=.006)
        for i in range(3):k.box('dark',.02,.13,.035,sd*.364,.665,-.0+i*.085,.004,rx=.18)
        k.prism('acc',[(-.36,.565),(-.29,.73),(-.2,.735),(-.27,.565)],.018,sd*.355,b=.004)
        rivets(k,'steelD',[(sd*.35,.53,-.24),(sd*.35,.53,.2),(sd*.35,.79,-.24)],.015,'x',sd)
        # mozzi e bracci delle sospensioni verso i quattro angoli, con ammortizzatore a molla
        for z in(-1,1):
            k.lathe('steelD',[(.09,0),(.105,.02),(.105,.05),(.07,.075)] if sd>0 else [(.07,-.075),(.105,-.05),(.105,-.02),(.09,0)],sd*.3,.47,z*.3,9,axis='x')
            k.beam('dark',(sd*.36,.47,z*.3),(sd*.5,.42,z*.42),.085,.11);k.beam('steel',(sd*.36,.62,z*.24),(sd*.48,.45,z*.4),.035)
            for i in range(3):k.disc('acc',Vector((sd*.36,.62,z*.24)).lerp(Vector((sd*.48,.45,z*.4)),.28+i*.2),(sd*.12,-.17,z*.16),.042,.012,7)
        # fari quadrati sul muso, incassati, bassi per lasciare spazio all'arma
        k.box('dark',.17,.13,.07,sd*.215,.6,-.535,.016,rx=-.22);k.box('glowW',.11,.07,.02,sd*.215,.597,-.575,0,rx=-.22);k.box('bodyD',.19,.022,.08,sd*.215,.675,-.545,.006,rx=-.1)
        k.torus('steel',.03,.011,sd*.2,.45,-.53,7,4)
        # scarichi: due tubi piegati che escono dagli angoli di coda
        k.tube('steelD',[(sd*.24,.74,.46),(sd*.3,.82,.55),(sd*.3,.98,.56)],.042,7);k.lathe('dark',[(.05,0),(.055,.02),(.055,.09),(.036,.09),(.03,.04)],sd*.3,.96,.56,8,axis='y',cap=False)
    # paraurti e piastra bassa
    k.prism('steelD',[(-.6,.4),(-.63,.46),(-.56,.52),(-.5,.5),(-.5,.42)],.56,0,b=.012);k.prism('accD',[(-.625,.425),(-.645,.46),(-.62,.485)],.2,0,b=.004)
    # coda: telaio chiaro, fondo scuro e due barre di luce verticali = 11
    k.prism('plate',[(.48,.5),(.55,.53),(.55,.83),(.47,.86)],.36,0,b=.016);k.prism('dark',[(.52,.535),(.565,.55),(.565,.81),(.52,.82)],.29,0,b=.01)
    for sd in(-1,1):
        k.box('glowS',.055,.2,.03,sd*.062,.68,.565,.008)
        for i in range(4):k.box('steelD',.055,.022,.05,sd*.255,.56+i*.06,.525,.004)
        k.box('glowA',.05,.03,.02,sd*.255,.82,.5,0)
    k.box('acc',.3,.025,.03,0,.865,.51,.006)
    # ---- testa: casco largo con visiera incassata
    k.on('hd')
    k.lathe('dark',[(.2,-.03),(.21,0),(.17,.05)],0,0,0,10,axis='y');k.lathe('steelD',[(.235,.0),(.235,.022)],0,.01,0,12,axis='y')
    k.prism('body',[(-.29,.06),(-.33,.16),(-.31,.35),(-.18,.43),(.18,.43),(.31,.33),(.31,.12),(.24,.05)],.58,0,b=.045)
    k.prism('plate',[(-.35,.36),(-.33,.4),(-.17,.455),(.16,.455),(.2,.44),(-.16,.42)],.46,0,b=.01);k.prism('acc',[(-.12,.445),(-.1,.468),(.1,.468),(.12,.445)],.1,0,b=.006)
    # cornice della visiera: sopracciglio, guance, mento
    k.box('dark',.56,.21,.06,0,.235,-.315,.02)
    k.prism('plate',[(-.4,.335),(-.39,.375),(-.26,.41),(-.24,.36)],.62,0,b=.012)
    k.prism('plateD',[(-.36,.08),(-.37,.13),(-.3,.14),(-.27,.06)],.46,0,b=.01)
    for sd in(-1,1):
        k.prism('plate',[(-.37,.12),(-.38,.34),(-.2,.38),(-.14,.24),(-.2,.1)],.05,sd*.295,b=.014)
        # orecchie: disco d'acciaio, anello ambra, vite
        k.lathe('steelD',[(.13,0),(.13,.035),(.1,.06)] if sd>0 else [(.1,-.06),(.13,-.035),(.13,0)],sd*.285,.23,.07,10,axis='x');k.lathe('acc',[(.085,.05),(.085,.068)] if sd>0 else [(.085,-.068),(.085,-.05)],sd*.285,.23,.07,10,axis='x');k.lathe('dark',[(.045,.06),(.045,.08)] if sd>0 else [(.045,-.08),(.045,-.06)],sd*.285,.23,.07,6,axis='x')
        k.box('dark',.02,.06,.13,sd*.292,.36,.12,.004)
    # nuca: portello e griglia
    k.box('bodyD',.34,.2,.03,0,.24,.305,.014)
    for i in range(3):k.box('dark',.24,.024,.02,0,.185+i*.055,.325,.004)
    k.box('acc',.06,.03,.02,.13,.36,.29,.004,rx=.7)
    # luce della visiera: fascia che gira un poco sui lati
    k.on('vis');k.box('glowS',.36,.125,.02,0,.235,-.352,.01)
    for sd in(-1,1):k.box('glowS',.07,.125,.02,sd*.207,.235,-.342,.008,ry=-sd*.5)
    k.on('pup')
    for sd in(-1,1):k.box('dark',.052,.082,.014,sd*.085,.235,-.366,.012)
def pod(k):
    """un cingolo d'angolo: telaio a triangolo, ruote e motrice (il nastro lo fa il gioco)"""
    k.on('pod')
    tri=[(-.2,-.32),(.2,-.32),(.235,-.27),(.05,.06),(-.05,.06),(-.235,-.27)]
    for sd in(-1,1):
        k.prism('bodyD',tri,.03,sd*.125,b=.01);k.prism('plate',[(-.1,-.27),(.1,-.27),(.12,-.24),(.03,-.07),(-.03,-.07),(-.12,-.24)],.016,sd*.146,b=.005)
        k.box('acc',.014,.022,.16,sd*.156,-.225,0,.003);rivets(k,'steel',[(sd*.14,-.29,-.17),(sd*.14,-.29,.17)],.022,'x',sd)
    k.box('dark',.24,.1,.26,0,-.24,0,.02)
    k.on('whl');k.lathe('dark',[(.075,-.115),(.095,-.095),(.095,.095),(.075,.115)],0,0,0,10,axis='x')
    for sd in(-1,1):
        k.lathe('steel',[(.06,.108),(.05,.125)] if sd>0 else [(.05,-.125),(.06,-.108)],0,0,0,6,axis='x')
    k.on('spr');k.lathe('steelD',[(.085,-.1),(.1,-.08),(.1,.08),(.085,.1)],0,0,0,10,axis='x')
    for sd in(-1,1):
        k.lathe('acc',[(.075,.1),(.075,.165),(.05,.18)] if sd>0 else [(.05,-.18),(.075,-.165),(.075,-.1)],0,0,0,8,axis='x');k.lathe('dark',[(.032,.17),(.032,.19)] if sd>0 else [(.032,-.19),(.032,-.17)],0,0,0,6,axis='x')
        for i in range(4):a=i*pi/2+.4;k.box('dark',.02,.028,.028,sd*.168,S(a)*.052,C(a)*.052,0)
def fenbase(k):
    k.on('fen')
    k.prism('body',[(-.3,-.02),(-.33,.02),(-.17,.205),(.13,.215),(.25,.12),(.23,.09),(.1,.17),(-.13,.165)],.34,0,b=.012)
    k.prism('plate',[(-.24,.115),(-.17,.215),(-.13,.225),(-.02,.225),(-.04,.2),(-.15,.19)],.24,0,b=.006)
    for sd in(-1,1):k.prism('acc',[(-.31,.02),(-.165,.19),(.12,.2),(.12,.18),(-.15,.17),(-.29,.0)],.016,sd*.172,b=.003)
    k.box('glowA',.09,.028,.02,0,.045,-.305,0,rx=-.7)
def gearbase(k):
    """bagagli da viaggio: telo arrotolato con cinghie e maglia di ricambio"""
    k.on('gear')
    k.lathe('x1',[(.05,-.21),(.082,-.2),(.09,0),(.082,.2),(.05,.21)],0,1.0,.42,9,axis='x')
    for sd in(-1,1):k.lathe('accD',[(.094,-.018),(.094,.018)],sd*.11,1.0,.42,9,axis='x');k.lathe('x2',[(.0,.0),(.05,.004)] if sd>0 else [(.05,-.004),(0,0)],sd*.212,1.0,.42,8,axis='x')
    k.box('dark',.42,.03,.12,0,.93,.42,.008)
def antbase(k):
    k.on('ant');k.lathe('dark',[(.035,0),(.03,.05),(.012,.07),(.01,.42)],0,0,0,6,axis='y');k.lathe('acc',[(0,-.03),(.03,0),(0,.03)],0,.43,0,6,axis='y')
    for i in range(3):k.torus_y('steelD',.022,.007,0,.065+i*.022,0,7)
def r_base(k):
    body(k);pod(k);fenbase(k);gearbase(k);antbase(k);return []
def under(k):
    """il rover sotto l'armatura: serve solo per le ombre, poi si butta"""
    n=len(k.parts);body(k);pod(k)
    k.parts=[(('_'+g),l,m,b) for g,l,m,b in k.parts[n:]]+k.parts[:n]
    for g in OFF:k.off['_'+g]=OFF[g]
# ---------------------------------------------------------------- ROTTAMAIA (da Fameterna: fame di ferro)
def r_rottame(k):
    under(k);k.off.update(coil=(0,1.13,.42),ring=(0,1.13,.42))
    k.on('fen')# lamiere spaiate, saldate storte, con denti di sega sull'orlo
    k.prism('plate',[(-.36,-.04),(-.4,.02),(-.2,.25),(.0,.27),(.0,.22),(-.17,.2)],.37,0,b=.012,rz=.03);k.prism('x1',[(-.05,.2),(-.06,.25),(.16,.27),(.31,.12),(.29,.06),(.13,.21)],.35,.004,b=.012,rz=-.05)
    k.box('x2',.15,.02,.13,-.06,.262,.07,.004,ry=.3);rivets(k,'dark',[(x,.262-.0,z) for x in(-.14,.14) for z in(-.17,-.06)],.017,'y');rivets(k,'dark',[(x,.262,.13) for x in(-.13,.0,.13)],.017,'y')
    for sd in(-1,1):
        k.prism('bodyD',[(-.36,-.12),(-.38,.0),(-.2,.2),(.14,.22),(.28,.08),(.2,-.1)],.026,sd*.19,b=.008);k.prism('acc',[(-.33,-.06),(-.3,.0),(.2,.0),(.2,-.06)],.014,sd*.21,b=.003)
        for i in range(4):k.box('dark',.018,.062,.035,sd*.216,-.03,-.24+i*.125,0,rx=.6)
    k.on('ch')
    # rostro: pala bassa con fila di denti, come la bocca che verra'
    k.prism('x1',[(-.78,.14),(-.86,.24),(-.8,.4),(-.74,.4),(-.77,.25),(-.72,.14)],.86,0,b=.014)
    for i in range(7):
        x=-.36+i*.12;n=len(k.parts);k.lathe('x3',[(.045,0),(.034,.07),(0,.17)],0,0,0,5,axis='y');rot(k,n,T(x,.37-.0,-.8)@Rm(-.62,'X'))
    for sd in(-1,1):
        k.beam('dark',(sd*.26,.42,-.52),(sd*.3,.3,-.76),.06,.08);k.prism('acc',[(-.815,.2),(-.855,.245),(-.83,.31),(-.8,.31),(-.82,.245),(-.79,.2)],.12,sd*.3,b=.004)
        # corazza di fianco: lastra spessa imbullonata, cordoni di saldatura, toppa
        k.prism('plateD',[(-.34,.52),(-.3,.84),(.28,.9),(.4,.76),(.4,.5)],.06,sd*.385,b=.016);k.prism('x1' if sd>0 else 'plate',[(-.1,.6),(-.12,.8),(.16,.84),(.2,.62)],.03,sd*.425,b=.008)
        rivets(k,'dark',[(sd*.415,.55,z) for z in(-.27,-.1,.08,.28)]+[(sd*.415,.82,-.24),(sd*.415,.84,.24)],.02,'x',sd)
        # marmitte alte, storte e tappate
        n=len(k.parts);k.lathe('steelD',[(.06,0),(.066,.02),(.066,.38),(.055,.4)],0,0,0,8,axis='y')
        for h in(.1,.24):k.lathe('x2',[(.074,h),(.074,h+.035)],0,0,0,8,axis='y')
        k.lathe('dark',[(.08,.36),(.085,.42),(.06,.47),(.03,.46)],0,0,0,8,axis='y');rot(k,n,T(sd*.38,.86,.36)@Rm(-sd*.12,'Z')@Rm(.08,'X'))
        k.box('dark',.07,.22,.1,sd*.27,1.03,.42,.012)
    # serbatoio piu' grande del necessario, sotto la bobina, con manometro
    k.lathe('body',[(.09,-.3),(.13,-.27),(.13,.27),(.09,.3)],0,.93,.5,9,axis='x')
    for x in(-.17,.17):k.lathe('acc',[(.137,-.02),(.137,.02)],x,.93,.5,9,axis='x')
    k.disc('steel',(0,.95,.63),(0,.15,1),.06,.02,9);k.disc('glowA',(0,.953,.647),(0,.15,1),.04,.008,8);k.tube('x2',[(.2,.9,.6),(.28,.78,.62),(.24,.62,.58)],.02,5);k.tube('x2',[(-.2,.9,.6),(-.3,.8,.6),(-.26,.6,.57)],.016,5)
    k.on('coil')# elettrocalamita: nucleo, avvolgimento di rame, piatti
    k.lathe('dark',[(.09,-.27),(.09,.27)],0,0,0,8,axis='x')
    for i in range(6):k.lathe('x2',[(.135,-.03),(.155,0),(.135,.03)],-.175+i*.07,0,0,10,axis='x')
    for sd in(-1,1):
        k.lathe('steel',[(.175,-.02),(.185,0),(.175,.02)],sd*.24,0,0,10,axis='x');k.lathe('glowA',[(.07,0),(.05,.012)] if sd>0 else [(.05,-.012),(.07,0)],sd*.265,0,0,8,axis='x')
        for i in range(5):a=i*2*pi/5;k.box('dark',.03,.05,.05,sd*.262,S(a)*.12,C(a)*.12,.006)
    k.on('ring');k.torus_x('glowA',.2,.012,14)
    k.on('hd')# maschera saldata: visiera a feritoia rialzata, mandibola a griglia, faro in gabbia
    k.prism('plate',[(-.42,.34),(-.42,.4),(-.24,.5),(.06,.5),(.08,.44),(-.22,.42)],.64,0,b=.014,rz=.02);k.prism('x1',[(.02,.42),(.03,.5),(.26,.44),(.36,.3),(.34,.1),(.29,.12)],.52,0,b=.014)
    for sd in(-1,1):
        k.prism('plateD' if sd>0 else 'x1',[(-.4,.06),(-.42,.2),(-.3,.42),(-.02,.42),(.0,.08)],.045,sd*.335,b=.012,rz=sd*.03);rivets(k,'dark',[(sd*.36,.14,-.3),(sd*.36,.36,-.08),(sd*.36,.12,-.06)],.02,'x',sd)
    k.prism('steelD',[(-.4,.02),(-.43,.09),(-.39,.13),(-.3,.12),(-.3,.02)],.54,0,b=.01)
    for i in range(6):k.box('dark',.028,.07,.02,-.2+i*.08,.075,-.42,0,rx=-.2)
    rivets(k,'dark',[(x,.478,-.2) for x in(-.22,0,.22)],.02,'y')
    k.box('dark',.17,.12,.13,-.15,.54,.0,.014);k.box('glowW',.11,.07,.015,-.15,.54,-.07,0)
    for x in(-.19,-.15,-.11):k.box('steelD',.012,.11,.012,x,.54,-.085,0)
    return ['ant','gear']
# ---------------------------------------------------------------- BOREALE (da Candore: luce fatta lastra)
def slab(k,m,w,h,t,M,edge='x3'):
    """lastra di vetro spesso: base larga, punta tagliata di sbieco, spigolo chiaro"""
    n=len(k.parts);k.fan(m,[(-w*.4,0),(w*.4,0),(w*.5,h*.35),(w*.34,h),(-w*.1,h*.82),(-w*.5,h*.4)],t,0,0,0);k.fan(edge,[(-w*.1,h*.1),(w*.12,h*.1),(w*.18,h*.36),(w*.12,h*.72),(-w*.04,h*.66),(-w*.14,h*.38)],t*1.25,0,0,0);rot(k,n,M)
def r_brina(k):
    under(k);k.off.update(wfr=(0,1.5,-.62))
    k.on('fen')# parafango smaltato, gonna corta, due lastre di vetro che spuntano verso fuori
    k.loft('plate',[(-.36,0,-.03,.17,.05),(-.28,0,.08,.19,.08),(-.12,0,.2,.2,.07),(.12,0,.21,.2,.07),(.28,0,.1,.185,.06)],10,.17,axis='z',p=3.2)
    k.box('acc',.415,.03,.05,0,.262,-.0,.006);k.box('acc',.05,.028,.44,0,.272,0,.006)
    for sd in(-1,1):
        k.prism('plateD',[(-.33,-.1),(-.34,.0),(-.16,.19),(.16,.2),(.27,.08),(.2,-.08)],.022,sd*.195,b=.008);k.prism('acc',[(-.3,-.07),(-.31,-.03),(.2,-.02),(.18,-.06)],.012,sd*.21,b=.003)
        slab(k,'x1',.17,.3,.05,T(sd*.13,.24,.06)@Rm(-sd*.42,'Z')@Rm(pi/2+.25,'Y'));slab(k,'x2',.12,.2,.04,T(sd*.13,.23,-.12)@Rm(-sd*.5,'Z')@Rm(pi/2-.1,'Y'))
    k.box('glowS',.12,.05,.02,0,.02,-.375,.004)
    k.on('ch')
    for sd in(-1,1):
        k.prism('plate',[(-.36,.54),(-.38,.76),(-.24,.9),(.26,.94),(.42,.8),(.42,.54)],.055,sd*.385,b=.02);k.prism('acc',[(-.34,.6),(-.34,.64),(.4,.66),(.4,.62)],.016,sd*.416,b=.003)
        # cannocchiale d'osservatorio su culla, lente esagonale davanti
        k.lathe('plate',[(.05,.2),(.068,.18),(.068,-.16),(.09,-.24),(.095,-.3),(.075,-.3)],sd*.45,.86,.02,9,cap=False);k.lathe('glowS',[(.07,-.27),(.03,-.262),(0,-.26)],sd*.45,.86,.02,6)
        for z in(.12,-.08):k.lathe('acc',[(.076,-.016),(.076,.016)],sd*.45,.86,.02+z,9)
        k.lathe('dark',[(.04,.2),(.045,.25),(.03,.27)],sd*.45,.86,.02,8);k.box('steelD',.05,.09,.14,sd*.43,.79,.02,.01)
    # dorso: cinque lastre di vetro a ventaglio dentro una culla smaltata
    k.prism('plate',[(.3,.9),(.28,1.0),(.5,1.02),(.6,.92),(.54,.86)],.52,0,b=.018);k.prism('acc',[(.6,.9),(.6,.93),(.63,.93),(.62,.9)],.4,0,b=.004)
    for a,h,w,z,m in((0,.56,.22,.45,'x1'),(.34,.48,.19,.42,'x2'),(-.34,.48,.19,.42,'x2'),(.7,.37,.16,.4,'x1'),(-.7,.37,.16,.4,'x1')):slab(k,m,w,h,.055,T(S(a)*.12,.96,z)@Rm(-a,'Z')@Rm(.2,'X'))
    k.on('hd')# cappuccio smaltato con tesa blu e tre schegge a corona
    k.loft('plate',[(-.36,0,.4,.31,.05),(-.2,0,.4,.33,.1),(.1,0,.38,.33,.12),(.3,0,.3,.3,.14),(.36,0,.26,.22,.1)],12,.17,axis='z',p=3.4)
    k.prism('acc',[(-.43,.36),(-.42,.39),(-.28,.43),(-.27,.4)],.6,0,b=.006);k.box('acc',.07,.03,.5,0,.5,.0,.006)
    for sd in(-1,1):
        k.prism('plate',[(-.38,.08),(-.4,.34),(.1,.42),(.2,.1)],.04,sd*.33,b=.014);k.lathe('acc',[(.12,0),(.12,.03),(.09,.045)] if sd>0 else [(.09,-.045),(.12,-.03),(.12,0)],sd*.345,.23,.03,8,axis='x');k.lathe('glowS',[(.07,.04),(.03,.055)] if sd>0 else [(.03,-.055),(.07,-.04)],sd*.345,.23,.03,6,axis='x')
    for a,h,m in((0,.24,'x1'),(.4,.18,'x2'),(-.4,.18,'x2')):slab(k,m,.1,h,.035,T(S(a)*.12,.49,.14)@Rm(-a,'Z')@Rm(.35,'X'))
    k.on('wfr')# cornice esagonale della lente di guardia
    for i in range(6):
        a=i*pi/3;b=a+pi/3;R_=.3;k.beam('acc',(C(a)*R_,S(a)*R_,0),(C(b)*R_,S(b)*R_,0),.03,.045);k.lathe('plate',[(0,-.035),(.035,0),(0,.035)],C(a)*R_,S(a)*R_,0,6)
    return ['ant','gear']
# ---------------------------------------------------------------- SIMBIONTE (da Dilago: materia viva che cola)
def drip(k,m,x,y,z,r,h):k.loft(m,[(-h,x,z,r*.55,r*.55),(-h*.75,x,z,r*.8,r*.8),(-h*.3,x,z,r*.5,r*.5),(0,x,z,r,r)],7,.4) if 0 else k.lathe(m,[(0,-h),(r*.62,-h*.86),(r*.8,-h*.62),(r*.86,-h*.35),(r*1.25,.03)],x,y,z,7,axis='y')
def r_corteccia(k):
    under(k);k.off.update(sac=(-.2,1.1,.46),bud=(.16,1.0,.42),pet=(.16,1.18,.42),leaf=(.3,1.2,.1))
    k.on('fen')# massa molle sul parafango, scaglie di corteccia che affiorano, gocce che pendono
    k.loft('x1',[(-.36,0,-.02,.13,.05),(-.28,0,.09,.2,.1),(-.1,0,.19,.215,.1),(.1,0,.2,.21,.1),(.26,0,.1,.19,.09),(.33,0,.0,.1,.05)],10,.17,axis='z')
    for x,z,a,m in((.05,-.2,.3,'x3'),(-.07,-.02,-.2,'x3'),(.06,.13,.15,'x3')):n=len(k.parts);k.prism(m,[(-.11,-.02),(-.1,.03),(.0,.05),(.11,.02),(.1,-.02)],.2,0,b=.012);rot(k,n,T(x,.285-abs(z)*.35,z)@Rm(-z*.9 if z>0 else -z*-1.6,'X')@Rm(a,'Z'))
    for sd in(-1,1):
        for z,h in((-.24,.15),(-.08,.24),(.1,.13),(.22,.19)):drip(k,'x1',sd*.19,.13-abs(z)*.25,z,.038,h)
        k.ball('glowG' if 0 else 'glowS',.032,.032,.032,sd*.16,.24,.02,6,4);k.ball('glowS',.022,.022,.022,sd*.17,.2,-.15,6,4)
    k.ball('x2',.08,.05,.08,.1,.27,.05,7,4);k.ball('x2',.06,.04,.06,-.11,.26,.12,7,4)
    k.on('ch')
    # lato sinistro inghiottito, lato destro ancora metallo con radici che lo avvolgono
    k.loft('x1',[(-.4,-.33,.66,.07,.1),(-.25,-.36,.7,.11,.17),(0,-.36,.72,.13,.21),(.25,-.34,.74,.13,.2),(.45,-.26,.76,.12,.15),(.55,-.16,.74,.05,.06)],11,.17,axis='z')
    for y,z,r in((.84,-.1,.09),(.88,.16,.11),(.72,.36,.09),(.62,-.2,.07)):k.ball('x1',r,r,r,-.42,y,z,8,5)
    for y,z,r in((.8,.02,.045),(.7,.2,.035),(.9,.28,.04),(.66,-.12,.03)):k.ball('glowS',r,r,r,-.49+abs(z)*.05,y,z,7,4)
    for z,h in((-.2,.18),(0,.24),(.2,.16),(.34,.2)):drip(k,'x1',-.45,.62,z,.045,h)
    for P,r in(([(-.2,.95,-.3),(.05,.97,-.24),(.3,.9,-.2),(.4,.72,-.16),(.39,.54,-.1)],.032),([(-.2,.98,.06),(.12,.98,.1),(.36,.9,.08),(.41,.7,.12),(.38,.52,.2)],.038),([(-.1,.94,.32),(.2,.95,.34),(.38,.82,.32),(.4,.64,.36)],.028),([(.38,.8,.1),(.42,.72,-.02),(.4,.6,-.06)],.02)):k.tube('x3',P,r,6)
    n=len(k.parts);k.prism('x3',[(-.16,-.02),(-.12,.05),(.1,.06),(.2,.0),(.12,-.03)],.2,0,b=.014);rot(k,n,T(.38,.8,.24)@Rm(-1.2,'Z'))
    for x,y,z in((.4,.76,.02),(.41,.6,.3)):k.ball('x2',.05,.035,.05,x,y,z,6,4)
    # colata sul dorso che lascia libero l'11
    k.loft('x1',[(.94,0,.4,.3,.14),(1.0,-.06,.4,.26,.15),(1.06,-.1,.42,.16,.11)],10,.17)
    for x,h in((-.25,.3),(-.17,.16),(.2,.14),(.27,.22)):drip(k,'x1',x,.95,.55,.045,h)
    k.on('sac')# sacca luminosa: tre misure messe dal gioco
    k.lathe('x1',[(.075,-.03),(.09,.02),(.07,.05)],0,-.0,0,8,axis='y',cap=False);k.ball('glowS',.1,.12,.1,0,.1,0,9,6)
    for i in range(4):a=i*pi/2+.5;k.tube('x3',[(C(a)*.09,0,S(a)*.09),(C(a)*.108,.1,S(a)*.108),(C(a)*.06,.2,S(a)*.06)],.012,4)
    k.on('bud');k.tube('x3',[(0,-.05,0),(.03,.06,.01),(0,.18,0)],.026,6);k.ball('x4',.06,.06,.06,0,.2,0,7,4);k.ball('glowA',.045,.045,.045,0,.25,0,7,4)
    k.on('pet');n=len(k.parts);k.loft('x4',[(0,0,0,.025,.016),(.09,0,.03,.085,.02),(.19,0,.05,.07,.016),(.27,0,.03,.006,.006)],7,.3)
    k.on('leaf');k.loft('x2',[(0,0,0,.015,.015),(.12,.04,0,.07,.016),(.26,.1,0,.055,.014),(.38,.17,0,.005,.005)],7,.3)
    k.on('hd')# cappello molle che cola sopra il sopracciglio, metallo ancora in vista a destra
    k.loft('x1',[(.36,-.05,.02,.34,.33),(.44,-.05,.03,.32,.3),(.52,-.07,.05,.23,.2),(.56,-.08,.06,.1,.09)],12,.17)
    for x,h in((-.3,.2),(-.2,.1),(-.05,.07),(.16,.09),(.25,.14)):drip(k,'x1',x,.4,-.31,.045,h)
    for z,h in((-.15,.22),(.02,.3),(.18,.18)):drip(k,'x1',-.35,.4,z,.05,h)
    for x,z,h in((-.15,.34,.2),(.05,.34,.14),(.2,.33,.1)):drip(k,'x1',x,.38,z,.045,h)
    for x,z,r in((-.2,-.12,.04),(.08,.05,.05),(-.05,.2,.035)):k.ball('glowS',r,r*.8,r,x,.52,z,7,4)
    k.ball('x2',.09,.05,.09,.16,.47,.14,7,4);k.ball('x2',.06,.04,.06,-.02,.54,-.1,7,4)
    k.tube('x3',[(.24,.44,-.2),(.34,.34,-.1),(.35,.16,-.04),(.3,.02,.02)],.026,6);k.tube('x3',[(.2,.46,.14),(.34,.36,.2),(.34,.14,.22)],.022,6)
    return ['ant','gear']
# ---------------------------------------------------------------- MERIDIANA (da Deriva: celle solari nel buio, un'ultima luce)
def r_brace(k):
    under(k);k.off.update(sail=(.3,.98,.42),cell=(.45,1.2,.42),lamp=(0,1.12,.4))
    k.on('fen')
    k.prism('body',[(-.38,-.06),(-.42,.0),(-.16,.25),(.14,.26),(.32,.08),(.28,.03),(.11,.19),(-.13,.18)],.38,0,b=.014)
    k.prism('x1',[(-.33,.045),(-.355,.06),(-.17,.24),(-.13,.23)],.26,0,b=.004)
    for i in range(3):k.box('x3',.27,.012,.012,0,.09+i*.055,-.325+i*.058,0)
    k.prism('x1',[(.0,.262),(.0,.275),(.13,.272),(.13,.26)],.26,0,b=.003);k.box('x3',.012,.012,.13,0,.277,.065,0)
    for sd in(-1,1):k.prism('bodyD',[(-.38,-.1),(-.41,.0),(-.16,.23),(.14,.24),(.3,.07),(.22,-.06),(-.0,-.0)],.022,sd*.195,b=.008);k.prism('acc',[(-.37,.0),(-.16,.2),(.13,.21),(.13,.19),(-.14,.18),(-.34,-.02)],.012,sd*.21,b=.003)
    k.on('ch')
    for sd in(-1,1):
        # fianchi sfaccettati scuri, spezzati, con una crepa di luce fredda
        k.prism('body',[(-.4,.52),(-.42,.7),(-.28,.92),(.1,.88),(.16,.52)],.06,sd*.39,b=.02);k.prism('bodyD',[(.13,.52),(.08,.88),(.34,.95),(.46,.78),(.44,.52)],.05,sd*.38,b=.016)
        for a,b in(((.15,.54),(.09,.7)),((.09,.7),(.14,.76)),((.14,.76),(.08,.9))):k.beam('glowS',(sd*.415,a[1],a[0]),(sd*.415,b[1],b[0]),.014)
        k.prism('acc',[(-.38,.58),(-.385,.62),(.08,.62),(.08,.58)],.014,sd*.425,b=.003)
        # cerniere delle vele
        k.lathe('acc',[(.045,-.04),(.055,-.02),(.055,.1),(.035,.13)],sd*.3,.94,.42,8,axis='y')
    # pozzo della luce: base a gradini e gabbia a quattro archi
    k.lathe('body',[(.21,0),(.22,.03),(.17,.07),(.15,.1)],0,.92,.4,8,axis='y',rot=pi/8);k.lathe('acc',[(.165,.07),(.165,.09)],0,.92,.4,8,axis='y',rot=pi/8)
    for i in range(4):
        a=i*pi/2+pi/4;P=[(C(a)*r,y,.4+S(a)*r) for r,y in((.15,1.0),(.18,1.1),(.155,1.22),(.05,1.3))];k.tube('acc',P,.014,5)
    k.lathe('acc',[(.06,0),(.05,.03),(.0,.09)],0,1.29,.4,6,axis='y')
    k.on('lamp');k.ball('glowA',.085,.1,.085,0,0,0,9,6)
    k.on('sail')# vela destra (la sinistra gira di mezzo giro): asta, telaio a cinque celle, punta strappata
    k.beam('acc',(0,.0,0),(0,.02,0),.03);X=[.05,.52];Y=[(0,.02),(.12,.17),(.25,.33),(.38,.5),(.51,.67),(.62,.85)]
    for a,b in zip(Y,Y[1:]):k.beam('acc',(X[0]+a[0]*.12,a[0]-.02,0),(X[0]+b[0]*.12,b[0]-.02,0),.022);k.beam('body',(X[1]-a[0]*.3,a[1]-.0,0),(X[1]-b[0]*.3,b[1]-.0,0),.02)
    for a in Y:k.beam('acc',(X[0]+a[0]*.12,a[0]-.02,0),(X[1]-a[0]*.3,a[1],0),.016)
    k.beam('body',(0,.05,0),(X[0]+.07,.55,0),.03);k.beam('body',(0,.05,0),(.3,.06,0),.026)
    for i in range(5):
        a,b=Y[i],Y[i+1];g=.016;P=[(X[0]+a[0]*.12+g,a[0]-.02+g),(X[1]-a[0]*.3-g,a[1]+g*.6),(X[1]-b[0]*.3-g,b[1]-g),(X[0]+b[0]*.12+g,b[0]-.02-g)];k.fan('x1' if i%2 else 'x2',P,.014,0,0,0)
        for t in(.33,.66):k.beam('x3',(P[0][0]*(1-t)+P[1][0]*t,P[0][1]*(1-t)+P[1][1]*t,0),(P[3][0]*(1-t)+P[2][0]*t,P[3][1]*(1-t)+P[2][1]*t,0),.01,.02)
    for i in range(5):# le stesse celle, accese: una per tacca
        a,b=Y[i],Y[i+1];g=.022;k.off['c%d'%i]=(.3,.98,.42);k.on('c%d'%i);k.fan('glowA',[(X[0]+a[0]*.12+g,a[0]-.02+g),(X[1]-a[0]*.3-g,a[1]+g*.6),(X[1]-b[0]*.3-g,b[1]-g),(X[0]+b[0]*.12+g,b[0]-.02-g)],.03,0,0,0)
    k.on('hd')# casco scuro con lo gnomone: l'ago della meridiana, e il quadrante sulla fronte
    k.prism('body',[(-.42,.35),(-.4,.41),(-.2,.49),(.18,.49),(.35,.34),(.35,.12),(.31,.12),(.3,.32),(.16,.44),(-.2,.42)],.62,0,b=.014)
    for sd in(-1,1):k.prism('bodyD',[(-.4,.08),(-.42,.36),(-.1,.44),(.06,.3),(.02,.08)],.04,sd*.33,b=.014);k.prism('acc',[(-.37,.12),(-.38,.16),(-.02,.16),(-.02,.12)],.012,sd*.354,b=.003)
    k.fan('acc',[(0,0),(.34,0),(.31,.1),(.26,.135)],.03,0,.485,-.18,ry=-pi/2);k.fan('x3',[(.1,.02),(.3,.02),(.27,.09)],.034,0,.485,-.18,ry=-pi/2)
    for i in range(5):a=pi*(i+.5)/5;k.box('acc',.016,.012,.07,C(a)*.2,.497,-.02-S(a)*.13,0,ry=pi/2-a)
    return ['ant','gear']
# ---------------------------------------------------------------- VEGLIA (frammenti di Numen: anelli e occhi)
def r_velo(k):
    under(k);k.off.update(eye=(.6,.7,-.42),ra=(0,1.27,.4),rb=(0,1.27,.4),orb=(0,1.27,.4),lid=(0,1.27,.4),eyh=(0,1.3,-.3))
    k.on('fen')# petalo di pietra con bordo d'oro, conca per l'occhio
    k.loft('plate',[(-.38,0,.0,.1,.035),(-.28,0,.1,.18,.06),(-.1,0,.2,.205,.065),(.1,0,.21,.2,.065),(.26,0,.13,.17,.055),(.36,0,.04,.08,.03)],12,.17,axis='z')
    for sd in(-1,1):
        k.tube('acc',[(sd*.08,.01,-.38),(sd*.17,.1,-.29),(sd*.205,.2,-.1),(sd*.2,.21,.1),(sd*.17,.13,.26),(sd*.07,.045,.36)],.016,5)
        k.prism('plateD',[(-.3,-.1),(-.3,.06),(-.12,.18),(.14,.19),(.25,.08),(.2,-.08),(0,-.14)],.024,sd*.19,b=.01);k.disc('acc',(sd*.205,.02,-.02),(sd,0,0),.05,.012,10);k.disc('dark',(sd*.212,.02,-.02),(sd,0,0),.03,.01,8)
    k.ringd('acc',(0,.268,0),(0,1,0),.115,.016,12);k.disc('dark',(0,.262,0),(0,1,0),.11,.01,12)
    k.on('eye')# occhio incastonato: guarda verso l'alto (+y)
    k.lathe('x1',[(.1,0),(.085,.03),(.05,.05),(0,.055)],0,0,0,10,axis='y');k.lathe('glowA',[(.07,.03),(.058,.058),(0,.064)],0,0,0,10,axis='y');k.lathe('x4',[(.03,.062),(.026,.072),(0,.072)],0,0,0,6,axis='y')
    k.on('ch')
    for sd in(-1,1):
        k.loft('plate',[(-.38,sd*.35,.68,.05,.13),(-.2,sd*.385,.72,.06,.2),(.1,sd*.39,.74,.06,.21),(.34,sd*.37,.74,.06,.18),(.48,sd*.3,.72,.04,.1)],10,.17,axis='z');k.tube('acc',[(sd*.4,.62,-.36),(sd*.452,.66,-.1),(sd*.452,.66,.14),(sd*.41,.64,.4)],.013,5);k.tube('acc',[(sd*.39,.82,-.3),(sd*.43,.88,-.05),(sd*.42,.9,.2)],.013,5)
        for i in range(3):k.disc('acc',(sd*.452,.76,-.12+i*.13),(sd,.1,0),.026,.01,8)
    # piedistallo degli anelli: calice di pietra e oro
    k.lathe('plate',[(.24,0),(.25,.03),(.16,.07),(.09,.12),(.08,.17)],0,.92,.4,10,axis='y');k.lathe('acc',[(.17,.06),(.175,.075),(.16,.09)],0,.92,.4,10,axis='y')
    for sd in(-1,1):k.tube('acc',[(sd*.08,1.02,.4),(sd*.24,1.06,.4),(sd*.345,1.18,.4),(sd*.36,1.27,.4)],.022,6);k.lathe('acc',[(0,-.04),(.035,0),(0,.04)],sd*.365,1.28,.4,7,axis='x')
    def ring(R,r,n,eyes):
        k.lathe('plate',[(R-r,-r*.7),(R,-r*.9),(R+r,-r*.6),(R+r,r*.6),(R,r*.9),(R-r,r*.7),(R-r,-r*.7)],0,0,0,n,axis='z',cap=False);k.lathe('acc',[(R+r*.9,-.012),(R+r*1.25,0),(R+r*.9,.012)],0,0,0,n,axis='z',cap=False)
        for i in range(eyes):
            a=i*2*pi/eyes
            for s in(-1,1):k.disc('dark',(C(a)*R,S(a)*R,s*r*.86),(0,0,s),r*.72,.01,8);k.disc('glowA',(C(a)*R,S(a)*R,s*r*.98),(0,0,s),r*.42,.008,7)
    k.on('ra');ring(.3,.035,20,6)
    k.on('rb');ring(.215,.028,18,5)
    k.on('orb')# l'occhio al centro, guarda verso +z
    k.ball('x1',.115,.115,.115,0,0,0,12,8);k.disc('glowA',(0,0,.1),(0,0,1),.066,.016,12);k.disc('glowW',(0,0,.112),(0,0,1),.045,.008,10);k.disc('x4',(0,0,.118),(0,0,1),.024,.01,8)
    k.on('lid')# mezza palpebra di pietra: il gioco ne usa due e le chiude
    k.ball('plateD',.128,.128,.128,0,0,0,12,5,top=0)
    k.on('hd')
    k.loft('plate',[(-.36,0,.4,.3,.04),(-.2,0,.42,.325,.075),(.1,0,.41,.32,.1),(.3,0,.32,.28,.12),(.37,0,.24,.18,.12)],12,.17,axis='z',p=2.6)
    k.tube('acc',[(-.31,.37,-.36),(-.16,.425,-.4),(0,.45,-.41),(.16,.425,-.4),(.31,.37,-.36)],.018,5);k.tube('acc',[(0,.46,-.38),(0,.505,-.18),(0,.52,.1),(0,.45,.3),(0,.32,.38)],.016,5)
    for sd in(-1,1):
        k.loft('plate',[(-.36,sd*.32,.22,.03,.1),(-.2,sd*.34,.24,.035,.16),(.04,sd*.34,.25,.035,.15),(.16,sd*.325,.24,.02,.07)],9,.17,axis='z');k.ringd('acc',(sd*.37,.24,-.08),(sd,0,0),.075,.013,10);k.disc('dark',(sd*.372,.24,-.08),(sd,0,0),.068,.008,10);k.disc('glowA',(sd*.378,.24,-.08),(sd,0,0),.035,.01,8)
    k.on('eyh');k.lathe('acc',[(.075,0),(.085,.012),(.07,.022)],0,0,0,10,axis='y');k.lathe('x1',[(.066,.01),(.05,.032),(0,.045)],0,0,0,10,axis='y');k.lathe('glowA',[(.034,.036),(.0,.05)],0,0,0,8,axis='y');k.lathe('x4',[(.014,.046),(0,.056)],0,0,0,6,axis='y')
    return ['ant','gear']
M=dict(base=r_base,rottame=r_rottame,brina=r_brina,corteccia=r_corteccia,brace=r_brace,velo=r_velo)
if __name__=='__main__':
    D=os.path.dirname(os.path.abspath(__file__));cache=os.path.join(D,'rover.json');old=json.load(open(cache)) if os.path.exists(cache) else {};want=sys.argv[1:]
    for n,fn in M.items():
        if want and n not in want and n in old:continue
        k=start(n);hide=fn(k);k.done(dist=.42,rays=72,ground=False);k.out={g:v for g,v in k.out.items() if g[0]!='_'}
        k.P={**PAL,'glowA':0};o={}
        for g,(P,A,Mt,I) in k.out.items():
            B=bytearray()
            def vi(v):
                v=(v<<1)^(v>>31)
                while v>127:B.append(v&127|128);v>>=7
                B.append(v)
            vi(len(P));vi(len(I))
            for ax in range(3):
                q=0
                for c in P:v=int(round(c[ax]*1000));vi(v-q);q=v
            for a,m in zip(A,Mt):B.append(int(max(0,min(1,a))*15)*16+m)
            q=0
            for v in I:vi(v-q);q=v
            o[g]=base64.b64encode(bytes(B)).decode()
        old[n]=o;print(n,k.tri(),'tri',{g:len(v[3])//3 for g,v in k.out.items()},sum(len(v) for v in o.values())//1024,'KB')
    old={n:old[n] for n in M};json.dump(old,open(cache,'w'));s=json.dumps(old,separators=(',',':'));print(len(s)//1024,'KB in tutto')
    open(os.path.join(D,'..','..','src','src_rover_m.js'),'w').write("//@@DATA\n/* ROVER 11 E ARMATURE, fatti in Blender (tools/blender/rover.py: non modificare a mano) */\nconst RVM="+s+";\n//@@CODE\n")

# modelli delle armi: python3 tools/blender/armi.py  -> src/src_models.js (serve: pip install bpy)
import sys,os,math,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
def blaster():
    k=Kit('blaster');k.off={'barrel':(0,.02,-.45)};k.on('base')
    # cassa: profilo a cuneo, guance laterali incassate, coperchio con feritoie
    k.prism('body',[(.56,-.13),(.56,.1),(.44,.21),(-.2,.21),(-.44,.1),(-.44,-.13),(-.3,-.21),(.42,-.21)],.44,0,b=.025)
    for sd in(-1,1):
        k.prism('plate',[(.45,-.08),(.45,.08),(.35,.15),(-.1,.15),(-.3,.05),(-.3,-.08),(-.22,-.14),(.36,-.14)],.05,sd*.235,b=.014)
        k.prism('dark',[(.3,-.05),(.3,.05),(.24,.09),(-.02,.09),(-.12,.03),(-.12,-.05)],.02,sd*.262,b=.006)
        for i in range(3):k.box('body',.022,.03,.13,sd*.268,-.02+.0,.2-i*.115,.006,rx=.5)
        for z,y in((.39,.06),(-.24,-.06),(.32,-.11)):k.bolt(sd*.26,y,z)
    k.box('plate',.3,.05,.6,0,.225,.1,.015)
    for i in range(4):k.box('dark',.2,.02,.055,0,.252,.31-i*.125,.006)
    # cella d'energia dietro
    k.lathe('metal',[(.1,.0),(.15,.02),(.15,.08),(.12,.1)],0,-.01,.55,8,rot=math.pi/8);k.lathe('glow',[(.085,0),(.085,.115),(.05,.13)],0,-.01,.56,8,rot=math.pi/8)
    # impugnatura e culla
    k.prism('body',[(.1,-.2),(-.36,-.2),(-.28,-.31),(.02,-.31)],.26,0,b=.02)
    # collare da cui esce la canna
    k.lathe('dark',[(.17,.06),(.185,.0),(.185,-.07),(.15,-.1)],0,.02,-.42,8,rot=math.pi/8)
    k.box('acc',.1,.055,.05,0,.2,-.36,.012)
    # canna (gruppo a parte: rincula). Origine nel collare
    k.on('barrel')
    k.bore('metal',.062,.04,.86,0,0,-.02,8,rot=math.pi/8,deep=.5)
    k.lathe('body',[(.1,0),(.125,-.03),(.125,-.4),(.1,-.45)],0,0,-.04,8,rot=math.pi/8)
    for i in range(3):
        for sd in(-1,1):k.box('dark',.03,.045,.075,sd*.116,0,-.13-i*.11,.008)
        k.box('dark',.045,.03,.075,0,.116,-.13-i*.11,.008)
    k.torus('glow',.088,.02,0,0,-.53,10);k.torus('dark',.09,.022,0,0,-.585,10)
    k.bore('dark',.1,.052,.2,0,0,-.7,8,rot=math.pi/8,deep=.7)
    for sd in(-1,1):k.box('metal',.03,.06,.07,sd*.092,0,-.79,.008)
    # livelli
    k.on('base',2)
    for sd in(-1,1):k.prism('acc',[(.44,.115),(.36,.185),(-.12,.185),(-.12,.165),(.34,.165),(.42,.1)],.02,sd*.262,b=.004)
    k.on('base',3)
    for i in range(3):k.box('metal',.4,.12,.025,0,.23,.42+i*.05,.008,rx=-.25)
    k.on('base',4)
    k.box('dark',.07,.05,.2,0,.275,-.02,.01);k.lathe('dark',[(.1,0),(.1,.03),(.07,.05)],0,.27,-.02,8,axis='y');k.lathe('glow',[(0,-.02),(.062,.05),(.03,.15),(0,.2)],0,.31,-.02,6,axis='y')
    k.on('base',5)
    k.prism('dark',[(-.4,.13),(-.62,.08),(-.62,-.06),(-.4,-.13)],.42,0,b=.02);k.box('acc',.46,.03,.05,0,.1,-.5,.008)
    k.on('barrel',6)
    for z in(-.22,-.36):k.torus('glow',.134,.016,0,0,z,10)
    k.on('base',7)
    for sd in(-1,1):
        k.prism('plate',[(.3,-.12),(.42,.02),(.3,.17),(-.26,.17),(-.44,.04),(-.36,-.12)],.045,sd*.315,b=.014,rz=-sd*.06);k.box('acc',.02,.03,.36,sd*.345,.05,-.0,.006)
        for z in(-.26,.28):k.bolt(sd*.335,.0,z,.026)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):k.box('glow',.02,.075,.03,sd*.343,-.045,.18-i*.08,.004)
    k.on('barrel',9)
    k.lathe('metal',[(.1,0),(.135,-.03),(.15,-.13),(.12,-.13),(.105,-.05)],0,0,-.8,8,rot=math.pi/8)
    for i in range(4):a=i*math.pi/2+math.pi/4;k.box('acc',.03,.03,.14,math.cos(a)*.14,math.sin(a)*.14,-.87,.006)
    k.on('base',10)
    k.prism('gold',[(.44,.24),(.52,.44),(.34,.33),(.1,.29),(-.16,.28),(-.16,.25)],.03,0,b=.008)
    for sd in(-1,1):k.prism('gold',[(.46,.2),(.4,.235),(-.2,.235),(-.42,.13),(-.42,.11),(-.2,.21),(.38,.21)],.018,sd*.225,b=.004)
    return k.bake()
def fulmine():
    k=Kit('fulmine');k.off={'cap':(0,.32,.12),'front':(0,.03,-.45)};k.on('base')
    # corpo: due gusci attorno a un nucleo di bobine, isolatori di ceramica, condensatore di vetro sopra
    k.prism('body',[(.55,-.1),(.55,.08),(.42,.16),(-.18,.16),(-.42,.06),(-.42,-.1),(-.3,-.2),(.42,-.2)],.4,0,b=.025)
    for sd in(-1,1):
        k.prism('plate',[(.5,-.12),(.52,.1),(.36,.19),(.06,.19),(.0,.1),(.0,-.12),(.08,-.2),(.42,-.2)],.06,sd*.23,b=.016)
        for i in range(5):k.box('dark',.05,.27,.03,sd*.225,-.0,-.06-i*.07,.008)
        k.box('glow',.02,.03,.3,sd*.24,-.02,-.2,.006)
        for z,y in((.43,.05),(.1,-.12),(.42,-.13)):k.bolt(sd*.258,y,z)
        k.box('acc',.02,.035,.26,sd*.262,.05,.25,.006)
    for z in(-.12,.36):
        k.lathe('dark',[(.13,-.03),(.13,.03)],0,.32,z,10,rot=.3);k.box('dark',.1,.12,.07,0,.2,z,.015);k.lathe('metal',[(.1,-.045),(.1,.045)],0,.32,z,10,rot=.3)
    k.lathe('dark',[(.03,-.2),(.03,.2)],0,.32,.12,6)
    k.tube('acc',[(.0,.32,.4),(.14,.26,.52),(.2,.08,.6),(.12,-.06,.55)],.022);k.tube('acc',[(.0,.32,-.16),(-.1,.24,-.28),(-.1,.1,-.4)],.022)
    k.on('cap');k.lathe('glow',[(.05,-.2),(.095,-.17),(.095,.17),(.05,.2)],0,0,0,8)
    k.on('front')
    # collo con isolatori a gonna: tre piatti di ceramica
    k.lathe('dark',[(.17,.05),(.19,.0),(.16,-.06)],0,0,0,10)
    for i in range(3):k.lathe('cer',[(.09,0),(.185-i*.018,-.035),(.175-i*.018,-.06),(.085,-.07)],0,0,-.06-i*.085,10)
    k.lathe('metal',[(.07,-.05),(.07,-.42),(.05,-.46)],0,0,0,8)
    k.torus('glow',.105,.024,0,0,-.36,10);k.torus('metal',.13,.022,0,0,-.41,10);k.torus('glow',.095,.02,0,0,-.455,10)
    # corna: due bracci che si aprono e tornano verso la punta
    def horn(ax,ay):
        P=[(.06,-.34),(.16,-.44),(.21,-.6),(.19,-.78),(.125,-.92)]
        k.tube('metal',[(ax*a if ax else 0,ay*a if ay else 0,z) for a,z in P],.032,5)
        k.tube('dark',[(ax*a if ax else 0,ay*a if ay else 0,z) for a,z in((.175,-.48),(.21,-.6),(.2,-.7))],.045,6)
        k.lathe('cer',[(0,.05),(.045,.035),(.06,0),(.045,-.035),(0,-.05)],ax*.12,ay*.12,-.95,8);k.lathe('glow',[(0,.03),(.03,.0),(0,-.09)],ax*.105,ay*.105,-1.0,6)
    horn(-1,0);horn(1,0)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.02,.16,.03,sd*.262,-.02,.46,.006)
    k.on('base',3)
    for i in range(3):k.box('metal',.36,.13,.025,0,.12,.56+i*.05,.008,rx=-.2)
    k.on('base',4)
    k.box('dark',.06,.14,.05,.19,.23,.02,.01);k.lathe('metal',[(.075,.02),(.085,-.01),(.085,-.05),(.07,-.06)],.19,.33,.04,10);k.lathe('glow',[(.06,0),(.03,-.015)],.19,.33,-.02,10)
    k.on('front',5);horn(0,-1);horn(0,1)
    k.on('front',6);k.torus('glow',.2,.018,0,0,-.13,12);k.torus('glow',.18,.018,0,0,-.22,12)
    k.on('base',7)
    for sd in(-1,1):
        k.prism('plate',[(.32,-.14),(.46,.02),(.32,.2),(.02,.2),(-.3,.1),(-.36,-.02),(-.26,-.14)],.045,sd*.31,b=.014,rz=-sd*.08);k.box('glow',.02,.03,.3,sd*.342,.05,.08,.006)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):k.lathe('cer',[(.03,0),(.055,.02),(.05,.045),(.028,.055)],sd*.15,.19+i*.055,-.26,8,axis='y')
        k.lathe('glow',[(0,-.045),(.045,0),(0,.045)],sd*.15,.4,-.26,6,axis='y')
    k.on('front',9)
    for i in range(6):a=i*math.pi/3;k.box('metal',.035,.035,.22,math.cos(a)*.21,math.sin(a)*.21,-.12,.008)
    k.torus('metal',.215,.02,0,0,-.02,12)
    k.on('base',10)
    # bobina in cima: dischi a gradini e sfera
    k.lathe('dark',[(.09,-.02),(.09,.03)],0,.41,.12,8,axis='y')
    for i,(r,m) in enumerate(((.135,'metal'),(.11,'gold'),(.085,'metal'))):k.lathe(m,[(r*.8,0),(r,.012),(r,.035),(r*.8,.047)],0,.44+i*.062,.12,10,axis='y');k.lathe('dark',[(r*.5,0),(r*.5,.02)],0,.485+i*.062,.12,8,axis='y')
    k.lathe('glow',[(0,-.085),(.06,-.06),(.085,0),(.06,.06),(0,.085)],0,.71,.12,8,axis='y')
    for sd in(-1,1):k.prism('gold',[(.5,.12),(.38,.21),(.04,.21),(.0,.19),(.36,.19),(.47,.1)],.02,sd*.265,b=.004)
    return k.bake()
def piv(bm,a,px=0,pz=0,axis='Y'):
    """ruota un pezzo gia' fatto attorno a un perno"""
    bm.transform(Matrix.Translation((px,0,pz))@Matrix.Rotation(a,4,axis)@Matrix.Translation((-px,0,-pz)));return bm
def gatling():
    k=Kit('gatling');k.ls=.24;k.off={'spin':(0,.02,-.4)};k.on('base')
    # castello: cassa corta e larga, guance avvitate, motore dietro
    k.prism('body',[(.42,-.17),(.46,.02),(.36,.2),(-.2,.22),(-.36,.12),(-.36,-.14),(-.24,-.23),(.34,-.23)],.5,0,b=.028)
    for sd in(-1,1):
        k.prism('plate',[(.34,-.1),(.36,.04),(.27,.14),(-.12,.15),(-.24,.06),(-.24,-.08),(-.16,-.15),(.27,-.15)],.05,sd*.262,b=.014)
        for z,y in((.28,.04),(-.16,.05),(.24,-.1),(-.13,-.1)):k.bolt(sd*.288,y,z,.024)
    k.lathe('dark',[(.2,-.02),(.2,.05),(.17,.08)],0,0,.44,10);k.lathe('metal',[(.15,0),(.15,.1),(.12,.13)],0,0,.5,10)
    for i in range(6):a=i*math.pi/3+.26;k.box('dark',.03,.03,.1,math.cos(a)*.15,math.sin(a)*.15,.56,.008)
    # dorso
    k.prism('plate',[(.28,.2),(.2,.29),(-.1,.29),(-.18,.21)],.2,0,b=.016)
    # tamburo dei colpi sul fianco, con nervature, e nastro che entra
    k.lathe('dark',[(.21,-.1),(.235,-.08),(.235,.08),(.21,.1)],-.43,-.08,.08,12,axis='x')
    for i in range(8):a=i*math.pi/4;k.box('acc',.21,.03,.05,-.43,-.08+math.sin(a)*.238,.08+math.cos(a)*.238,.008,rx=-a)
    k.lathe('metal',[(.09,-.13),(.09,-.1)],-.43,-.08,.08,8,axis='x')
    for i in range(5):k.box('gold',.13,.028,.045,-.33+i*.012,.12+i*.018-.02*(i>3),.02-i*.03,.006,rz=.3)
    k.prism('dark',[(.1,.04),(.1,.2),(-.14,.2),(-.14,.04)],.1,-.3,b=.014)
    # collare
    k.lathe('dark',[(.21,.05),(.235,.0),(.235,-.08),(.2,-.11)],0,.02,-.32,12);k.torus('metal',.215,.022,0,.02,-.41,12)
    # canne (girano)
    k.on('spin')
    for i in range(6):
        a=i*math.pi/3;k.bore('metal',.045,.028,1.0,math.cos(a)*.122,math.sin(a)*.122,0,7,rot=a,deep=.35)
    k.lathe('dark',[(.055,.02),(.055,-.9)],0,0,0,6);k.lathe('glow',[(.068,-.3),(.068,-.56)],0,0,0,6)
    for z,r in((-.16,.19),(-.62,.185),(-.88,.18)):
        k.lathe('dark',[(r-.02,0),(r,-.012),(r,-.05),(r-.02,-.062)],0,0,z,12)
    # livelli
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.02,.03,.36,sd*.29,.1,.06,.006)
    k.on('base',3)
    for i in range(4):k.box('metal',.42,.1,.02,0,.24,.36-i*.05,.006,rx=-.3)
    k.on('base',4)
    k.box('dark',.05,.06,.16,.17,.27,.02,.01);k.torus('acc',.055,.012,.17,.35,-.05,8);k.box('glow',.012,.05,.012,.17,.35,-.05,.002)
    k.on('base',5)
    k.lathe('dark',[(.19,-.09),(.21,-.07),(.21,.07),(.19,.09)],.42,-.08,.08,12,axis='x')
    for i in range(8):a=i*math.pi/4;k.box('acc',.19,.03,.045,.42,-.08+math.sin(a)*.213,.08+math.cos(a)*.213,.008,rx=-a)
    k.lathe('metal',[(.08,.1),(.08,.13)],.42,-.08,.08,8,axis='x')
    k.on('spin',6);k.torus('glow',.195,.016,0,0,-.4,14);k.torus('glow',.19,.014,0,0,-.75,14)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(-.2,-.2),(-.18,.24),(-.42,.2),(-.62,.12),(-.62,-.02),(-.4,-.16)],.035,sd*.27,b=.012,rz=-sd*.1);k.bolt(sd*.3,.05,-.42,.026)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(4):k.box('glow',.02,.025,.05,sd*.292,-.02,.24-i*.09,.004)
    k.on('spin',9)
    k.lathe('metal',[(.15,.02),(.2,-.02),(.215,-.12),(.19,-.12),(.16,-.03)],0,0,-.94,12)
    for i in range(6):a=i*math.pi/3+math.pi/6;k.box('acc',.035,.035,.13,math.cos(a)*.2,math.sin(a)*.2,-.99,.008)
    k.on('base',10)
    k.prism('gold',[(.4,.36),(.54,.56),(.32,.46),(.05,.42),(-.16,.42),(-.16,.385),(.2,.39)],.03,0,b=.008)
    for sd in(-1,1):k.lathe('gold',[(.245,-.015),(.245,.015)],sd*.43,-.08,.08,12,axis='x')
    return k.bake()
def perforante():
    k=Kit('perforante');k.ls=.24;k.off={'barrel':(0,.04,-.4)};k.on('base')
    # emettitore lungo e stretto: cella dietro, cassa a losanga, condensatori in fila
    k.prism('body',[(.5,-.1),(.5,.1),(.36,.19),(-.3,.19),(-.46,.1),(-.46,-.1),(-.32,-.18),(.38,-.18)],.32,0,b=.025)
    # cella che alimenta il raggio, dietro: vetro acceso fra tre anelli
    k.lathe('glow',[(.07,.48),(.1,.52),(.1,.82),(.06,.88)],0,0,0,8)
    for z in(.52,.67,.82):k.lathe('dark',[(.105,-.02),(.14,-.012),(.14,.012),(.105,.02)],0,0,z,8,rot=math.pi/8)
    for sd in(-1,1):
        k.prism('plate',[(.4,-.06),(.4,.08),(.3,.14),(-.2,.14),(-.34,.06),(-.34,-.06),(-.24,-.12),(.32,-.12)],.045,sd*.178,b=.012)
        for i in range(4):k.lathe('metal',[(.05,0),(.05,.03),(.035,.04)] if sd>0 else [(.035,-.04),(.05,-.03),(.05,0)],sd*.2,0,.24-i*.14,8,axis='x');k.lathe('glow',[(.028,.03),(.028,.055)] if sd>0 else [(.028,-.055),(.028,-.03)],sd*.2,0,.24-i*.14,6,axis='x')
    k.box('dark',.14,.04,.62,0,.21,.0,.01)
    for i in range(6):k.box('metal',.17,.016,.04,0,.235,.26-i*.1,.004)
    k.lathe('dark',[(.15,.05),(.17,0),(.17,-.06),(.13,-.1)],0,.04,-.42,4,rot=math.pi/4)
    # rotaie: due travi lunghe col filo di luce in mezzo (rinculano)
    k.on('barrel')
    for sd in(-1,1):
        k.prism('metal',[(0,-.055),(0,.055),(-1.22,.045),(-1.34,.0),(-1.22,-.045)],.05,sd*.085,b=.01)
        k.prism('body',[(-.04,-.085),(-.04,.085),(-.5,.08),(-.62,.0),(-.5,-.08)],.05,sd*.125,b=.012)
        for i in range(3):k.box('dark',.02,.07,.05,sd*.155,0,-.14-i*.13,.006)
    k.lathe('glow',[(.02,0),(.03,-1.1),(.012,-1.36),(0,-1.5)],0,0,0,6)
    for z in(-.68,-.9,-1.12):k.prism('dark',[(.035,-.1),(.035,.1),(-.035,.1),(-.035,-.1)],.27,0,0,z,b=.014);k.box('acc',.1,.02,.05,0,.108,z,.004)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.016,.024,.5,sd*.204,.11,.03,.004)
    k.on('base',3)
    for i in range(3):k.box('metal',.3,.09,.022,0,.2,.42+i*.05,.006,rx=-.3)
    k.on('base',4)
    # ago di cristallo in alto
    k.box('dark',.05,.08,.08,0,.27,.16,.01);k.box('dark',.05,.08,.08,0,.27,-.14,.01);k.lathe('glow',[(.03,.24),(.045,.2),(.045,-.2),(0,-.34)],0,.33,0,6);k.lathe('glow',[(.046,0),(.03,-.012)],0,.35,-.285,8);k.lathe('dark',[(.03,0),(.03,.05)],0,.41,.0,6,axis='y')
    k.on('barrel',5)
    for y in(-.12,.12):k.prism('metal',[(-.1,-.02),(-.1,.02),(-1.0,.018),(-1.08,0),(-1.0,-.018)],.05,0,y,0,b=.008)
    k.on('barrel',6)
    for z in(-.68,-.9,-1.12):k.box('glow',.29,.02,.02,0,0,z,.002)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.44,-.14),(.52,.0),(.42,.17),(.1,.2),(-.1,.12),(-.08,-.1),(.1,-.17)],.04,sd*.235,b=.012,rz=-sd*.1);k.bolt(sd*.262,.03,.36,.024)
    k.on('base',8)
    for sd in(-1,1):k.box('glow',.016,.02,.26,sd*.262,.07,.2,.004)
    k.on('barrel',9)
    for sd in(-1,1):k.prism('acc',[(-1.12,-.075),(-1.12,.075),(-1.3,.06),(-1.5,.0),(-1.3,-.06)],.035,sd*.125,b=.008)
    k.on('base',10)
    k.prism('gold',[(.5,.2),(.62,.4),(.42,.3),(.3,.24),(.3,.2)],.03,0,b=.006)
    for sd in(-1,1):k.prism('gold',[(.48,.12),(.36,.21),(-.3,.21),(-.46,.12),(-.46,.1),(-.3,.19),(.35,.19)],.018,sd*.165,b=.004)
    return k.bake()
def ventaglio():
    k=Kit('ventaglio');k.ls=.24;k.off={'barrel':(0,.03,-.3)};k.on('base')
    # tromboncino: cassa bassa e larga, spalle spioventi, cilindro dei colpi in vista
    k.prism('body',[(.44,-.14),(.46,.06),(.34,.16),(-.16,.18),(-.34,.08),(-.34,-.12),(-.22,-.2),(.36,-.2)],.54,0,b=.03)
    k.prism('dark',[(.49,-.1),(.49,.06),(.44,.09),(.44,-.13)],.4,0,b=.014)
    for sd in(-1,1):k.lathe('metal',[(.07,0),(.07,.05),(.05,.07)],sd*.11,-.02,.47,8);k.lathe('glow',[(.035,0),(.035,.08)],sd*.11,-.02,.47,6)
    for sd in(-1,1):
        k.prism('plate',[(.36,-.1),(.38,.05),(.28,.13),(-.08,.14),(-.24,.05),(-.24,-.08),(-.14,-.15),(.28,-.15)],.05,sd*.282,b=.014)
        for z,y in((.28,.03),(-.14,.03)):k.bolt(sd*.308,y,z,.026)
        k.prism('acc',[(.26,.17),(.2,.23),(-.08,.24),(-.2,.17)],.09,sd*.19,b=.012)
    # tamburo a rivoltella in alto
    k.lathe('metal',[(.15,-.17),(.17,-.15),(.17,.15),(.15,.17)],0,.2,.1,8,rot=math.pi/8)
    for i in range(8):a=i*math.pi/4;k.lathe('gold',[(.032,-.185),(.032,.185)],math.cos(a)*.112,.2+math.sin(a)*.112,.1,6)
    k.prism('dark',[(.34,.1),(.34,.26),(.29,.4),(.24,.4),(.22,.1)],.12,0,b=.014);k.prism('dark',[(-.08,.1),(-.08,.36),(-.16,.34),(-.2,.1)],.16,0,b=.014)
    k.on('barrel')
    piv(k.prism('dark',[(.06,-.11),(.06,.11),(-.12,.1),(-.12,-.1)],.52,0,b=.02),0)
    def can(a,r=.062):
        for bm in(k.bore('metal',r,r*.66,.62,0,0,0,8,rot=math.pi/8,deep=.45),k.lathe('dark',[(r*1.32,0),(r*1.32,-.09)],0,0,-.14,8,rot=math.pi/8),k.lathe('acc',[(r*1.1,0),(r*1.36,-.02),(r*1.36,-.09),(r*1.1,-.1)],0,0,-.5,8,rot=math.pi/8)):piv(bm,a,0,.5)
    for i in(-2,-1,0,1,2):can(-i*.185)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.018,.03,.4,sd*.312,-.08,.08,.006)
    k.on('base',3)
    for i in range(3):k.box('metal',.44,.09,.022,0,.15,.4+i*.05,.006,rx=-.25)
    k.on('base',4)
    k.lathe('glow',[(.16,-.022),(.182,-.012),(.182,.012),(.16,.022)],0,.2,.1,8,rot=math.pi/8)
    k.on('barrel',5)
    for i in(-3,3):can(-i*.185,.055)
    k.on('barrel',6)
    for i in(-2,-1,0,1,2):piv(k.torus('glow',.07,.014,0,0,-.4,8),-i*.185,0,.5)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.3,-.12),(.42,.06),(.26,.24),(-.12,.24),(-.34,.1),(-.3,-.08)],.045,sd*.35,b=.014,rz=-sd*.18);k.bolt(sd*.39,.07,.04,.028)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):k.box('glow',.02,.022,.06,sd*.382,.0,.2-i*.11,.004)
    k.on('barrel',9)
    for sd in(-1,1):piv(k.prism('metal',[(-.05,-.1),(-.05,.13),(-.4,.1),(-.52,.0),(-.4,-.08)],.035,sd*.1,b=.01),-sd*.56,0,.5)
    k.on('base',10)
    for i in range(5):a=(i-2)*.42;bm=k.prism('gold',[(.3,.3),(.34,.3),(.36,.62),(.33,.66)],.05,0,b=.006);bm.transform(Matrix.Translation((0,.26,0))@Matrix.Rotation(-a,4,'Z')@Matrix.Translation((0,-.26,0)))
    k.lathe('gold',[(.176,-.02),(.176,.02)],0,.2,.1,8,rot=math.pi/8)
    return k.bake()
def aculei():
    k=Kit('aculei');k.ls=.24;k.off={'barrel':(0,.0,-.4)};k.on('base')
    def quill(x,y,z,rx,rz,l=.3,r=.024,m='cer'):
        bm=k.lathe(m,[(0,-.02),(r,.0),(r*.8,l*.55),(0,l)],0,0,0,5,axis='y',sub=.3);bm.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z'))
        if m=='cer':bm=k.lathe('dark',[(r*1.5,-.01),(r*1.4,.045)],0,0,0,5,axis='y',sub=.3);bm.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z'))
    # schiena a gobba da istrice, muso stretto
    k.prism('body',[(.5,-.12),(.54,.04),(.42,.2),(.16,.27),(-.16,.2),(-.42,.06),(-.42,-.1),(-.28,-.19),(.4,-.19)],.42,0,b=.032)
    for sd in(-1,1):
        k.prism('plate',[(.42,-.08),(.44,.03),(.33,.12),(.1,.16),(-.14,.12),(-.3,.03),(-.3,-.07),(-.2,-.13),(.34,-.13)],.05,sd*.222,b=.014)
        k.lathe('dark',[(.11,-.03),(.11,.03)],sd*.24,-.01,.12,10,axis='x');k.lathe('glow',[(.075,0),(.075,.04)] if sd>0 else [(.075,-.04),(.075,0)],sd*.24,-.01,.12,8,axis='x')
        for i in range(3):k.box('dark',.02,.03,.1,sd*.252,-.0,-.08-i*.08,.006,rx=.4)
        k.bolt(sd*.25,.02,.36,.024)
    for r in range(3):
        for i in range(3-(r%2)):
            x=(i-(2-(r%2))/2)*.14;quill(x,.2-.02*r+.05*(r==1),.34-r*.17,.75,-x*2.2,.3-.03*r)
    # caricatore a lisca: aculei di riserva affiancati
    k.prism('dark',[(-.02,-.18),(-.26,-.18),(-.3,-.44),(-.08,-.44)],.13,0,b=.016)
    for i in range(4):k.box('cer',.15,.016,.17,0,-.23-i*.055,-.15-i*.01,.004)
    k.lathe('dark',[(.16,.05),(.17,.0),(.16,-.07),(.12,-.1)],0,0,-.4,8,rot=math.pi/8)
    # muso: canna piatta a fessura fra due mascelle, con aculei pronti
    k.on('barrel')
    for sd in(-1,1):
        k.prism('metal',[(0,-.07),(0,.07),(-.62,.05),(-.74,.0),(-.62,-.05)],.045,sd*.1,b=.012)
        for i in range(4):k.box('dark',.02,.05,.04,sd*.128,0,-.1-i*.12,.006)
    k.box('dark',.17,.035,.56,0,.055,-.3,.01);k.box('dark',.17,.035,.56,0,-.055,-.3,.01)
    for x in(-.05,.05):k.lathe('cer',[(.02,0),(.02,-.3),(0,-.42)],x,0,-.4,5,sub=.3)
    k.box('glow',.1,.016,.4,0,.08,-.26,.004)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.018,.026,.34,sd*.252,.09,.02,.004)
    k.on('base',3)
    for sd in(-1,1):quill(sd*.17,.14,.4,1.0,-sd*.7,.26);quill(sd*.18,.15,.22,.9,-sd*.7,.24)
    k.on('base',4)
    k.lathe('glow',[(0,-.05),(.05,0),(0,.05)],0,.24,-.26,6)
    k.on('barrel',5)
    for sd in(-1,1):
        k.prism('metal',[(-.02,-.05),(-.02,.05),(-.5,.035),(-.6,.0),(-.5,-.035)],.04,sd*.19,b=.01);k.lathe('cer',[(.02,0),(.02,-.24),(0,-.36)],sd*.15,0,-.34,5,sub=.3)
    k.on('base',6)
    for sd in(-1,1):k.lathe('glow',[(.05,-.12),(.06,-.1),(.06,.1),(.05,.12)],sd*.2,-.17,.0,8);k.lathe('dark',[(.066,-.02),(.066,.02)],sd*.2,-.17,.0,8)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.4,-.08),(.5,.08),(.36,.24),(.08,.3),(-.06,.22),(.0,.02),(.16,-.1)],.04,sd*.285,b=.012,rz=-sd*.16);k.bolt(sd*.32,.1,.26,.024)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):quill(sd*.31,.24-.02*i,.36-i*.12,.8,-sd*1.0,.22,.02,'glow')
    k.on('barrel',9)
    for i in range(6):
        a=i*math.pi/3+math.pi/6;bm=k.lathe('acc',[(.022,0),(.02,.1),(0,.2)],0,0,0,5,axis='y',sub=.3);bm.transform(Matrix.Translation((math.cos(a)*.13,math.sin(a)*.1,-.66))@Matrix.Rotation(a-math.pi/2,4,'Z')@Matrix.Rotation(-.9,4,'X'))
    k.on('base',10)
    for i in range(5):quill((i-2)*.07,.27-.012*abs(i-2),.06,.45,-(i-2)*.22,.5-.05*abs(i-2),.026,'gold')
    for sd in(-1,1):k.prism('gold',[(.48,.1),(.37,.21),(.14,.27),(-.14,.2),(-.38,.07),(-.38,.05),(-.14,.18),(.14,.25),(.35,.19)],.018,sd*.215,b=.004)
    return k.bake()
def ricerca():
    k=Kit('ricerca');k.ls=.24;k.off={'radar':(-.64,.56,.2)};k.on('base')
    # due casse di tubi, una per fianco del rover; in mezzo niente (il giogo e' in WMN, game.js)
    def missile(x,y,z,r=.058):
        k.lathe('cer',[(r,0),(r,-.12),(r*.86,-.17)],x,y,z,7);k.lathe('acc',[(r*.86,0),(r*.5,-.09),(0,-.13)],x,y,z-.17,7)
    def pod(sd,x,y,w,h,cols,rows,lv=1,d=.92):
        """cassa di tubi: guscio smussato, bocca scura rientrata, ogive in vista, bordo del colore dell'arma"""
        k.prism('body',[(.46,-h/2+.04),(.46,h/2-.04),(.36,h/2),(-.4,h/2),(-.46,h/2-.05),(-.46,-h/2+.05),(-.4,-h/2),(.36,-h/2)],w,x,y,0,b=.022,ry=-sd*.05)
        k.box('dark',w-.07,h-.07,.05,x+sd*.02,y,-.455,.012)
        for i in range(cols):
            for j in range(rows):
                px=x+sd*.022+(i-(cols-1)/2)*.15;py=y+(j-(rows-1)/2)*.15
                k.lathe('metal',[(.068,0),(.068,-.045),(.056,-.045),(.052,-.02),(0,-.02)],px,py,-.46,8,rot=math.pi/8);missile(px,py,-.36)
        for i in range(3):k.box('dark',w+.03,h+.03,.035,x,y,.3-i*.27,.008,ry=-sd*.05)
        k.box('acc',w*.6,.02,.3,x,y+h/2+.012,-.12,.005,ry=-sd*.05)
        for i in range(cols):k.lathe('dark',[(.055,0),(.065,.05),(.05,.06)],x+(i-(cols-1)/2)*.15,y,.45,7)
    for sd in(-1,1):
        k.on('base');pod(sd,sd*.64,.03,.36,.36,2,2)
        k.bolt(sd*.825,.1,.2,.024);k.bolt(sd*.825,.1,-.2,.024)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.016,.03,.5,sd*.832,-.08,.0,.004)
    k.on('base',3)
    for sd in(-1,1):
        for i in range(3):k.box('metal',.3,.1,.02,sd*.64,.22,.36-i*.06,.006,rx=-.3)
    k.on('base',5)
    for sd in(-1,1):pod(sd,sd*.64,.315,.36,.2,2,1)
    k.on('base',6)
    for sd in(-1,1):k.box('glow',.26,.016,.02,sd*.66,-.125,-.474,.002);k.box('glow',.26,.016,.02,sd*.66,.19,-.474,.002)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.42,-.14),(.5,.06),(.36,.26),(-.1,.28),(-.34,.12),(-.3,-.12)],.04,sd*.87,b=.012,rz=-sd*.06);k.bolt(sd*.895,.06,.1,.026)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):k.box('glow',.016,.024,.07,sd*.896,-.02,.28-i*.12,.004)
    k.on('base',9)
    for sd in(-1,1):k.prism('metal',[(.46,-.05),(.62,.02),(.56,.12),(.44,.1)],.3,sd*.64,b=.01)
    k.on('base',10)
    for sd in(-1,1):k.prism('gold',[(.3,.42),(.52,.6),(.3,.52),(.0,.45),(-.3,.45),(-.3,.42)],.03,sd*.64,b=.006)
    # radar di puntamento (gira)
    k.on('radar')
    k.lathe('dark',[(.05,-.24),(.05,-.02),(.075,.0),(.06,.03)],0,0,0,8,axis='y')
    k.prism('metal',[(.05,-.02),(.05,.1),(-.05,.12),(-.05,.0)],.34,0,b=.012);k.box('glow',.26,.02,.012,0,.06,-.058,.002);k.box('dark',.06,.07,.1,0,.05,.09,.01)
    for sd in(-1,1):k.box('acc',.03,.13,.1,sd*.185,.05,0,.008)
    return k.bake()
def fiamma():
    k=Kit('fiamma');k.ls=.24;k.off={'barrel':(0,.06,-.4)};k.on('base')
    # cassa stretta fra due bombole, tubi in vista, valvola in alto
    k.prism('body',[(.4,-.14),(.44,.08),(.3,.2),(-.1,.22),(-.34,.12),(-.42,-.02),(-.34,-.16),(.3,-.18)],.34,0,b=.028)
    for sd in(-1,1):
        k.lathe('acc',[(.06,.5),(.13,.47),(.165,.38),(.165,-.18),(.13,-.28),(.06,-.31)],sd*.33,-.02,.02,10)
        for z in(.3,.08,-.12):k.lathe('dark',[(.172,-.018),(.18,-.01),(.18,.01),(.172,.018)],sd*.33,-.02,z,10)
        k.lathe('metal',[(.045,0),(.045,.05),(.07,.06),(.07,.09),(.03,.1)],sd*.33,-.02,.5,7)
        k.lathe('dark',[(.05,0),(.05,-.06)],sd*.33,-.02,-.31,7)
        k.tube('metal',[(sd*.33,-.02,-.36),(sd*.32,-.0,-.44),(sd*.24,.03,-.5),(sd*.12,.05,-.5)],.026,6)
        k.tube('dark',[(sd*.33,.0,.56),(sd*.3,.14,.6),(sd*.18,.24,.5),(sd*.08,.27,.32)],.028,6)
        k.box('dark',.06,.1,.12,sd*.19,-.02,.06,.01);k.box('dark',.06,.1,.12,sd*.19,-.02,-.12,.01)
    k.lathe('dark',[(.05,0),(.05,.07)],0,.21,.06,8,axis='y')
    for i in range(4):a=i*math.pi/2+.4;k.box('metal',.03,.022,.1,math.sin(a)*.06,.29,.06+math.cos(a)*.06,.006,ry=a)
    k.lathe('metal',[(.045,0),(.045,.03)],0,.275,.06,8,axis='y')
    k.lathe('dark',[(.13,.06),(.15,.0),(.15,-.08),(.12,-.12)],0,.06,-.4,10)
    # lancia: canna, camicia forata, bocca svasata annerita, fiammella pilota sotto
    k.on('barrel')
    k.lathe('metal',[(.075,0),(.075,-.62)],0,0,0,8,rot=math.pi/8)
    for i in range(6):a=i*math.pi/3;k.box('dark',.05,.02,.42,math.cos(a)*.112,math.sin(a)*.112,-.33,.006,rz=a+math.pi/2)
    for z in(-.1,-.3,-.5):k.lathe('dark',[(.105,-.02),(.128,-.012),(.128,.012),(.105,.02)],0,0,z,10)
    k.lathe('dark',[(.09,.02),(.12,-.04),(.175,-.2),(.175,-.25),(.15,-.25),(.1,-.1),(.06,-.02),(0,-.02)],0,0,-.6,10)
    k.lathe('acc',[(.17,-.015),(.186,0),(.186,.03),(.17,.04)],0,0,-.83,10,cap=False)
    k.tube('metal',[(0,-.12,-.08),(0,-.17,-.2),(0,-.17,-.7),(0,-.15,-.8)],.02,5);k.lathe('dark',[(.032,0),(.036,-.07),(.02,-.07)],0,-.16,-.78,6)
    k.on('base',2)
    for sd in(-1,1):k.box('gold',.02,.05,.2,sd*.497,-.02,.19,.004);k.box('dark',.022,.012,.16,sd*.498,-.02,.19,.002)
    k.on('base',3)
    for i in range(4):k.box('metal',.3,.09,.018,0,.2,.34-i*.05,.006,rx=-.3)
    k.on('base',4)
    k.lathe('dark',[(.075,0),(.075,.05)],0,.24,-.17,10,axis='y');k.lathe('glow',[(.055,.05),(.055,.058)],0,.24,-.17,10,axis='y');k.box('dark',.012,.012,.06,.0,.302,-.17,.002,ry=.7)
    k.on('barrel',5)
    k.lathe('metal',[(.17,.05),(.23,-.02),(.24,-.2),(.215,-.2),(.18,-.04)],0,0,-.78,10,cap=False)
    for i in range(5):a=i*2*math.pi/5+math.pi/2;k.box('dark',.05,.05,.12,math.cos(a)*.2,math.sin(a)*.2,-.76,.01,rz=a)
    k.on('barrel',6)
    for z in(-.2,-.4):k.torus('glow',.118,.014,0,0,z,12)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.3,-.16),(.4,.06),(.26,.22),(-.06,.22),(-.2,.06),(-.14,-.16)],.04,sd*.53,b=.012,rz=-sd*.12);k.bolt(sd*.56,.04,.1,.026)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(3):k.box('glow',.016,.06,.03,sd*.556,.04,.26-i*.09,.004,rx=.4)
    k.on('barrel',9)
    for i in range(5):a=i*2*math.pi/5-math.pi/2;bm=k.prism('acc',[(-.8,.2),(-.8,.25),(-1.02,.29),(-1.1,.27),(-1.0,.22)],.05,0,b=.008);piv(bm,a+math.pi/2,axis='Z')
    k.on('base',10)
    k.lathe('acc',[(.05,.4),(.11,.37),(.14,.3),(.14,-.08),(.11,-.16),(.05,-.18)],0,.42,.08,10);k.lathe('gold',[(.147,-.02),(.147,.02)],0,.42,.22,10);k.lathe('gold',[(.147,-.02),(.147,.02)],0,.42,.0,10);k.box('dark',.1,.12,.12,0,.29,.12,.01)
    k.tube('gold',[(0,.42,-.12),(0,.4,-.26),(0,.28,-.36),(0,.18,-.44)],.026,6)
    return k.bake()
def sonico():
    k=Kit('sonico');k.ls=.24;k.off={'horn':(0,.05,-.18),'mem':(0,.05,-.5)};k.on('base')
    # cassone da altoparlante: spalle larghe, bobina di rame in vista, manopole
    k.prism('body',[(.42,-.2),(.46,.0),(.4,.24),(.0,.3),(-.2,.24),(-.2,-.22),(.32,-.26)],.56,0,b=.032)
    for sd in(-1,1):
        k.prism('plate',[(.34,-.14),(.37,.02),(.31,.18),(.0,.22),(-.12,.16),(-.12,-.16),(.24,-.19)],.045,sd*.292,b=.014)
        k.lathe('dark',[(.115,0),(.115,.035),(.09,.045)] if sd>0 else [(.09,-.045),(.115,-.035),(.115,0)],sd*.312,.03,.12,10,axis='x')
        k.lathe('metal',[(.08,.03),(.05,.05),(0,.05)] if sd>0 else [(0,-.05),(.05,-.05),(.08,-.03)],sd*.312,.03,.12,10,axis='x')
        for a in range(4):k.bolt(sd*.315,.03+math.sin(a*1.571+.78)*.15,.12+math.cos(a*1.571+.78)*.15,.02)
    for i in range(3):k.lathe('dark',[(.035,0),(.035,.035),(.025,.04)],(i-1)*.13,.27,.22,8,axis='y');k.box('glow',.008,.01,.04,(i-1)*.13,.315,.21,.001)
    k.lathe('dark',[(.2,.02),(.23,-.02),(.23,-.06),(.2,-.08)],0,.05,-.2,12)
    # bobina dietro la tromba
    k.on('horn')
    for i in range(4):k.torus('gold',.15,.022,0,0,-.05-i*.045,12,5)
    k.lathe('dark',[(.13,.02),(.13,-.24)],0,0,0,10)
    k.lathe('body',[(.15,-.2),(.24,-.3),(.36,-.44),(.5,-.56),(.54,-.6),(.54,-.64),(.5,-.65),(.46,-.6),(.33,-.47),(.2,-.33),(0,-.3)],0,0,0,12)
    k.lathe('acc',[(.52,-.655),(.565,-.625),(.565,-.585),(.52,-.57)],0,0,0,12,cap=False)
    for i in range(6):a=i*math.pi/3;bm=k.prism('dark',[(-.2,.15),(-.24,.27),(-.52,.52),(-.56,.5),(-.32,.28)],.035,0,b=.008);piv(bm,a,axis='Z')
    # membrana (pulsa)
    k.on('mem')
    k.lathe('dark',[(0,.0),(.1,-.005),(.2,-.06),(.3,-.13),(.31,-.115),(.2,-.03),(.1,.02),(0,.02)],0,0,0,12)
    k.torus('glow',.2,.02,0,0,-.065,12);k.lathe('metal',[(.09,0),(.075,-.04),(.04,-.06),(0,-.065)],0,0,0,10)
    k.on('base',2)
    for sd in(-1,1):k.box('acc',.018,.03,.34,sd*.318,-.15,.1,.004)
    k.on('base',3)
    for i in range(3):k.box('metal',.4,.1,.02,0,.23,.42+i*.045,.006,rx=-.35)
    k.on('horn',4)
    k.torus('metal',.42,.018,0,0,-.5,14)
    k.on('horn',5)
    for i in range(6):a=i*math.pi/3+math.pi/6;bm=k.prism('plate',[(-.5,.5),(-.54,.57),(-.72,.66),(-.78,.62),(-.66,.54)],.3,0,b=.014);piv(bm,a,axis='Z')
    k.on('horn',6);k.torus('glow',.47,.016,0,0,-.612,16)
    k.on('base',7)
    for sd in(-1,1):k.prism('plate',[(.34,-.2),(.46,.06),(.3,.32),(-.06,.34),(-.16,.1),(-.1,-.18)],.045,sd*.37,b=.014,rz=-sd*.12);k.bolt(sd*.4,.08,.14,.028)
    k.on('base',8)
    for sd in(-1,1):
        for i in range(4):k.box('glow',.016,.03+.03*i,.028,sd*.396,.0,.3-i*.08,.004)
    k.on('horn',9)
    for i in range(6):a=i*math.pi/3+math.pi/6;bm=k.box('acc',.06,.05,.08,0,.665,-.75,.01);piv(bm,a,axis='Z')
    k.on('base',10)
    for sd in(-1,1):
        k.lathe('gold',[(.05,.1),(.07,.06),(.08,-.04),(.16,-.18),(.15,-.19),(.06,-.06),(0,-.04)],sd*.27,.4,.02,10);k.torus('glow',.1,.012,sd*.27,.4,-.13,10)
        k.box('dark',.06,.12,.08,sd*.27,.32,.05,.01)
    return k.bake()
K=[blaster(),fulmine(),gatling(),perforante(),ventaglio(),aculei(),ricerca(),fiamma(),sonico()]
out={k.name:k.js() for k in K}
for k in K:print(k.name,k.stats(),sum(v[1] for v in k.stats().values()),'triangoli')
s=json.dumps(out,separators=(',',':'));print(len(s)//1024,'KB')
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','src','src_models.js')
open(D,'w').write("""//@@DATA
/* MODELLI FATTI IN BLENDER (tools/blender/armi.py: non modificare a mano). Per gruppo: [livello da cui compare, dati]. Ombre negli angoli gia' calcolate nei vertici. */
const MDL="""+s+""";
//@@CODE
"""+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'modelli.js')).read())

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
    k.prism('dark',[(.4,-.2),(.12,-.2),(.16,-.5),(.24,-.56),(.42,-.56),(.44,-.5)],.18,0,b=.025);k.prism('body',[(.1,-.2),(-.36,-.2),(-.28,-.31),(.02,-.31)],.26,0,b=.02)
    k.tube('dark',[(.16,-.24,.3),(.28,-.3,.18),(.29,-.27,-.05),(.2,-.2,-.24)],.024)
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
    k.box('dark',.07,.05,.2,0,.275,-.02,.01);k.bore('dark',.065,.045,.32,0,.345,.12,8,rot=math.pi/8,deep=.15);k.lathe('glow',[(.044,0),(.03,-.012)],0,.345,-.19,8);k.lathe('metal',[(.075,0),(.075,-.035)],0,.345,.13,8,rot=math.pi/8);k.box('metal',.03,.05,.04,.075,.345,-.02,.008)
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
    k.prism('dark',[(.4,-.2),(.12,-.2),(.16,-.5),(.24,-.56),(.42,-.56),(.44,-.5)],.18,0,b=.025)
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
K=[blaster(),fulmine()]
out={k.name:k.js() for k in K}
for k in K:print(k.name,k.stats(),sum(v[1] for v in k.stats().values()),'triangoli')
s=json.dumps(out,separators=(',',':'));print(len(s)//1024,'KB')
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','src','src_models.js')
open(D,'w').write("""//@@DATA
/* MODELLI FATTI IN BLENDER (tools/blender/armi.py: non modificare a mano). Per gruppo: [livello da cui compare, dati]. Ombre negli angoli gia' calcolate nei vertici. */
const MDL="""+s+""";
//@@CODE
"""+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'modelli.js')).read())

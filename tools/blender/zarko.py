# Zarko, geco spaziale: python3 tools/blender/zarko.py -> src/src_zmod.js (blocco ZR). Coordinate del gioco: y alto, +z verso il cliente.
import sys,os,math,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import base
from base import *
COL=dict(skin=0x3aa05c,skinD=0x1c4a32,skinL=0x9ad86a,belly=0xe0f0a8,shirt=0xff7ac0,shirtD=0x8a2e5a,cream=0xfff6e6,gold=0xffc83d,brass=0xc07a3c,strap=0x55301c,amb=0xff9a2a,ambD=0xff6a3d,eye=0xffc83d,dark=0x140a07,mouth=0x8a2e5a,tong=0xff7ac0,lens=0x7fd0c8,glow=0x6a7aff,towel=0xfff6e6,stripe=0xff6a3d,leaf=0x9ad86a)
base.MAT.clear();base.MAT.update({k:i for i,k in enumerate(COL)})
pi=math.pi
def zarko():
    k=Org('zarko');H=(0,.93,0);E=(.235,.3,.13)
    k.off={'head':H,'jaw':H,'gog':(0,H[1]+.46,.14),'eyeL':(60,0,0),'eyeR':(65,0,0),'lidL':(-E[0],H[1]+E[1],E[2]),'lidR':(E[0],H[1]+E[1],E[2]),'pup':(5,0,0),
     'frL':(-.33,H[1]+.12,-.1),'frR':(.33,H[1]+.12,-.1),'crest':(0,5,0),'arm':(9,.79,0),'fore':(9,.79-.36,0),'hand':(9,.79-.63,0),'t0':(0,.16,-.2),'t1':(20,0,0),'t2':(25,0,0),'t3':(30,0,0),'brow':(40,0,0),'tong':(45,0,0)}
    # busto a pera, collo sottile
    k.on('torso');T=[(-.12,0,.0,.2,.18),(.02,0,.02,.33,.29),(.2,0,.05,.385,.345),(.38,0,.05,.365,.33),(.56,0,.02,.31,.265),(.72,0,-.0,.27,.21),(.84,0,-.01,.2,.17),(.95,0,.0,.165,.15),(1.04,0,.0,.17,.15)]
    bt=k.loft('skin',T,14)
    B=[(y,cx,cz+.012,rx*.8,rz) for y,cx,cz,rx,rz in T[:6]];k.loft('belly',B,8,a0=pi*.22,a1=pi*.78,thick=.03)
    for y in(.06,.17,.28,.39,.5):
        q=k.hit(bt,(0,y,2),(0,0,-1))
        if q:k.box('skinL',.3-abs(y-.25)*.35,.014,.02,0,y,q[0].z+.013,.004)
    # camicia hawaiana aperta davanti
    S=[(.1,0,.03,.415,.375),(.3,0,.05,.42,.385),(.5,0,.03,.375,.325),(.68,0,.0,.345,.27),(.8,0,-.01,.3,.225),(.87,0,-.01,.215,.19)]
    sh=k.loft('shirt',S,14,a0=pi*.5+.42,a1=pi*2.5-.42,thick=.035)
    k.loft('shirtD',[(.09,0,.03,.421,.381),(.135,0,.033,.423,.384)],14,a0=pi*.5+.42,a1=pi*2.5-.42,thick=.04)
    for sd in(-1,1):# colletto
        k.fan('cream',[(0,0),(.17,.05),(.2,-.07),(.07,-.2)],.03,sd*.075,.885,.2,ry=0 if sd>0 else pi,rz=0,rx=-.3)
    for i,(a,y,r) in enumerate([(.62,.62,.078),(.95,.36,.09),(1.5,.55,.085),(1.75,.26,.075),(2.3,.6,.085),(2.6,.3,.09),(3.14,.5,.095),(3.6,.27,.08),(3.95,.6,.085),(4.5,.36,.09),(4.8,.62,.08),(5.35,.3,.085),(5.66,.58,.078)]):# ibischi
        d=(math.sin(a),0,math.cos(a));o=(d[0]*2,y,d[2]*2);v=(-d[0],0,-d[2]);k.patch('cream',sh,o,v,r,.014,5,star=.5,rot=i);k.patch('gold',sh,o,v,r*.3,.026,5)
        if i%2:k.patch('leaf',sh,(o[0]+.1*d[2],y-.09,o[2]-.1*d[0]),v,.05,.01,4,rot=i,sq=.5)
    # catena e ampolla d'essenza
    for i in range(11):
        a=-1.25+i*.25;k.box('gold',.034,.034,.022,math.sin(a)*.2,.9-math.cos(a)*.16+.03,.13+math.cos(a)*.135,.008,rz=a*.6)
    k.lathe('gold',[(.03,.05),(.045,.03),(.03,.01)],0,.72,.3,6,axis='y');k.lathe('glow',[(0,-.12),(.05,-.06),(.045,-.01),(.02,.015)],0,.73,.3,6,axis='y')
    # strofinaccio sulla spalla
    k.fan('towel',[(-.09,.0),(.09,.0),(.09,-.31),(-.09,-.29)],.03,.27,.86,.24,rx=.12);k.box('towel',.18,.035,.44,.27,.875,.02,.012);k.fan('towel',[(-.09,.0),(.09,.0),(.09,-.22),(-.09,-.24)],.03,.27,.87,-.21)
    for y in(.6,.655):k.box('stripe',.184,.026,.036,.27,y,.262-(y-.6)*.1,.004)
    # testa: cranio largo e piatto, muso lungo, linea della bocca che sale agli angoli
    k.on('head')
    hd=k.loft('skin',[(-.34,0,.1,.13,.13),(-.25,0,.04,.27,.3),(-.1,0,.0,.355,.4),(.06,0,.0,.37,.385),(.2,0,.01,.345,.31),(.34,0,.02,.3,.235),(.48,0,.03,.235,.18),(.58,0,.045,.15,.12),(.62,0,.06,.07,.06)],16,axis='z',flat=1,p=2.25,sub=.17)
    k.loft('mouth',[(-.1,0,.002,.33,.01),(.2,0,.008,.33,.01),(.48,0,.026,.215,.01),(.58,0,.04,.13,.01)],10,axis='z',sub=.3)
    k.loft('skinL',[(-.12,0,.012,.362,.05),(.06,0,.01,.378,.05),(.2,0,.02,.352,.045),(.34,0,.03,.307,.045),(.48,0,.04,.241,.04),(.585,0,.05,.155,.035),(.628,0,.06,.07,.02)],14,axis='z',p=2.4,sub=.3)# labbro chiaro: il sorriso si legge da lontano
    for sd in(-1,1):
        k.patch('dark',hd,(sd*.07,.5,.56),(0,-1,.12),.02,.006,5);k.box('skinD',.05,.02,.05,sd*.365,.05,-.05,.006,rz=sd*.7)
        k.ball('skinD',.158,.15,.13,sd*E[0]*.97,E[1]-.01,E[2]-.06,10,4)# orbita rialzata
        for o,r in(((sd*.9,.2,-.12),.045),((sd*.9,.12,.12),.036),((sd*.9,.26,.02),.03),((sd*.9,.1,.32),.028)):k.patch('skinD',hd,o,(-sd,0,0),r,.008,6)
    for x,z,r in((0,.3,.045),(.1,.4,.03),(-.09,.44,.028),(.02,-.14,.05),(.16,-.2,.04),(-.15,-.16,.045)):k.patch('skinD',hd,(x,2,z),(0,-1,0),r,.008,6)
    k.box('gold',.05,.065,.03,.12,.005,.545,.01);k.box('cream',.035,.045,.025,-.13,.012,.54,.008)
    # cinghia degli occhialoni
    k.loft('strap',[(-.05,0,-.03,.39,.445),(.02,0,-.03,.392,.44)],16,axis='z',a0=.12*pi,a1=.88*pi,thick=.03,p=2.25)
    # mascella
    k.on('jaw')
    k.loft('belly',[(-.16,0,-.02,.24,.05),(-.04,0,-.015,.325,.095),(.12,0,-.01,.335,.115),(.28,0,-.005,.3,.11),(.42,0,.0,.235,.09),(.53,0,.012,.15,.06),(.58,0,.02,.07,.03)],14,axis='z',flat=-1,p=2.2,sub=.2)
    k.loft('mouth',[(-.04,0,-.008,.3,.008),(.12,0,-.003,.31,.008),(.28,0,.002,.275,.008),(.42,0,.007,.21,.008),(.52,0,.017,.13,.008)],10,axis='z',sub=.3)
    # occhi: globo ambra che guarda in fuori, palpebra a calotta
    for g,sd in(('eyeL',-1),('eyeR',1)):
        k.on(g);k.ball('eye',.15,.15,.15,0,0,0,10,6);k.on('lid'+g[3]);k.ball('skin',.166,.166,.166,0,0,0,10,4,top=.12);k.loft('skinL',[(.014,0,0,.172,.172),(.046,0,0,.168,.168)],10)
    k.on('pup');k.fan('dark',[(0,.1),(.03,.045),(.036,0),(.03,-.045),(0,-.1),(-.03,-.045),(-.036,0),(-.03,.045)],.02,0,0,0);k.box('cream',.044,.044,.012,-.05,.055,.0,.004)
    k.on('brow');k.box('skinD',.19,.036,.06,0,0,0,.01)
    # cresta: cinque punte, una per volta
    k.on('crest');k.fan('amb',[(-.055,-.02),(-.02,.1),(.03,.2),(.035,.08),(.05,-.02)],.035,0,0,0,ry=pi/2);k.fan('ambD',[(-.03,-.01),(-.005,.07),(.02,.13),(.025,.0)],.045,0,0,0,ry=pi/2)
    # collare a ventaglio
    for g,sd in(('frL',-1),('frR',1)):
        k.on(g);P=[(0,-.13),(.13,-.23),(.2,-.16),(.29,-.16),(.27,-.05),(.37,.0),(.28,.07),(.32,.19),(.2,.17),(.15,.27),(0,.15)];k.fan('amb',[(sd*x,y) for x,y in P][::sd],.03,0,0,0)
        for a,l in((-.72,.25),(-.02,.33),(.68,.29)):k.box('ambD',l,.026,.05,sd*math.cos(a)*l*.5,math.sin(a)*l*.5,.0,.008,rz=sd*a)
    # occhialoni da pilota
    k.on('gog')
    for sd in(-1,1):
        k.lathe('brass',[(.12,-.05),(.128,.03),(.11,.05),(.092,.05),(.09,.02)],sd*.135,0,0,10,cap=False);k.lathe('gold',[(.134,.0),(.134,.03),(.12,.05),(.115,.0)],sd*.135,0,0,10,cap=False);k.lathe('lens',[(.1,.015),(.09,.034),(0,.045)],sd*.135,0,0,10)
        k.box('cream',.05,.022,.01,sd*.135-.03,.035,.046,.003,rz=.7);k.box('strap',.07,.09,.03,sd*.28,0,-.03,.01,ry=sd*.7)
    k.box('gold',.07,.04,.05,0,0,.01,.01)
    # lingua
    k.on('tong');k.loft('tong',[(0,0,0,.035,.014),(.2,0,0,.03,.013),(.29,0,0,.05,.018),(.34,0,0,.03,.014)],6,axis='z',sub=.5)
    # braccio, avambraccio, mano con quattro dita a ventosa
    k.on('arm');k.ball('skin',.085,.09,.085,0,-.02,0,8,4);k.loft('skin',[(-.37,0,0,.055,.055),(-.2,0,0,.066,.066),(-.02,0,0,.075,.075)],8);sl=k.loft('shirt',[(-.24,0,0,.135,.135),(-.1,0,0,.12,.12),(.03,0,0,.1,.1),(.08,0,0,.05,.05)],10,thick=.03);k.loft('cream',[(-.255,0,0,.14,.14),(-.22,0,0,.139,.139)],10,thick=.035)
    for a in(.6,2.2,3.9,5.2):k.patch('cream',sl,(math.sin(a)*2,-.12,math.cos(a)*2),(-math.sin(a),0,-math.cos(a)),.052,.01,5,star=.5,rot=a)
    k.on('fore');k.ball('skin',.062,.062,.062,0,0,0,7,4);k.loft('skin',[(-.27,0,0,.05,.045),(-.14,0,0,.068,.062),(0,0,0,.058,.056)],8);k.loft('gold',[(-.225,0,0,.07,.066),(-.185,0,0,.07,.066)],10);k.box('glow',.03,.022,.02,0,-.205,.066,.004)
    k.on('hand');k.loft('skin',[(-.09,0,.012,.07,.035),(-.03,0,.005,.078,.042),(.02,0,0,.048,.042)],8)
    for x,a,l in((-.062,-.38,.1),(-.022,-.12,.125),(.022,.12,.125),(.062,.38,.1)):
        dx,dy=math.sin(a),-math.cos(a);k.box('skin',.034,l,.034,x+dx*l*.45,-.075+dy*l*.45,.022,.008,rz=a);k.ball('skinL',.034,.034,.022,x+dx*l,-.075+dy*l,.03,7,3)
    # coda a quattro pezzi
    for i in range(4):
        g='t%d'%i;r=[.13,.105,.08,.055,.02];k.on(g);k.loft('skin',[(-.25,0,0,r[i+1],r[i+1]*.9),(-.12,0,0,(r[i]+r[i+1])/2,(r[i]+r[i+1])*.45),(.02,0,0,r[i],r[i]*.9)],8,axis='z');k.loft('skinD',[(-.17,0,.004,(r[i]+r[i+1])/2,(r[i]+r[i+1])*.46),(-.12,0,.004,(r[i]+r[i+1])/2+.006,(r[i]+r[i+1])*.46+.004)],8,axis='z');k.fan('amb',[(-.03,0),(0,.09),(.04,0)],.03,0,r[i]*.8,-.09,ry=pi/2)
    return k.bake(rays=80,dist=.4)
z=zarko();o=z.js();print(z.stats(),sum(v[1] for v in z.stats().values()),'triangoli')
s=json.dumps({g:v[0][1] for g,v in o.items()},separators=(',',':'));print(len(s)//1024,'KB')
D=os.path.dirname(os.path.abspath(__file__))
open(os.path.join(D,'..','..','src','src_zmod.js'),'w').write("""//@@DATA
/* ZARKO, modello fatto in Blender (tools/blender/zarko.py: non modificare a mano), ombre negli angoli nei vertici */
const ZKC="""+json.dumps(list(COL.values()),separators=(',',':'))+""",ZKM="""+s+""";
//@@CODE
"""+open(os.path.join(D,'zarko.js')).read())

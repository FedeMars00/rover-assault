import math
# ---------------------------------------------------------------- ROBIGO: estraeva l'essenza, le fabbriche girano ancora senza nessuno
def r_bagger(k):
    """escavatore a ruota: la ruota gira ancora a vuoto (gruppo 'mov', perno in PIV)"""
    k.off={'mov':(1.7,3.9,-7.2)};k.on('base')
    for z in(-1.5,1.9):
        k.prism('iron',[(-2.2,.2),(-1.7,1.15),(1.7,1.15),(2.2,.2),(1.8,-.4),(-1.8,-.4)],1.5,4.4,z=z*1.25,b=0,sub=3)
        for i in range(8):k.bx('dark',1.6,.12,.32,4.4,1.2,z*1.25-1.55+i*.44,.03)
        for i in range(4):k.cy('oxide',.36,.2,3.6,.35,z*1.25-1.2+i*.8,8,axis='x')
    k.bx('oxide',4,.6,4.6,4.4,1.75,.2,.1);k.cy('iron',1.5,.5,4.4,2.05,.2,14)
    k.prism('rust',[(-1.9,2.5),(-1.9,4.6),(-1,5.4),(1.8,5.4),(2.6,4.4),(2.6,2.5)],2.6,4.4,b=.1,sub=3)
    k.prism('rustL',[(-1.7,3),(-1.7,4.4),(-1,5),(-.4,5),(-.4,3)],.1,3.06,b=0);k.bx('dark',.08,1.1,.9,3,4,-1.25,.02)
    for i in range(5):k.bx('dark',.06,1.3,.14,3.07,3.7,.3+i*.42,.01)
    k.bx('amber',.05,.22,3.6,3.07,2.75,.3,0)
    k.truss('rust',(4,4.2,-1.8),(2.6,4.2,-7),.95,6,.13,'iron');k.truss('oxide',(4.6,5,2),(5.4,7.6,7),.8,4,.12,'iron');k.bx('concD',1.8,1.5,1.6,5.4,7.2,7.2,.1)
    k.beam('iron',(4.4,5.4,.2),(4.4,9,.6),.3);k.beam('dark',(4.4,9,.6),(2.7,4.8,-6.6),.07);k.beam('dark',(4.4,9,.6),(5.4,8,7),.07)
    k.beam('iron',(2.6,4.1,-7),(1.7,3.9,-7.2),.5)
    k.drift('sand',7,9,1.5,3.8,2.6);k.drift('sandD',5,6,1.1,1.8,-7)
    k.on('mov');k.torus_x('iron',1.95,.2,14);k.cy('oxide',.55,.7,-.35,0,0,10,axis='x')
    for i in range(6):a=i*pi/3;k.beam('rust',(0,C(a)*.4,S(a)*.4),(0,C(a)*1.9,S(a)*1.9),.2,.3)
    for i in range(9):
        a=i*2*pi/9;k.bx('amberF' if i%3==0 else 'rust',.95,.6,.75,0,C(a)*2.35,S(a)*2.35,.06,rx=a);k.bx('dark',.75,.12,.56,0,C(a)*2.62,S(a)*2.62,.02,rx=a)
def r_pump(k):
    """pompa d'essenza: il bilanciere sale e scende da solo"""
    k.off={'mov':(2.2,4.6,.4)};k.on('base');k.bx('conc',3,.5,7.6,2.2,.1,.4,.08)
    for x in(-.75,.75):
        for z in(-1.1,1.1):k.beam('rust',(2.2+x*1.3,.3,.4+z*1.25),(2.2+x*.3,4.5,.4),.24)
        k.beam('iron',(2.2+x*.9,2.2,-.35),(2.2+x*.9,2.2,1.15),.14)
    k.bx('iron',1.1,.35,.7,2.2,4.5,.4,.05);k.bx('oxide',1.5,1.5,1.7,2.2,1.1,3.2,.1);k.cy('iron',.8,.35,1.3,1.6,3.2,12,axis='x');k.cy('iron',.8,.35,2.75,1.6,3.2,12,axis='x');k.bx('amber',.04,.3,1.2,1.42,.85,3.2,0)
    k.cy('iron',.4,.9,2.2,.3,-3,10);k.cy('rust',.26,1,2.2,1.1,-3,10);k.torus_y('amber',.42,.06,2.2,1.75,-3,10);k.beam('dark',(2.2,1.6,-3),(2.2,3.6,-3),.09)
    k.cy('iron',.75,.3,1.1,.3,-1.4,12);k.cy('glow',.55,1.4,1.1,.6,-1.4,12);k.cy('iron',.75,.3,1.1,2,-1.4,12)
    for i in range(4):a=i*pi/2+.4;k.beam('iron',(1.1+C(a)*.64,.5,-1.4+S(a)*.64),(1.1+C(a)*.64,2.1,-1.4+S(a)*.64),.09)
    k.tube('oxide',[(2.2,.9,-2.7),(1.7,.7,-2.4),(1.2,.6,-2)],.14,6);k.drift('sand',5,5,.9,3.2,3.6);k.drift('sandD',3.6,4,.7,.9,-3.4)
    k.on('mov');k.prism('rustL',[(-3.1,-.05),(-3.1,.35),(0,.5),(2.6,.35),(2.6,-.05),(0,-.35)],.4,0,b=0,sub=3);k.prism('oxide',[(-3.0,1.1),(-3.45,.5),(-3.55,-.2),(-3.4,-.9),(-3.05,-.9),(-2.8,.2)],.55,0,b=0,sub=3)
    k.bx('iron',1.4,.7,.9,0,-.1,2.7,.08);k.bx('amber',.42,.12,1.6,0,.42,-1.2,.02)
def r_still(k):
    """distilleria: l'essenza e' ancora nei vetri, la fiaccola brucia"""
    for z,h,r in((-3.1,5.6,1.15),(-.1,7.4,1.35),(3.1,4.6,1.2)):
        k.cy('concD',r*1.2,.6,3.2,-.05,z,12);k.lathe('rust',[(r,.5),(r,h*.42),(r*.86,h*.46)],3.2,0,z,12,axis='y',cap=False);k.lathe('glow',[(r*.8,h*.45),(r*.84,h*.55),(r*.8,h*.66)],3.2,0,z,12,axis='y');k.lathe('rustL',[(r*.86,h*.65),(r,h*.69),(r*.98,h*.8),(r*.6,h*.92),(r*.22,h),(r*.22,h+.5)],3.2,0,z,12,axis='y')
        for i in range(6):a=i*pi/3+.3;k.beam('iron',(3.2+C(a)*r*.93,h*.43,z+S(a)*r*.93),(3.2+C(a)*r*.93,h*.68,z+S(a)*r*.93),.11)
        for y in(.18,.33,.75):k.torus_y('iron',r*1.03,.07,3.2,h*y,z,12)
    k.tube('oxide',[(3.2,7.9,-.1),(3.2,8.5,-.6),(3.2,8.3,-1.6),(3.2,7,-2.9),(3.2,6.1,-3.1)],.2,6);k.tube('oxide',[(3.2,7.7,.1),(3.2,8.1,1),(3.2,7.2,2.6),(3.2,5.1,3.1)],.2,6);k.tube('oxide',[(2.1,.9,-3.1),(1.2,.9,-2.6),(1.2,.9,2.6),(2.1,.9,3.1)],.17,6)
    k.cy('iron',.5,.22,1.05,1.2,0,10,axis='x');k.torus_x('amber',.42,.06,10,x=.95,y=1.2,z=0)
    for i in range(9):k.bx('iron',.8,.07,.5,1.9-.0*i,.5+i*.45,1.2+i*.3,.01)
    k.beam('iron',(1.55,1.2,1.2),(1.55,5,3.9),.07);k.bx('iron',2,.1,2,2.2,4.55,4.6,.02);k.bx('dark',.05,1.6,.9,2.02,1.3,-.1,.02)
    k.lathe('oxide',[(.75,0),(.55,9.6),(.7,9.7),(.7,10.2),(.5,10.2)],6.2,0,4.6,10,axis='y');k.torus_y('dark',.62,.1,6.2,8,4.6,10);k.lathe('glowA',[(.42,10.2),(.6,10.8),(.28,11.6),(0,12.5)],6.2,0,4.6,7,axis='y');k.beam('iron',(3.2,3,3.4),(6.2,3.4,4.6),.25)
    k.drift('sand',8,11,1.7,5,-1);k.drift('sandD',4,5,.9,1,3.4)
def r_homes(k):
    """case dei minatori: moduli impilati, porte aperte, un filo di panni. Una finestra e' ancora accesa"""
    B=[(0,-3.4,3.2,'conc'),(0,.0,3.4,'brick'),(0,3.5,3.2,'conc'),(2.7,-1.9,3.4,'brick'),(2.7,1.7,3.2,'concD'),(5.4,-.4,3.2,'conc')]
    for y,z,w,m in B:
        x=2.7+(z*.07 if y else 0);k.bx(m,4,2.7,w,x+.4,y+1.35,z,.09);k.bx('concD',4.4,.18,w+.3,x+.4,y+2.72,z,.04);f=x-1.62
        lit=y==2.7 and z>0;k.win(f,y+1.55,z-.75,.8,.9,'iron','glowA' if lit else 'dark')
        if y==0:k.bx('dark',.06,1.7,.8,f,.95,z+.75,0);k.bx('oxide',.08,1.7,.75,f-.35,.95,z+1.45,.02,ry=.9)
        else:k.win(f,y+1.55,z+.75,.8,.9,'iron','dark')
        k.bx('rust',.7,.06,w*.8,f-.3,y+2.35,z,.01,rz=.25)
    for i in range(8):k.bx('iron',.9,.07,.34,.75,.35+i*.34,-5.6+i*.36,.01)
    k.beam('iron',(.35,1.2,-5.6),(.35,3.9,-2.7),.06);k.bx('iron',1.2,.1,7,.75,2.75,0,.02)
    for z in(-3.4,-1.2,1.2,3.4):k.beam('iron',(.25,2.8,z),(.25,3.7,z),.06);k.beam('iron',(.3,.0,z),(.3,2.75,z),.12)
    k.beam('iron',(.25,3.7,-3.4),(.25,3.7,3.4),.06)
    k.cy('rustL',.95,1.7,3.6,8.5,1.8,12);k.lathe('oxide',[(1.05,0),(0,.6)],3.6,10.2,1.8,12,axis='y')
    for a in range(4):k.beam('iron',(3.6+C(a*pi/2+.8)*.8,5.5,1.8+S(a*pi/2+.8)*.8),(3.6+C(a*pi/2+.8)*.8,8.6,1.8+S(a*pi/2+.8)*.8),.12)
    k.beam('iron',(3.2,8.2,-1.2),(3.2,11,-1.2),.08)
    for i in range(3):k.beam('iron',(3.2,9.6+i*.5,-1.2-.7+i*.15),(3.2,9.6+i*.5,-1.2+.7-i*.15),.05)
    k.beam('dark',(.9,5.2,-3.4),(.4,4.6,5.2),.035);k.beam('iron',(.4,0,5.2),(.4,4.7,5.2),.12)
    for i,(m,h) in enumerate((('cloth',.8),('amberF',.65),('cloth',.95),('brick',.7))):u=.2+i*.17;k.bx(m,.04,h,.7,.9-.5*u,5.2-.6*u-h/2-.06,-3.4+8.6*u,0,rx=k.r(-.12,.12))
    k.drift('sand',7,6,2.3,2.6,4.6);k.drift('sandD',4,5,1.2,.2,-3)
def r_cart(k):
    """vagoncini del minerale fermi sul binario, ancora pieni di cristalli d'essenza"""
    for i in range(9):k.bx('oxide',2,.14,.34,1.4,.03,-4.4+i*1.1,.02,ry=k.r(-.06,.06))
    for x in(.75,2.05):k.bx('iron',.12,.16,9.6,x,.17,0,.02)
    for n,(z,rz) in enumerate(((-2.5,0),(1.2,.0))):
        k.prism('rust' if n else 'rustL',[(-1.5,1.75),(1.5,1.75),(1.15,.62),(-1.15,.62)],1.7,1.4,z=z,b=.05,sub=3);k.bx('iron',1.84,.12,3.1,1.4,1.78,z,.03);k.bx('dark',1.5,.05,2.7,1.4,1.72,z,0)
        for x in(.7,2.1):
            for dz in(-.8,.8):k.cy('dark',.38,.14,x-.07,.42,z+dz,10,axis='x');k.cy('amberF',.14,.18,x-.09,.42,z+dz,6,axis='x')
        for i in range(7):k.shard('glow' if i%3 else 'glowA' if 0 else 'glow',.2,k.r(.6,1.25),1.4+k.r(-.5,.5),1.55,z+k.r(-1,1),k.r(-.4,.4),k.r(-.4,.4),5)
        k.bx('iron',.3,.12,.7,1.4,.5,z+1.7,.02)
    k.beam('iron',(3,0,3.6),(3,4.4,3.6),.16);k.beam('iron',(3,4.3,3.6),(1.9,4.5,3.6),.1);k.lathe('oxide',[(.42,0),(.12,.3)],1.8,4.2,3.6,8,axis='y');k.lathe('glowA',[(0,-.22),(.2,-.1),(.22,.02)],1.8,4.2,3.6,8,axis='y')
    k.drift('sand',4,5,.7,2.4,4.6);k.drift('sandD',3,3.4,.55,.7,-4.4)
# ---------------------------------------------------------------- MANES: conservava corpi, ricordi e citta', e si e' congelata
def figura(k,x,y,z,h,m='stl',md='st',arm=(0,0),lean=0,ry=0,lo=0):
    """abitante: tunica, cappuccio, volto liscio. arm = alzata delle braccia (sinistra, destra)"""
    bm0=len(k.parts);q=h
    
    if lo:k.loft(md,[(0,0,0,.2*q,.12*q),(.45*q,0,0,.12*q,.1*q),(.7*q,0,0,.16*q,.1*q),(.8*q,0,0,.05*q,.05*q)],5,sub=9);k.ball(m,.09*q,.11*q,.095*q,0,.88*q,-.01*q,5,3,sub=9)
    else:k.loft(md,[(0,0,0,.24*q,.2*q),(.42*q,0,0,.13*q,.11*q),(.64*q,0,0,.17*q,.1*q),(.8*q,0,0,.05*q,.05*q)],7,sub=9);k.ball(m,.085*q,.105*q,.095*q,0,.88*q,-.01*q,6,4,sub=9);k.loft(md,[(.79*q,0,.02*q,.1*q,.09*q),(.9*q,0,.035*q,.115*q,.1*q),(1.0*q,0,.03*q,.06*q,.06*q)],6,a0=-.35*pi+pi*.0,a1=1.35*pi,thick=.02*q,sub=9)
    for sd,a in((-1,arm[0]),(1,arm[1])):
        s0=Vector((sd*.16*q,.7*q,0));e=s0+Vector((sd*.09*q*(1-abs(a)*.3),-.17*q*C(a),-.17*q*S(a)));w=e+Vector((-sd*.03*q,-.15*q*C(a*1.35),-.17*q*S(a*1.35)));k.beam(md,s0,e,.085*q);k.beam(m,e,w,.06*q)
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(lean,4,'X')
    for p in k.parts[bm0:]:p[3].transform(M)
def m_folk(k):
    """abitanti gelati a meta' gesto: uno indica la strada, una madre tiene per mano il figlio, uno e' in ginocchio"""
    P=pi/2;figura(k,1.0,.1,-2.6,2.5,arm=(.2,1.65),ry=P,lean=.06);figura(k,1.9,.1,-.4,2.6,arm=(.15,.55),ry=P*1.05);figura(k,1.35,.1,.55,1.5,arm=(.9,.1),ry=P*.95);figura(k,2.5,.1,1.9,2.55,arm=(1.2,1.2),ry=P*.8,lean=-.1);figura(k,3.4,.1,-2,2.6,arm=(.1,.3),ry=P*1.4);figura(k,1.2,-.75,3.3,2.4,arm=(.8,1.0),ry=P*1.15,lean=.22)
    for x,z,h,r in((1.35,-3.2,1.5,.35),(2.6,-.9,2.4,.5),(2.1,1.1,1.1,.3),(3.4,1.4,3.1,.55),(1.9,3.9,1.7,.4),(4.1,-2.8,3.4,.6),(3.1,3.4,2.2,.45)):k.shard(['ic','il','im'][int(h*10)%3],r,h,x,-.2,z,k.r(-.2,.2),k.r(-.25,.1))
    k.drift('snb',6.5,9.5,.55,2.6,.2,n=9);k.drift('sn',3,3,.6,3.9,2.4)
    return dict(dist=1.2)
def m_niche(k):
    """parete delle nicchie: i corpi in piedi, conservati uno per uno. In qualcuna la luce c'e' ancora"""
    W,H=5,3;k.bx('stm',1.6,8.3,11.4,2.6,4,0,.12);k.bx('st',2.2,.7,12.2,2.4,.2,0,.1);k.bx('st',2,.6,12,2.5,8.3,0,.1);k.bx('stl',1.3,.5,8.4,2.5,8.85,-.8,.1)
    for r in range(H):
        for c in range(W):
            z=-4.4+c*2.2;y=.75+r*2.5;gl=(r*5+c*3)%7==2;broken=(r==2 and c==4)
            if broken:continue
            k.bx('glow' if gl else 'gr',.06,1.75,1.4,1.76,y+.95,z,0)
            for q in(-1,1):k.bx('stl',.4,1.9,.2,1.62,y+.95,z+q*.8,0)
            k.prism('stl',[(-.95,0),(0,.6),(.95,0)],.42,1.62,y=y+1.85,z=z,b=0);k.bx('st',.5,.16,1.8,1.55,y-.02,z,.03)
            figura(k,1.62,y+.05,z,1.65,m='sns' if gl else 'stl',md='im' if gl else 'st',ry=pi/2,arm=(1.1,1.1),lo=1)
    for i in range(9):k.shard('il' if i%2 else 'ic',.13,-k.r(.6,1.7),1.4+k.r(-.1,.2),8.1,-5+i*1.2,seg=5)
    for x,z,h,r in((1,-5.4,3.4,.7),(1.5,5.2,5.2,1),(3.6,5.6,7,1.3),(.7,4.3,1.8,.5)):k.shard('ic' if h>4 else 'il',r,h,x,-.3,z,k.r(-.12,.12),k.r(-.1,.15))
    k.drift('sn',3.4,6,1.3,1.2,-3.6);k.drift('snb',4,5,.9,1,2.6);k.bx('sn',2.3,.3,11.6,2.5,8.68,.4,.12)
    return dict(dist=1.1)
def m_city(k):
    """un quartiere intero dentro il ghiaccio: torri con le finestre, un ponte, la piazza sepolta"""
    T=[(3,-3.6,9.5,1.5,.04),(5.6,-.6,13,1.8,-.03),(2.6,1.7,6.4,1.25,.07),(5.4,4.2,10,1.5,.02)]
    for n,(x,z,h,r,t) in enumerate(T):
        k.lathe('stm' if n%2 else 'st',[(r*1.12,-.3),(r,1.2),(r*.92,h*.72),(r*1.08,h*.75),(r*1.02,h*.82),(r*.66,h*.93),(0,h+1.2)],x,0,z,8,axis='y',rot=pi/8,sub=3)
        for y in(.36,.55):k.torus_y('stl',r*1.0,.1,x,h*y,z,8,rot=pi/8)
        for f in range(int(h/1.5)-2):
            for a in(pi,pi*1.25,pi*.75):
                if (f*3+int(a*4)+n)%4==0:continue
                y=1.6+f*1.35;rr=r*(1-.08*y/h)*.945;k.bx('glow' if (f*5+int(a*7)+n*3)%6==0 else 'gr',.12,.72,.36,x+C(a)*rr,y,z+S(a)*rr,0,ry=-a)
        k.lathe('sn',[(r*1.0,h*.835),(r*.68,h*.95),(r*.1,h+1.18)],x,.02,z,8,axis='y',rot=pi/8,cap=False,sub=3)
    k.bx('st',1,.35,4.6,4.4,6.2,-2.2,.08,ry=-.7);k.bx('stl',.12,.4,4.6,3.95,6.5,-2,.03,ry=-.7)
    for i in range(6):k.shard('il',.1,-k.r(.5,1.3),4.3+(i-3)*.42,6,-2.2+(i-3)*.5,seg=5)
    for x,z,h,r in((1.2,-5.2,3.6,1),(1.1,-1.2,2.2,.8),(4,.9,5,1.2),(7.4,2,7.5,1.7),(2,4.6,4,1.1),(4.2,-6,5.6,1.2),(.5,2.6,1.4,.5)):k.shard(['ic','im','il'][int(r*10)%3],r,h,x,-.3,z,k.r(-.15,.15),k.r(-.1,.2))
    k.drift('sn',5,7,1.2,1.6,-2.2);k.drift('snb',6,6,1.4,3.4,4.6)
    return dict(dist=2)
def m_vault(k):
    """archivio dei ricordi: una torre di cassetti; l'anello di tavolette gira ancora attorno"""
    k.off={'mov':(3.4,6.6,0)};k.on('base');k.lathe('st',[(3.2,-.3),(3.2,.5),(2.7,.6),(2.6,1),(2,1.1),(1.9,5),(1.55,5.1)],3.4,0,0,12,axis='y',sub=3);k.lathe('stm',[(1.35,5.0),(1.3,8.2),(1.7,8.5),(1.7,8.9),(1,9.6),(.35,9.9),(.3,11),(0,11.6)],3.4,0,0,12,axis='y',sub=3);k.lathe('glow',[(.32,9.9),(.5,10.4),(.28,11.05)],3.4,.1,0,6,axis='y')
    for r in range(4):
        for c in range(9):
            a=pi*.55+c*pi*.9/8;o=.18 if (r*3+c*5)%7==1 else 0;y=1.6+r*.9;R=1.93+o;k.bx('stl' if (r+c)%2 else 'st',.26,.66,.56,3.4+C(a)*R,y,S(a)*R,.03,ry=-a);k.bx('glow' if o else 'gr',.06,.12,.24,3.4+C(a)*(R+.14),y,S(a)*(R+.14),0,ry=-a)
    k.torus_y('stl',1.98,.12,3.4,5.05,0,12)
    for i in range(7):a=pi*.6+i*.3;k.shard('il',.12,-k.r(.6,1.5),3.4+C(a)*1.65,8.5,S(a)*1.65,seg=5)
    for x,z,h,r in((1,-2.6,2.6,.7),(5.8,2.6,5,1.2),(1.3,2.9,3.4,.8),(5.5,-3,3.8,1)):k.shard('ic' if h>3 else 'im',r,h,x,-.3,z,k.r(-.15,.15),k.r(-.1,.2))
    k.drift('sn',5,8,.9,1.4,0,n=8)
    k.on('mov')
    for i in range(9):
        if i==4:continue
        a=i*2*pi/9;k.bx('stl' if i%2 else 'st',.22,1.5,.95,C(a)*2.7,S(i*2.1)*.25,S(a)*2.7,.05,ry=-a);k.bx('glow',.05,.12,.6,C(a)*2.83,S(i*2.1)*.25+.35,S(a)*2.83,0,ry=-a);k.bx('glow',.05,.12,.4,C(a)*2.83,S(i*2.1)*.25+.05,S(a)*2.83,0,ry=-a)
    k.torus_y('im',2.7,.05,0,-.85,0,18)
# ---------------------------------------------------------------- PERSONA: faceva crescere raccolti e case vive, e la crescita non si e' fermata
def chioma(k,x,y,z,r,n=5):
    for i in range(n):a=i*2.4;q=r*(.3+.5*(i>0));k.rock(['lf1','lf2','lfd','lf3'][i%4],r*k.r(.62,.85),x+C(a)*q,y+k.r(-.15,.35)*r,z+S(a)*q,sy=.62)
def maschera(k,x,y,z,w,h,m,rz=0,ry=0,horn=True,mouth='zig',c2='wh',c3='pk'):
    """volto di legno grande: guarda la strada (-x)"""
    n0=len(k.parts);k.loft(m,[(-h*.5,0,0,w*.16,.12),(-h*.4,0,0,w*.33,.34),(-h*.1,0,0,w*.46,.5),(h*.2,0,0,w*.5,.5),(h*.42,0,0,w*.4,.36),(h*.5,0,0,w*.2,.14)],10,sub=9)
    for sd in(-1,1):
        k.bx('dark',w*.24,h*.1,.2,sd*w*.21,h*.12,.42,.02,rz=sd*.22);k.bx('glow',w*.09,h*.05,.1,sd*w*.2,h*.12,.53,0,rz=sd*.22);k.bx(c2,w*.32,h*.07,.16,sd*w*.21,h*.25,.44,.03,rz=sd*.3)
        if horn:k.lathe(c2,[(.13*w,0),(.1*w,h*.16),(.05*w,h*.3),(0,h*.4)],sd*w*.33,h*.38,0,6,axis='y',sub=9)
        k.bx(c3,w*.05,h*.3,.1,sd*w*.38,-h*.12,.36,.01,rz=-sd*.12);k.bx(c3,w*.05,h*.2,.1,sd*w*.3,-h*.17,.43,.01,rz=-sd*.12)
    k.bx(m,w*.13,h*.26,.3,0,.0,.52,.05);k.bx('dark',w*.5,h*.13,.2,0,-h*.26,.42,.02)
    for i in range(6):k.bx(c2,w*.06,h*.055,.1,(i-2.5)*w*.08,-h*.26+(h*.035 if i%2 else -h*.035),.54,.01)
    k.bx(c2,w*.08,h*.2,.1,0,h*.36,.36,.02)
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(-pi/2+ry,4,'Y')@Matrix.Rotation(rz,4,'Z')
    for p in k.parts[n0:]:p[3].transform(M)
def p_house(k):
    """casa cresciuta: tronco cavo, stanze gonfie come frutti, finestre tonde, scala a chiocciola di mensole vive"""
    k.loft('tr',[(-.3,4,0,2.1,2.3),(.6,4,0,1.45,1.6),(2,4,0,1.05,1.15),(5,4.2,.1,.95,1.0),(8,4.5,.3,.8,.85),(10.5,4.7,.5,.6,.6)],10,sub=3)
    for i in range(6):a=i*pi/3+.2;k.tube('trd',[(4+C(a)*1.2,1.2,S(a)*1.3),(4+C(a)*2.1,.4,S(a)*2.2),(4+C(a)*3,-.25,S(a)*3.1)],.24,5)
    for x,y,z,r in((3.1,3.1,-1.7,1.55),(3.2,6.2,1.6,1.75),(4.9,8.9,-1.1,1.35)):
        k.loft('trl',[(y-r*1.05,x,z,r*.2,r*.2),(y-r*.75,x,z,r*.78,r*.78),(y-r*.1,x,z,r,r),(y+r*.5,x,z,r*.8,r*.8),(y+r*.95,x,z,r*.2,r*.2)],11,sub=3);k.loft('mos',[(y+r*.42,x,z,r*.92,r*.92),(y+r*.75,x,z,r*.66,r*.66),(y+r*1.12,x,z,r*.1,r*.1)],11,sub=3)
        for a in(pi,pi*1.32):
            fx,fz=x+C(a)*r*.93,z+S(a)*r*.93;k.disc('trd',(fx,y,fz),(C(a),0,S(a)),r*.36,.12,8);k.disc('glow',(fx+C(a)*.08,y,fz+S(a)*.08),(C(a),0,S(a)),r*.25,.08,8);k.beam('trd',(fx+C(a)*.18,y-r*.25,fz+S(a)*.18),(fx+C(a)*.18,y+r*.25,fz+S(a)*.18),.05)
    k.disc('trd',(2.75,1.2,.2),(-1,.1,.15),.85,.12,9);k.disc('dark',(2.68,1.15,.2),(-1,.1,.15),.62,.1,9)
    for i in range(13):a=pi*.95-i*.36;y=.7+i*.42;k.bx('trl',1,.12,.42,4+C(a)*1.55,y,S(a)*1.6,.03,ry=-a)
    chioma(k,4.9,11.4,.7,2.6,7);chioma(k,2.6,8.6,2.2,1.2,3);chioma(k,3,5,-2.2,.9,2)
    for z,x,y,l in((-1.9,2.3,2.2,1.8),(2.6,2.4,5,2.6),(.2,3.4,10.4,3.4),(-1,5.4,10.4,3)):k.tube('lf1',[(x,y,z),(x-.08,y-l*.5,z+.1),(x,y-l,z)],.06,4)
    k.drift('mos',7,8,.7,3.4,0);return dict(dist=1.6)
def p_glass(k):
    """serra: la cupola e' rimasta, un albero l'ha sfondata da dentro"""
    k.lathe('st',[(3.9,-.2),(3.9,.7),(3.6,.8)],4.2,0,0,12,axis='y',cap=False,sub=3);R=3.7
    for i in range(12):
        a=i*pi/6;top=.95 if i in(3,4,5) else 1.45;P=[(4.2+C(a)*R*C(t),.7+R*1.05*S(t),S(a)*R*C(t)) for t in(0,.35,.7,1.05,top)];k.tube('trl' if i%2 else 'wh',P,.1,4)
    for t,g in((.35,()),(.75,(3,4)),(1.12,(2,3,4,5))):
        for i in range(12):
            if i in g:continue
            a,b=i*pi/6,(i+1)*pi/6;k.beam('wh',(4.2+C(a)*R*C(t),.7+R*1.05*S(t),S(a)*R*C(t)),(4.2+C(b)*R*C(t),.7+R*1.05*S(t),S(b)*R*C(t)),.09)
    for i,t0,t1 in((6,.35,.75),(7,0,.35),(5,0,.35),(8,.35,.75),(10,.35,.75)):
        a,b=i*pi/6+.05,(i+1)*pi/6-.05;q=lambda a,t:(4.2+C(a)*R*C(t),.7+R*1.05*S(t),S(a)*R*C(t));k.quad('glow',[q(a,t0+.04),q(b,t0+.04),q(b,t1-.04),q(a,t1-.04)])
    k.loft('tr',[(-.2,4.4,0,.95,.95),(1.4,4.4,.1,.6,.6),(3.6,4.8,.5,.5,.5),(6.4,5.4,1.1,.38,.38)],8,sub=3);k.tube('tr',[(4.7,3.4,.4),(4.2,4.8,-.6),(4.2,6,-1.2)],.25,5);chioma(k,5.4,7.4,1.2,2.2,6);chioma(k,4.2,6.4,-1.5,1.3,3)
    for i in range(5):z=-2.2+i*1.1;k.bx('st',.9,.5,.8,1.3 if abs(z)<1.5 else 1.9,.35,z,.04);k.rock('lf3',.5,1.3 if abs(z)<1.5 else 1.9,.85,z,sy=.8);k.rock('pk',.13,1.05 if abs(z)<1.5 else 1.65,1.2,z+.1)
    k.drift('mos',9,9.5,.5,4,0,n=8);return dict(dist=1.4)
def p_masks(k):
    """i volti che sono rimasti: maschere enormi cresciute l'una sull'altra attorno a un tronco"""
    k.loft('trd',[(-.3,2.6,0,1.25,1.35),(1.5,2.5,0,.95,1),(5,2.6,.1,.85,.9),(9.4,2.8,.2,.6,.65)],9,sub=3)
    maschera(k,1.55,1.9,.05,3.3,3.3,'org',rz=.05,mouth='zig');maschera(k,1.6,4.9,-.15,2.8,2.9,'tr',rz=-.09,c2='wh',c3='org',horn=False);maschera(k,1.75,7.6,.2,3.0,2.8,'orgd',rz=.07)
    for z,y in((-1.7,3.5),(1.75,3.4),(-1.6,6.3),(1.6,6.2)):k.fan3('lf2',(2,y,z),(-.2,.2,1 if z>0 else -1),1.5,.55);k.fan3('lf3',(2,y-.2,z*.9),(-.5,-.4,1 if z>0 else -1),1.2,.45)
    chioma(k,2.9,9.8,.2,1.7,5)
    for i in range(5):a=pi*.6+i*.5;k.tube('tr',[(2.6+C(a)*.9,.9,S(a)*1),(2.6+C(a)*1.9,.25,S(a)*2),(2.6+C(a)*2.5,-.3,S(a)*2.6)],.2,5)
    k.tube('lf1',[(1.9,9,-.9),(1.3,7,-1.5),(1.6,4.4,-1.6),(1.2,2.2,-1.8)],.07,4);k.drift('mos',6,6.5,.5,2.2,0);return dict(dist=1)
def p_gourd(k):
    """l'ultimo raccolto: zucche mai colte, una mietitrice stretta dai viticci"""
    for x,z,r,m in((1.6,-3.2,1.25,'org'),(3.4,-2.2,1.7,'orgd'),(1.2,2.9,.85,'org'),(4.4,2.9,1.3,'org')):
        for i in range(7):a=i*2*pi/7;k.ball(m if i%2 else ('orgd' if m=='org' else 'org'),r*.5,r*.72,r*.5,x+C(a)*r*.5,r*.62,z+S(a)*r*.5,6,4,sub=9)
        k.tube('mos',[(x,r*1.25,z),(x+.1,r*1.55,z+.1),(x+.35,r*1.7,z+.3)],.12,5)
    n0=len(k.parts);k.prism('mosd',[(-1.7,.9),(-1.9,1.7),(-.6,2.1),(1.5,2.1),(1.8,1.6),(1.7,.8)],1.7,3,b=0,sub=3);k.prism('st',[(-.4,2.1),(-.2,3.2),(1.1,3.2),(1.4,2.1)],1.5,3,b=0);k.bx('dark',.06,.75,.95,2.24,2.65,.45,.01);k.cy('dark',.95,.45,1.85,.8,1.1,12,axis='x');k.cy('trl',.4,.5,1.8,.8,1.1,8,axis='x');k.cy('dark',.55,.4,1.9,.45,-1.3,10,axis='x');k.torus_x('trl',.8,.09,8,x=2.2,y=.75,z=-2.7)
    for i in range(6):a=i*pi/3;k.bx('st',2.4,.08,.35,3,.75+C(a)*.75,-2.7+S(a)*.75,.01,rx=a)
    for p in k.parts[n0:]:p[3].transform(Matrix.Translation((0,.1,.3))@Matrix.Rotation(.1,4,'X')@Matrix.Rotation(-.12,4,'Z'))
    k.tube('lf2',[(1.3,.2,-3),(1.6,.8,-1.5),(2.2,2.4,-.6),(3,3.7,.4),(3.6,2.6,1.6),(4,.4,2.6)],.13,5);k.tube('lf1',[(4.4,.2,-1.6),(3.4,2.3,-1),(2,2.2,.8),(1.3,.7,2)],.11,5)
    for x,y,z in((1.5,.9,-1.4),(2.2,2.6,-.5),(3.1,3.9,.5),(3.7,2.6,1.7),(2,2.4,.9),(3.3,2.5,-1)):k.fan3('lf3',(x,y,z),(k.r(-1,.2),.7,k.r(-1,1)),.95,.4)
    k.drift('mos',7,9,.45,2.8,0);return dict(dist=1.2)
# ---------------------------------------------------------------- FAVILLA: bruciava l'essenza per avere energia, il fumo ha oscurato il cielo
def f_cooler(k):
    """torri di raffreddamento: una e' crepata e dentro brucia ancora"""
    for x,z,s,crack in((4.2,-3.4,1,1),(6.6,3.4,1.2,0)):
        P=[(2.9*s,.9),(2.35*s,3*s),(1.9*s,6*s),(1.85*s,7.6*s),(2.1*s,9.4*s)];k.lathe('bsl' if crack else 'bs',P,x,0,z,14,axis='y',cap=False,sub=3);k.lathe('bsd',[(2.0*s,9.35*s),(1.75*s,7.6*s),(1.7*s,6.4*s)],x,0,z,14,axis='y',cap=False,sub=9);k.lathe('glow2',[(1.7*s,6.6*s),(0,6.7*s)],x,0,z,14,axis='y',cap=False,sub=9);k.torus_y('ash',2.12*s,.13,x,9.4*s,z,14);k.torus_y('bsd',2.93*s,.18,x,.95,z,14)
        for i in range(10):a=i*2*pi/10;k.beam('bnd',(x+C(a)*2.9*s,-.2,z+S(a)*2.9*s),(x+C(a+.3)*2.85*s,1,z+S(a+.3)*2.85*s),.2)
        k.lathe('glow',[(2.3*s,.05),(0,.15)],x,0,z,10,axis='y',cap=False,sub=9)
        for y in(3.4,5.2):k.torus_y('crl',(2.3 if y<4 else 2.02)*s,.07,x,y*s,z,14)
    pts=[(2.0,8.6,-3.1),(2.25,7.4,-3.7),(2.22,6.3,-3.2),(2.08,5.2,-3.8),(1.86,4,-3.3),(1.6,2.9,-3.7)]
    for a,b in zip(pts,pts[1:]):k.beam('glow',a,b,.32,.16)
    k.beam('glow2',pts[2],(2.35,5.7,-4.3),.18,.12);k.beam('glow2',pts[3],(2.1,4.6,-2.6),.18,.12)
    k.tube('bnd',[(2.2,1.2,-.6),(1.2,1.3,.4),(1.4,1.3,2.4),(3.4,1.5,3.4)],.42,8);k.torus_x('crl',.5,.1,9,x=1.2,y=1.3,z=.4)
    k.drift('ash',7,9,1.1,2.6,1,n=8);k.drift('bs',5,5,.8,2.2,-5)
def f_turbine(k):
    """turbina scoperchiata: le pale girano ancora, piano"""
    k.off={'mov':(1.5,3.3,0)};k.on('base')
    k.bx('bsl',3.4,1.4,8.4,3,.3,0,.12);k.lathe('bnd',[(3.35,0),(3.35,.9),(3.1,1.2),(3.1,2.6),(2.5,3.4)],1.1,3.3,0,16,axis='x',cap=False,sub=3) if 0 else None
    n=16
    for i in range(n):
        a=i*2*pi/n
        if 1.0<a<2.2:continue
        k.bx('bnd' if i%2 else 'bsl',2.6,.42,1.34,2.5,3.3+S(a)*3.25,C(a)*3.25,.07,rx=pi/2-a);k.bx('crl' if i%4==0 else 'bs',.35,.6,1.36,1.15,3.3+S(a)*3.3,C(a)*3.3,.05,rx=pi/2-a)
    for a in(1.02,2.18):k.bx('bn',2,.3,1.1,2.4,3.3+S(a)*3.5,C(a)*3.5,.05,rx=pi/2-a+.3)
    k.disc('bsd',(3.7,3.3,0),(-1,0,0),3.0,.2,14);k.disc('glow2',(3.45,3.3,0),(-1,0,0),1.5,.1,12)
    k.bx('bsl',1.8,5.4,.9,5,2.5,-3,.1);k.bx('bsl',1.8,4.2,.9,5,2,3,.1);k.tube('bnd',[(4,3.3,0),(6.2,3.4,0),(7.4,2.2,.4),(7.8,0,.6)],.8,9)
    for i in range(4):k.bx('bsd',.1,.14,1.1,1.28,.7,-3.3+i*2.2,.01)
    for x,z in((.9,-4.4),(1.4,4.3),(.6,2.6)):k.rock('bnd',.6,x,.1,z)
    k.drift('ash',6,10,1.1,3,1,n=8)
    k.on('mov');k.lathe('bn',[(.0,-.95),(.42,-.6),(.62,0),(.62,1.2)],0,0,0,10,axis='x',sub=3);k.torus_x('glow',.66,.07,10,x=-.1)
    for i in range(11):
        if i==7:continue
        a=i*2*pi/11;bm=bmesh.new();L=2.55 if i!=3 else 1.5;v=[bm.verts.new(p) for p in((-.32,.55,-.18),(.32,.55,.18),(.5,L,.42),(-.12,L,-.5),(-.28,.55,-.22),(.36,.55,.14),(.54,L,.38),(-.08,L,-.54))]
        for f in((0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)):bm.faces.new([v[j] for j in f])
        bm.transform(Matrix.Rotation(a,4,'X'));k.add(bm,'bnd' if i%3 else 'bn',1.6)
def f_ash(k):
    """paese sepolto dalla cenere: spuntano i piani alti, dentro qualcosa brucia ancora"""
    for x,z,w,h,r,t,m in((2.2,-4,2.8,2.9,1.2,.05,'bsl'),(2.6,-.4,3,4.1,1.4,-.04,'bs'),(2,3.4,2.6,2.3,1.1,.08,'bsl'),(5.6,-2.4,3,5.6,1.5,.02,'bs'),(5.4,1.8,3.2,4.6,1.5,-.05,'bsl')):
        n0=len(k.parts);k.bx(m,3,h+1,w,0,(h-1)/2,0,.08);k.prism('bsd',[(-w/2-.25,0),(0,r),(w/2+.25,0),(w/2+.1,-.14),(-w/2-.1,-.14)],3.4,0,y=h+.02,b=0,sub=3);k.prism('ash',[(-w/2-.2,.06),(0,r+.12),(.3,r-.05)],3.2,.1,y=h+.03,b=0,sub=3)
        for j in range(max(1,int(h/1.5))):
            for q in(-1,1):
                y=.75+j*1.45
                if y>h-.5:continue
                k.win(-1.53,y,q*w*.24,.6,.8,'bnd','glow2' if (j+q+int(x*3)+int(z*7))%3==0 else 'bsd',.06)
        k.bx('bnd',.55,1.3,.55,.6,h+r*.75,w*.2,.05);k.bx('crl',.6,.14,.6,.6,h+r*.75+.62,w*.2,.02)
        for p in k.parts[n0:]:p[3].transform(Matrix.Translation((x,0,z))@Matrix.Rotation(t,4,'X')@Matrix.Rotation(-t*.8,4,'Z'))
    k.beam('bnd',(.6,0,1.4),(.7,3.6,1.5),.12);k.beam('bnd',(.7,3.5,1.5),(.7,3.7,.7),.09);k.lathe('glow',[(0,-.3),(.2,-.1),(.16,.1)],.7,3.6,.65,7,axis='y')
    k.drift('ash',6,8,1.5,1.6,-3.4,n=8);k.drift('ash',6,7,1.3,2.6,3.6);k.drift('bnd',5,6,1.2,4.6,0)
def f_pylon(k):
    """linea della corrente: un traliccio in piedi, uno abbattuto, i cavi ancora vivi"""
    def tr(x,z,h,M=None):
        n0=len(k.parts);b,t=1.15,.35
        for i in(-1,1):
            for j in(-1,1):k.beam('bnd',(i*b,-.2,j*b),(i*t,h*.7,j*t),.15);k.beam('bnd',(i*t,h*.7,j*t),(0,h,0),.12)
        for a in range(4):
            y0,y1=h*.7*a/4,h*.7*(a+1)/4;w0,w1=b+(t-b)*a/4,b+(t-b)*(a+1)/4
            for i in(-1,1):k.beam('bs',(i*w0,y0,-w0),(i*w1,y1,w1),.07);k.beam('bs',(-w0,y0,i*w0),(w1,y1,i*w1),.07);k.beam('bs',(i*w1,y1,-w1),(i*w1,y1,w1),.08)
        for y,l in((h*.7,2.3),(h*.84,1.7)):
            k.beam('bnd',(-l,y,0),(l,y,0),.16);k.beam('bs',(-l,y,0),(0,y+.9,0),.08);k.beam('bs',(l,y,0),(0,y+.9,0),.08)
            for q in(-1,1):k.cy('crl',.12,.6,q*l*.95,y-.62,0,6,b=.02)
        if M:
            for p in k.parts[n0:]:p[3].transform(M)
        else:
            for p in k.parts[n0:]:p[3].transform(Matrix.Translation((x,0,z)))
    tr(3.6,-5,10.5);tr(0,0,9.5,Matrix.Translation((2.6,.6,2.2))@Matrix.Rotation(1.32,4,'X')@Matrix.Rotation(.3,4,'Y'))
    k.tube('bsd',[(1.4,6.7,-5),(1.3,3.2,-3),(1.5,.6,-1),(1.3,.12,.6)],.06,4);k.tube('bsd',[(5.8,6.7,-5),(5.4,4,-2.4),(4.8,1.5,1),(4.6,.8,5)],.06,4)
    for i in range(6):a=i*1.05;k.beam('glow3' if i%2 else 'glow',(1.3,.15,.6),(1.3+C(a)*k.r(.4,.9),.15+abs(S(a*1.7))*.8,.6+S(a)*k.r(.4,.9)),.05)
    k.drift('ash',6,6,.8,3,5);k.drift('bs',4,4,.6,3.4,-5);return dict(dist=1)
# ---------------------------------------------------------------- AUGURA: nessuna civilta'. E' il posto dove l'essenza torna
def a_shell(k):
    """conchiglia immensa mezza sommersa: qualcosa che c'era prima di tutti"""
    P=[]
    for i in range(30):
        t=i/29;a=-t*4.1*pi-.5;R=5.2*math.exp(-t*2.5);r=2.35*math.exp(-t*2.45);P.append((Vector((4.4,3.5+S(a)*R,C(a)*R)),r,a))
    bm=bmesh.new();n=9;V=[]
    for j,(c,r,a) in enumerate(P):u=Vector((0,S(a),C(a)));w=Vector((1,0,0));q=1+.07*(j%2);V.append([bm.verts.new(c+(u*C(i*2*pi/n)+w*S(i*2*pi/n)*.92)*r*q) for i in range(n)])
    for A,B in zip(V,V[1:]):
        for i in range(n):bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i]))
    k.add(bm,'m2',2.6)
    c,r,a=P[0];u=Vector((0,S(a),C(a)));ax=Vector((0,-C(a),S(a)));k.disc('wet',c-ax*.25,-ax,r*.86,.05,9);k.disc('glow',c-ax*.35,-ax,r*.5,.06,9);k.ringd('m1',c,ax,r*1.02,.24,9)
    for j in range(2,20,3):
        c,r,a=P[j];u=Vector((0,S(a),C(a)));k.beam('m1',c+u*r*1.02,c+u*(r*1.25+.35),.26*r**.5,.2)
        k.disc('glow2',c+Vector((-r*.96,0,0)),(-1,0,0),.16*r+.05,.05,6)
    for x,z,r in((1.6,-4.6,.9),(2.4,5.2,1.2),(1,1.5,.6),(6.8,-3.6,1.4)):k.rock('m3',r,x,0,z,sy=.55)
    return dict(dist=1.8)
def a_relics(k):
    """quello che resta degli altri mondi, pietrificato, che torna a galla: ciminiera, volto di Manes, maschera, pala di turbina. gruppo 'mov' = gira piano"""
    k.off={'mov':(5,4.6,0)};k.on('base')
    P=[]
    for i in range(16):t=i/15;a=t*3.4*pi;P.append((5+C(a)*(2.7*(1-t)+.25),t*9.6,S(a)*(2.7*(1-t)+.25)))
    k.tube('glow',P,.1,4);k.tube('glow2',[(5-(x-5)*.8,y*.85,-z*.8) for x,y,z in P],.07,4);k.lathe('m4',[(2.6,-.2),(1.6,.25),(.5,.7),(.12,2.2)],5,0,0,9,axis='y',sub=3)
    for i in range(5):a=i*1.26;k.rock('m3' if i%2 else 'm4',k.r(.5,.9),5+C(a)*2.6,.1,S(a)*2.6,sy=.5)
    k.on('mov');A=[]
    def put(a,R,y,n0,s=1,tilt=.3):
        for p in k.parts[n0:]:p[3].transform(Matrix.Translation((C(a)*R,y,S(a)*R))@Matrix.Rotation(-a+pi,4,'Y')@Matrix.Rotation(tilt,4,'Z')@Matrix.Rotation(tilt*.6,4,'X')@Matrix.Scale(s,4))
    n0=len(k.parts);k.lathe('m2',[(.75,-1.7),(.6,1.4),(.78,1.5),(.75,1.9),(.55,1.9)],0,0,0,9,axis='y',sub=3);k.torus_y('m3',.7,.1,0,.4,0,9);k.torus_y('m3',.76,.1,0,-.8,0,9);put(.2,3.4,-.4,n0,tilt=.5)
    n0=len(k.parts);k.ball('m1',.8,1.05,.85,0,0,0,9,6,sub=3);k.loft('m2',[(-.7,0,.1,.85,.8),(.3,0,.12,1.02,.98),(1.25,0,.1,.55,.55)],9,a0=-.3*pi,a1=1.3*pi,thick=.14,sub=3)
    for q in(-1,1):k.bx('m4',.3,.09,.1,q*.3,.12,.78,.01);
    k.bx('m2',.16,.42,.2,0,-.12,.86,.03);k.bx('m4',.36,.06,.08,0,-.5,.74,.01);k.lathe('m3',[(.5,-1.4),(.36,-.8)],0,0,0,8,axis='y')
    for p in k.parts[n0:]:p[3].transform(Matrix.Rotation(-pi/2,4,'Y'))
    put(1.9,3.2,1.3,n0,1.05,tilt=-.25)
    n0=len(k.parts);k.loft('m2',[(-1.3,0,0,.35,.14),(-.6,0,0,.85,.4),(.4,0,0,1,.42),(1.2,0,0,.5,.2)],9,sub=3)
    for q in(-1,1):k.bx('m4',.42,.2,.16,q*.4,.25,.36,.02,rz=q*.25);k.lathe('m1',[(.16,0),(.08,.6),(0,.95)],q*.6,.9,0,5,axis='y')
    k.bx('m1',.2,.6,.26,0,-.1,.44,.04);k.bx('m4',.8,.24,.16,0,-.68,.34,.02)
    for p in k.parts[n0:]:p[3].transform(Matrix.Rotation(-pi/2,4,'Y'))
    put(3.6,3.5,.1,n0,1.1,tilt=.2)
    n0=len(k.parts);k.prism('m1',[(-.35,-1.8),(.35,-1.6),(.6,1.6),(.1,2),(-.5,1.5)],.16,0,b=0,sub=3);k.cy('m3',.45,.5,0,-2.1,0,8);put(5.1,3.3,-1,n0,tilt=.8)
def a_ribs(k):
    """arcate d'osso che si chiudono sull'acqua, con gocce di luce appese: un porto senza nessuno"""
    for i in range(5):
        z=-6+i*3;h=9.5-abs(i-2)*1.3;L=[]
        for sd in(-1,1):
            P=[(4.6+sd*w,y,z+S(y*.3)*.4) for w,y in((3.3,-.3),(3.5,h*.3),(2.9,h*.62),(1.6,h*.88),(.2 if sd<0 else .9,h))];Q=[]
            for j,p in enumerate(P):Q.append(p)
            for j in range(4):
                a,b=Vector(P[j]),Vector(P[j+1]);t=.5-.09*j;k.beam('m1' if (i+j)%2 else 'm2',a,b,t,t*1.35);k.rock('m1',t*.62,*b,sy=.9)
            k.rock('m3',.9,4.6+sd*3.3,0,z,sy=.55)
        k.beam('m4',(4.5,h,z),(4.5,h-1.6-.4*(i%2),z),.04);k.lathe('glow2',[(0,-.55),(.24,-.15),(.12,.25),(0,.5)],4.5,h-1.9-.4*(i%2),z,6,axis='y')
    P=[(5.4,8.2+S(i*.8)*.5,-6.4+i*1.6) for i in range(9)];
    for a,b in zip(P,P[1:]):k.beam('m3',a,b,.42)
    for p in P:k.beam('m2',p,(p[0]+.1,p[1]+.75,p[2]),.2)
    return dict(dist=1.6)
# ---------------------------------------------------------------- NUMEN: la stella che guarda (boss finale). Ogni gruppo e' un pezzo che si anima da solo
def arco(k,g,R,w,th,eyes,sz,seg=7):
    """un quarto d'anello nel piano XY: pietra a facce, bordi d'oro, solchi, orbite a mandorla su tutte e due le facce"""
    k.on(g);a0,a1=.035,pi/2-.035
    def sweep(m,prof,a0=a0,a1=a1,n=seg):
        bm=bmesh.new();V=[]
        for i in range(n+1):
            a=a0+(a1-a0)*i/n;V.append([bm.verts.new((C(a)*(R+r),S(a)*(R+r),z)) for r,z in prof])
        m2=len(prof)
        for A,B in zip(V,V[1:]):
            for j in range(m2):bm.faces.new((A[j],A[(j+1)%m2],B[(j+1)%m2],B[j]))
        bm.faces.new(V[0][::-1]);bm.faces.new(V[-1]);k.add(bm,m,.9)
    h=w/2;t=th/2
    sweep('st',[(-h,-t*.4),(-h*.78,-t),(h*.78,-t),(h,-t*.4),(h,t*.4),(h*.78,t),(-h*.78,t),(-h,t*.4)])
    for q in(-1,1):sweep('gold',[(q*h*1.0-.035,-t*.55),(q*h*1.0+.035,-t*.55),(q*h*1.0+.035,t*.55),(q*h*1.0-.035,t*.55)])
    A=[(i+.5)/eyes*pi/2 for i in range(eyes)]
    for a in A:
        for f in(-1,1):
            # orbita: anello a mandorla + sclera tonda che sporge
            for m,s1,z,q in(('goldd',1.3,t*.9,.05),('gold',1.14,t*1.0+.02,.045)):
                bm=bmesh.new();n=12;O=[];I=[]
                for i in range(n):
                    u=i*2*pi/n;x=C(u);y=S(u)*(1-.28*abs(C(u))**2);O.append((x*sz*.62*s1,y*sz*.36*s1));I.append((x*sz*.62*(s1-.2),y*sz*.36*(s1-.24)))
                vo=[bm.verts.new((x,y,z)) for x,y in O];vi=[bm.verts.new((x,y,z+q)) for x,y in I];vb=[bm.verts.new((x*.96,y*.96,z-.05)) for x,y in I]
                for i in range(n):j=(i+1)%n;bm.faces.new((vo[i],vo[j],vi[j],vi[i]));bm.faces.new((vi[i],vi[j],vb[j],vb[i]))
                bm.transform(Matrix.Translation((C(a)*R,S(a)*R,0))@Matrix.Rotation(a+pi/2,4,'Z')@Matrix.Rotation(0 if f>0 else pi,4,'Y'));k.parts.append((g,1,m,bm));bmesh.ops.triangulate(bm,faces=bm.faces[:])
            n0=len(k.parts);k.ball('glowS',sz*.5,sz*.26,sz*.26,0,0,0,10,6);k.parts[n0][3].transform(Matrix.Translation((C(a)*R,S(a)*R,f*t*.62))@Matrix.Rotation(a+pi/2,4,'Z'))
    for i in range(eyes+1):# solchi e borchie fra un occhio e l'altro
        a=max(a0+.05,min(a1-.05,i/eyes*pi/2))
        for f in(-1,1):n0=len(k.parts);k.box('ink',w*.62,.03,.02,0,0,0,0);k.parts[n0][3].transform(Matrix.Translation((C(a)*R,S(a)*R,f*(t+.004)))@Matrix.Rotation(a,4,'Z'))
    for a in(a0+.02,a1-.02):# fermagli
        n0=len(k.parts);k.box('gold',w*1.16,.1,th*1.5,0,0,0,.02);k.box('st',.12,.13,th*1.15,h*1.25,0,0,.02);k.box('st',.12,.13,th*1.15,-h*1.25,0,0,.02)
        for p in k.parts[n0:]:p[3].transform(Matrix.Translation((C(a)*R,S(a)*R,0))@Matrix.Rotation(a,4,'Z'))
def n_numen(k):
    k.ms=.05
    G=['arcA','arcB','arcC','iris','lid','big','irisB','irisC','pup','lidU','lidD','sock','fea','armU','armF','claw','shd'];k.off={g:(0,20+i*20,0) for i,g in enumerate(G)}
    arco(k,'arcA',2.62,.5,.2,3,.56,8);arco(k,'arcB',2.0,.4,.17,2,.46,7);arco(k,'arcC',1.45,.31,.14,2,.34,6)
    k.on('arcA')# denti di pietra verso fuori
    for a,l in((pi/4,.62),(pi/4-.3,.36),(pi/4+.3,.36)):
        n0=len(k.parts);k.prism('st',[(-.05,0),(.05,0),(.03,l*.6),(0,l),(-.03,l*.6)],.2,0,b=0,sub=1);k.parts[n0][3].transform(Matrix.Translation((C(a)*2.86,S(a)*2.86,0))@Matrix.Rotation(a-pi/2,4,'Z')@Matrix.Rotation(pi/2,4,'Y'))
    # iride piccola: raggio 1, a strati (guarda +z)
    k.on('iris')
    for m,z,rx,ry,q in(('glowD',0,1,1,10),('glowI',.05,.82,.82,10),('glowL',.1,.52,.52,8),('glowK',.14,.24,.78,8)):# solo la faccia davanti
        bm=bmesh.new();bm.faces.new([bm.verts.new((C(i*2*pi/q)*rx,S(i*2*pi/q)*ry,z)) for i in range(q)]);k.parts.append(('iris',1,m,bm));bmesh.ops.triangulate(bm,faces=bm.faces[:])
    # palpebra piccola: quarto di guscio (chiusa = copre dall'alto alla meta' davanti)
    k.on('lid');bm=bmesh.new();n=8;V=[]
    for i in range(4):
        b=-.12+i/3*(pi/2+.25);V.append([bm.verts.new((math.cos(u)*1.0,math.sin(u)*S(b)*.545,math.sin(u)*C(b)*.545)) for u in [j*pi/n for j in range(n+1)]])
    for A,B in zip(V,V[1:]):
        for j in range(n):
            f=[A[j],A[j+1],B[j+1],B[j]];bm.faces.new(f)
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4);k.parts.append(('lid',1,'stm',bm));bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update()
    if sum(f.normal.dot(f.calc_center_median()) for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    n0=len(k.parts);k.tube('gold',[(C(u)*1.02,-.075,S(u)*.56) for u in [j*pi/6 for j in range(7)]],.05,3)
    # grande occhio: globo, iride a raggi, ingranaggio interno, pupilla
    k.on('big');k.ball('glowS',.8,.8,.8,0,0,0,18,12)
    for v in k.parts[-1][3].verts:# davanti piatto: li' sta l'iride
        if v.co.z>.63:v.co.z=.63
    for i in range(9):# vene lilla sul globo
        a=i*2.4;P=[]
        for j in range(4):t=.62+j*.2+.06*S(i*3+j*2);P.append((C(a+.12*S(j*2+i))*S(t)*.812,S(a+.12*S(j*2+i))*S(t)*.812,C(t)*.812))
        k.tube('glowF3' if i%3 else 'glowI',P,.014,3)
    k.on('irisB');k.ringd('ink',(0,0,.0),(0,0,1),.5,.05,18);k.disc('glowD',(0,0,-.02),(0,0,1),.5,.04,18)
    for i in range(18):
        a=i*2*pi/18;L=.47 if i%2 else .43;bm=bmesh.new();d=.075;v=[bm.verts.new(p) for p in((C(a-d*.6)*.24,S(a-d*.6)*.24,.0),(C(a+d*.6)*.24,S(a+d*.6)*.24,.0),(C(a+d)*L,S(a+d)*L,.055),(C(a-d)*L,S(a-d)*L,.055))];bm.faces.new(v[::-1]);k.parts.append(('irisB',1,'glowI' if i%2 else 'glowF3',bm))
    k.on('irisC');k.ringd('glowL',(0,0,.05),(0,0,1),.235,.03,12)
    for i in range(12):a=i*pi/6;n0=len(k.parts);k.box('glowL',.05,.07,.03,0,0,0,0);k.parts[n0][3].transform(Matrix.Translation((C(a)*.285,S(a)*.285,.05))@Matrix.Rotation(a-pi/2,4,'Z'))
    k.on('pup');bm=bmesh.new();O=[(0,.27),(.07,.14),(.095,0),(.07,-.14),(0,-.27),(-.07,-.14),(-.095,0),(-.07,.14)];bm.faces.new([bm.verts.new((x,y,0)) for x,y in O][::-1]);k.parts.append(('pup',1,'glowK',bm));bmesh.ops.triangulate(bm,faces=bm.faces[:])
    # palpebre grandi con ciglia d'oro: chiuse a rotazione 0
    for g,q in(('lidU',1),('lidD',-1)):
        k.on(g);R=.9;n=14;W=[]
        for th,rev in((R,0),(R-.07,1)):
            bm=bmesh.new();V=[]
            for i in range(6):b=(-.03+i/5*(pi/2+.3));V.append([bm.verts.new((C(u)*th,q*S(u)*S(b)*th,S(u)*C(b)*th)) for u in [j*pi/n for j in range(n+1)]])
            for A,B in zip(V,V[1:]):
                for j in range(n):bm.faces.new((A[j],A[j+1],B[j+1],B[j]))
            bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4);k.parts.append((g,1,'st' if not rev else 'std',bm));bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update()
            sg=sum(f.normal.dot(f.calc_center_median()) for f in bm.faces)
            if (sg<0)!=bool(rev):bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
        k.tube('gold',[(C(u)*.9,-q*.02,S(u)*.9) for u in [j*pi/14 for j in range(15)]],.045,5)
        for j in range(1,8):
            u=j*pi/8;d=Vector((C(u)*.9,q*.3,S(u)*.9)).normalized();b=Vector((C(u)*.9,0,S(u)*.9));k.beam('gold',b,b+d*(.22+.08*S(u)),.05,.03)
        for bb,ww in((.45,.62),(.85,.7),(1.2,.6)):k.tube('goldd',[(C(u)*.915,q*S(u)*S(bb)*.915,S(u)*C(bb)*.915) for u in [pi/2-ww+j*ww/4 for j in range(9)]],.016,3)
    # castone dietro l'occhio: corona di lame di pietra e oro
    k.on('sock');k.ringd('st',(0,0,-.12),(0,0,1),.98,.14,16);k.ringd('gold',(0,0,.0),(0,0,1),.94,.05,16)
    for i in range(12):a=i*pi/6+.13;d=Vector((C(a),S(a),0));k.beam('gold' if i%3==0 else 'st',d*1.02+Vector((0,0,-.14)),d*(1.36 if i%3==0 else 1.2)+Vector((0,0,-.2)),.13,.06)
    # penna di fuoco: lunga 1, piatta, costola chiara, bordi scuri, punta sottile. Si allarga con la scala
    k.on('fea');n=7;L=[(.0,.012),(.1,.05),(.28,.105),(.5,.115),(.72,.085),(.88,.045),(1.0,.004)]
    def strip(m,f,z,y0=0,y1=1):
        bm=bmesh.new();V=[]
        for y,w in L:
            if y<y0 or y>y1:continue
            V.append([bm.verts.new((sx*w*f,y,z+.1*y*y+(.012 if sx==0 else 0))) for sx in(-1,0,1)])
        for A,B in zip(V,V[1:]):
            for j in(0,1):
                q=[A[j],A[j+1],B[j+1],B[j]];bm.faces.new(q);bm.faces.new([bm.verts.new(v.co-Vector((0,0,.004))) for v in q][::-1])
        k.parts.append(('fea',1,m,bm));bmesh.ops.triangulate(bm,faces=bm.faces[:])
    strip('glowF1',1.18,0);strip('glowF2',.92,.008);strip('glowF3',.52,.016,.0,.9);strip('glowF4',.18,.024,.0,.75)
    # braccia a lancia (lunghe 1 lungo y, centrate) e artiglio
    for g,w in(('armU',.16),('armF',.12)):
        k.on(g);k.loft('st',[(-.5,0,0,w*.55,w*.4),(-.3,0,0,w,w*.62),(.2,0,0,w*.8,w*.5),(.5,0,0,w*.5,w*.36)],6,sub=1);k.loft('gold',[(-.34,0,0,w*1.1,w*.75),(-.29,0,0,w*1.1,w*.75)],6,sub=1);k.loft('gold',[(.3,0,0,w*.85,w*.6),(.34,0,0,w*.85,w*.6)],6,sub=1);k.box('glowF3',w*.3,.5,w*1.3,0,-.03,0,0)
    k.on('claw');k.ball('st',.13,.13,.13,0,0,0,8,5,sub=1);k.torus_y('gold',.13,.03,0,.04,0,8)
    for a in(0,2.1,4.2):d=Vector((S(a),0,C(a)));k.beam('st',d*.08,d*.2+Vector((0,-.2,0)),.08,.06);k.beam('glowF3',d*.2+Vector((0,-.2,0)),d*.07+Vector((0,-.52,0)),.055,.04)
    k.on('shd');k.rock('st',.16,0,0,0,sy=1.5)
    return dict(dist=.7,ground=False,rays=64)
# ---------------------------------------------------------------- CASINO' DI ZARKO: tavolo verde, divisa da croupier, attrezzi dei cinque giochi
def z_casino(k):
    k.ms=.05
    G=['table','bowl','rotor','cup','die','slot','lever','chip','visor','vest','bow','shoe','ball'];k.off={g:(0,20+i*20,0) for i,g in enumerate(G)}
    # tavolo a mezzaluna: dietro dritto (li' sta Zarko), davanti curvo verso il cliente
    def moon(o,n=18):
        P=[]
        for i in range(n+1):
            a=pi*i/n;c,s=C(a),S(a);P.append((math.copysign(abs(c)**.55,c)*(1.78-o),-.05+s**.8*(.76-o)))
        return [(1.78-o,-.62+o*.4)]+P+[(-1.78+o,-.62+o*.4)]
    def slab(m,o,y0,y1):
        P=moon(o);bm=bmesh.new();A=[bm.verts.new((x,y0,z)) for x,z in P];B=[bm.verts.new((x,y1,z)) for x,z in P];n=len(P)
        for i in range(n):j=(i+1)%n;bm.faces.new((A[j],A[i],B[i],B[j]))
        top=bm.faces.new(B);bot=bm.faces.new(A[::-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);return k.add(bm,m,9)
    k.on('table');slab('woodD',.02,-.12,-.012);slab('wood',.06,-.02,.004);slab('feltD',.13,.0,.01);slab('felt',.155,.004,.014)
    P=moon(.03);k.tube('wine',[(x,.012,z) for x,z in P],.062,6);k.tube('cop',[(x*.985,-.085,z*.97) for x,z in P],.022,4)
    for i,(x,z) in enumerate(P):
        if 0<i<len(P)-1:k.ball('brass',.022,.022,.022,x*1.03,-.01,z*1.05,5,3)
    for sd in(-1,1):# portabicchieri d'ottone
        k.torus_y('brass',.1,.016,sd*1.5,.018,.1,12);k.cy('ink',.09,.012,sd*1.5,.012,.1,12)
    # roulette: catino e rotore
    k.on('bowl');k.lathe('wood',[(.7,0),(.84,.04),(.86,.12),(.8,.155),(.74,.14),(.66,.07),(.6,.055)],0,0,0,28,axis='y',cap=False);k.lathe('brass',[(.815,.15),(.8,.168),(.775,.155)],0,0,0,28,axis='y',cap=False);None
    for i in range(8):a=i*pi/4+.2;k.box('brass',.075,.018,.022,C(a)*.69,.108,S(a)*.69,.004,ry=-a+pi/4)
    k.on('rotor');k.lathe('cop',[(.33,.05),(.24,.085),(.12,.11),(.05,.17),(.028,.2)],0,0,0,16,axis='y',cap=False);k.ball('brass',.045,.045,.045,0,.225,0,8,5)
    for i in range(4):a=i*pi/2;k.beam('brass',(0,.17,0),(C(a)*.17,.19,S(a)*.17),.022);k.ball('brass',.028,.028,.028,C(a)*.18,.19,S(a)*.18,6,4)
    for i in range(19):a=(i+.5)*2*pi/19;k.box('brass',.12,.03,.01,C(a)*.4,.062,S(a)*.4,0,ry=-a)
    k.lathe('brass',[(.462,.05),(.462,.07),(.45,.07)],0,0,0,38,axis='y',cap=False);k.lathe('brass',[(.602,.055),(.602,.072),(.592,.07)],0,0,0,38,axis='y',cap=False)
    # bicchiere di rame capovolto (orlo a y 0)
    k.on('cup');k.lathe('cop',[(.165,.0),(.168,.03),(.15,.05),(.142,.2),(.128,.3),(.1,.335),(0,.345)],0,0,0,16,axis='y',cap=False);k.lathe('brass',[(.172,.0),(.178,.02),(.168,.04)],0,0,0,16,axis='y',cap=False);k.lathe('brass',[(.146,.17),(.154,.185),(.144,.2)],0,0,0,16,axis='y',cap=False);k.lathe('ink',[(.16,.004),(.14,.05),(0,.06)],0,0,0,12,axis='y',cap=False)
    k.disc('sand',(0,.346,0),(0,1,0),.045,.012,5)
    # dado: 1 su, 6 giu', 2 davanti, 5 dietro, 3 a destra, 4 a sinistra
    k.on('die');k.box('cream',.2,.2,.2,0,0,0,.03)
    F={1:((0,1,0),(1,0,0),(0,0,1)),6:((0,-1,0),(1,0,0),(0,0,1)),2:((0,0,1),(1,0,0),(0,1,0)),5:((0,0,-1),(1,0,0),(0,1,0)),3:((1,0,0),(0,1,0),(0,0,1)),4:((-1,0,0),(0,1,0),(0,0,1))}
    D={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(-1,0),(-1,1),(1,-1),(1,0),(1,1)]}
    for f,(n,u,v) in F.items():
        n,u,v=Vector(n),Vector(u),Vector(v)
        for a,b in D[f]:k.disc('coral' if f==1 else 'ink',n*.1035+u*a*.052+v*b*.052,n,.031 if f==1 else .021,.004,6)
    # macchina a rulli: finestra aperta al centro (y .5), corona a ventaglio, leva a destra
    k.on('slot')
    k.box('wine',1.56,.3,.62,0,.15,0,.03);k.box('woodD',1.66,.06,.7,0,.03,0,.015);k.box('wine',1.56,.2,.62,0,.86,0,.03)
    for sd in(-1,1):k.box('wine',.2,.5,.62,sd*.68,.53,0,.02);k.box('brass',.035,.56,.03,sd*.58,.52,.32,.006)
    for y in(.27,.77):k.box('brass',1.2,.035,.03,0,y,.32,.006)
    for x in(-.19,.19):k.box('brass',.026,.48,.03,x,.52,.325,.005)
    k.box('ink',1.16,.5,.04,0,.52,-.2,0);k.box('sand',.62,.13,.02,0,.14,.315,.01);k.box('ink',.5,.05,.03,0,.13,.316,0)
    k.fan('wine',[(-.62,0),(.62,0),(.5,.2),(.25,.33),(0,.38),(-.25,.33),(-.5,.2)],.12,0,.95,-.05);k.fan('brass',[(-.56,.02),(.56,.02),(.45,.18),(.22,.29),(0,.335),(-.22,.29),(-.45,.18)],.13,0,.95,-.05);k.fan('woodK',[(-.51,.04),(.51,.04),(.41,.16),(.2,.26),(0,.3),(-.2,.26),(-.41,.16)],.14,0,.95,-.05)
    st=[(S(i*pi/5)*(.11 if i%2==0 else .05),C(i*pi/5)*(.11 if i%2==0 else .05)) for i in range(10)][::-1];k.fan('glowP',st,.16,0,1.09,-.05)
    for i in range(9):a=pi*(i+.5)/9;k.ball('glowA',.026,.026,.026,C(a)*.6,.955+S(a)*.36,.03,6,4)
    k.cy('brass',.08,.06,.8,.4,0,10,axis='x')
    k.on('lever');k.beam('brass',(0,0,0),(.06,.5,0),.035);k.ball('coral',.075,.075,.075,.065,.55,0,9,6);k.ball('brass',.055,.055,.055,0,0,0,8,5)
    # gettone di polvere: stella a cinque punte, rosa, con stella crema in rilievo
    s5=lambda R,r:[(S(i*pi/5)*(R if i%2==0 else r),C(i*pi/5)*(R if i%2==0 else r)) for i in range(10)][::-1]
    k.on('chip');n0=len(k.parts);k.fan('brass',s5(.105,.066),.04,0,0,0,b=.008);k.fan('cream',s5(.062,.034),.05,0,0,0,b=.004)
    for p in k.parts[n0:]:p[3].transform(Matrix.Translation((0,.02,0))@Matrix.Rotation(-pi/2,4,'X'))
    # visiera verde da croupier, spinta indietro sulla fronte
    k.on('visor');k.loft('brass',[(-.035,0,0,.279,.239),(-.02,0,0,.279,.239)],16,thick=.02,sub=.3)
    bm=bmesh.new();n=12;A=[];B=[]
    for i in range(n+1):a=pi*(.08+.84*i/n);A.append(bm.verts.new((C(a)*.272,.0,S(a)*.232)));B.append(bm.verts.new((C(a)*.4,.05+.05*S(a),S(a)*.47)))
    for i in range(n):bm.faces.new((A[i+1],A[i],B[i],B[i+1]))
    r=bmesh.ops.solidify(bm,geom=bm.faces[:],thickness=.018);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);k.add(bm,'felt',.4)
    k.tube('brass',[(C(pi*(.08+.84*i/n))*.402,.05+.05*S(pi*(.08+.84*i/n)),S(pi*(.08+.84*i/n))*.472) for i in range(n+1)],.013,4)
    # gilet sopra la camicia a fiori (le maniche restano le sue)
    SH=[(.1,0,.03,.415,.375),(.3,0,.05,.42,.385),(.5,0,.03,.375,.325),(.68,0,.0,.345,.27),(.8,0,-.01,.3,.225)]
    k.on('vest');q=[(y,c,z,a+.022,b+.022) for y,c,z,a,b in SH[:4]]+[(.78,0,-.008,.29,.23)];v=k.loft('woodK',q,16,a0=pi*.5+.3,a1=pi*2.5-.3,thick=.03);k.loft('wine',[(.085,0,.028,.445,.405),(.125,0,.033,.447,.408)],16,a0=pi*.5+.3,a1=pi*2.5-.3,thick=.03)
    for sd in(-1,1):
        for y in(.2,.34,.48):k.patch('brass',v,(sd*.17,y,2),(0,0,-1),.024,.014,7)
        k.patch('wine',v,(sd*.26,.56,2),(0,0,-1),.05,.012,4,rot=.78,sq=1.3)
    k.on('bow')
    for sd in(-1,1):k.fan('coral',[(0,.02),(.075,.06),(.09,.0),(.075,-.06),(0,-.02)][::sd] if sd>0 else [(0,-.02),(-.075,-.06),(-.09,0),(-.075,.06),(0,.02)],.05,0,0,0)
    k.box('brass',.04,.05,.065,0,0,0,.008)
    # sabot delle carte
    k.on('shoe');k.box('woodD',.42,.16,.56,0,.08,0,.015);k.box('brass',.44,.02,.58,0,.165,0,.006);k.box('ink',.36,.05,.06,0,.035,.27,0);k.box('cream',.33,.02,.05,0,.03,.29,0);k.disc('glowP',(0,.176,0),(0,1,0),.09,.012,5)
    k.on('ball');k.ball('cream',.034,.034,.034,0,0,0,8,6)
    return dict(dist=.35,ground=False,rays=56)
# ---------------------------------------------------------------- TROFEI dei cinque boss, per la mensola dell'hangar (larghi circa 2.4, guardano +z)
def h_trofei(k):
    k.ms=.05;G=['t0','t1','t2','t3','t4'];k.off={g:(0,20+i*20,0) for i,g in enumerate(G)}
    def base():k.prism('ironD',[(-1.05,0),(1.05,0),(.9,.22),(-.9,.22)],1.1,0,b=.02,sub=1) if 0 else k.box('ironD',2.1,.2,1.1,0,.1,0,.04);k.box('gold',1.1,.12,.05,0,.1,.56,.01)
    def lean(n0,ax,a,p):
        for q in k.parts[n0:]:q[3].transform(Matrix.Translation(p)@Matrix.Rotation(a,4,ax))
    # Fameterna (7.10.0): la bocca di roccia con le zanne di calcare
    k.on('t0');base();cy=1.3
    n0=len(k.parts);k.lathe('rock',[(.95,-.45),(1.14,-.12),(1.08,.26),(.84,.4),(.7,.2),(.62,-.3)],0,0,0,9,axis='z',cap=False);k.lathe('rockD',[(1.12,-.2),(1.2,-.08),(1.14,.06)],0,0,0,9,axis='z',cap=False);k.disc('ironD',(0,0,-.2),(0,0,1),.68,.05,9);k.disc('glowY',(0,0,-.14),(0,0,1),.3,.05,7)
    lean(n0,'X',0,(0,cy,0))
    for i in range(7):a=i*2*pi/7+pi/2;d=Vector((C(a),S(a),0));o=Vector((0,cy,.34));k.beam('cream',o+d*.84,o+d*.42+Vector((0,0,.12)),.3,.04)
    for a in(.45,1.57,2.69):d=Vector((C(a),S(a),0));o=Vector((0,cy,-.05));k.beam('cream',o+d*1.08,o+d*1.46,.22,.04)
    for a in(1.0,2.14):k.ball('glowO',.13,.12,.1,C(a)*1.0,cy+S(a)*1.0,.36,6,4)
    # Candore (7.8.0): dodecaedro di luce indurita, con la corona di cinque punte d'oro
    k.on('t1');base();p=(1+5**.5)/2;n0=len(k.parts);bm=bmesh.new();N=[Vector((0,s*p,t)).normalized() for s in(-1,1) for t in(-1,1)]+[Vector((s,0,t*p)).normalized() for s in(-1,1) for t in(-1,1)]+[Vector((s*p,t,0)).normalized() for s in(-1,1) for t in(-1,1)]
    V=[Vector((a,b,c)) for a in(-1,1) for b in(-1,1) for c in(-1,1)]+[Vector(v) for s in(-1,1) for t in(-1,1) for v in((0,s/p,t*p),(s/p,t*p,0),(s*p,0,t/p))];V=[v.normalized() for v in V]
    for q,(R,sc,m) in enumerate(((.9,1,'iceD'),(.96,.8,'ice'))):
        for d in N:
            d=Vector((d.x,d.z,d.y)) if 0 else d;F=sorted(V,key=lambda v:-v.dot(d))[:5];c=sum(F,Vector())/5;u=(F[0]-c).normalized();w=d.cross(u);F.sort(key=lambda v:math.atan2((v-c).dot(w),(v-c).dot(u)))
            bm=bmesh.new();bm.faces.new([bm.verts.new((c+(v-c)*sc)*R) for v in F]);bm.normal_update()
            if bm.faces[:][0].normal.dot(d)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
            k.add(bm,m,9)
    lean(n0,'X',.2,(0,1.1,0));k.ball('glowY',.2,.2,.2,0,1.1,0,7,5)
    for i in range(5):a=i*2*pi/5+pi/2;k.beam('gold',Vector((C(a)*.34,1.98,S(a)*.34)),Vector((C(a)*.5,2.5,S(a)*.5)),.12,.03)
    # Dilago: massa verde che ha inghiottito una ruota
    k.on('t2');base()
    for x,y,z,r in((0,.8,0,.82),(-.6,.55,.1,.5),(.62,.6,.05,.52),(.15,1.45,-.05,.5),(-.3,1.25,.15,.42)):k.ball('gree' if r>.45 else 'greeD',r,r*.85,r*.75,x,y,z,9,6)
    n0=len(k.parts);k.lathe('ironD',[(.5,-.14),(.52,.14),(.34,.16),(.3,-.1)],0,0,0,10,axis='z',cap=False);k.disc('iron',(0,0,.05),(0,0,1),.32,.08,8);lean(n0,'Y',.35,(.28,.95,.5))
    for x,y,z,r in((-.55,.75,.46,.15),(-.2,1.5,.42,.11),(.65,.95,.42,.1),(-.75,.4,.42,.09),(.35,1.75,.28,.09)):k.ball('glowG',r,r,r,x,y,z,7,5)
    for x,h in((-.85,.45),(.9,.5),(-.35,.35),(.4,.3)):k.loft('gree',[(-.12,x,.42,.06,.05),(h*.5,x,.4,.1,.08),(h,x,.34,.14,.1)],6,sub=1)
    # Deriva: rostro di basalto spezzato
    k.on('t3');base();n0=len(k.parts)
    k.loft('bas',[(0,0,0,.72,.5),(.7,0,.02,.62,.46),(1.5,.02,.1,.36,.32),(2.15,.05,.28,.03,.03)],6,sub=1);k.loft('basD',[(-.05,-.5,-.1,.36,.3),(.75,-.58,-.05,.24,.2),(1.25,-.66,.05,.02,.02)],5,sub=1);k.loft('basD',[(-.05,.52,-.1,.34,.3),(.6,.6,-.05,.22,.18),(1.0,.68,.05,.02,.02)],5,sub=1)
    for P in(((-.1,.15,.5),(.08,.55,.49),(-.06,.9,.44),(.06,1.3,.38)),((.08,.55,.49),(.32,.8,.36)),((-.06,.9,.44),(-.28,1.1,.34))):
        for a,b in zip(P,P[1:]):k.beam('glowV',a,b,.075,.05)
    lean(n0,'X',.06,(0,.2,0))
    # Numen: un arco dell'anello col suo occhio
    k.on('t4');base();cy=1.25
    n0=len(k.parts);k.lathe('cream',[(1.0,-.16),(1.06,0),(1.0,.16),(.76,.16),(.72,0),(.76,-.16)],0,0,0,20,axis='z',cap=False);k.lathe('gold',[(1.07,-.05),(1.1,0),(1.07,.05)],0,0,0,20,axis='z',cap=False);k.lathe('gold',[(.75,.15),(.72,.19),(.68,.15)],0,0,0,20,axis='z',cap=False);lean(n0,'X',0,(0,cy,0))
    k.ball('cream',.46,.46,.4,0,cy,0,12,8);k.disc('glowO',(0,cy,.36),(0,0,1),.27,.05,12);k.disc('glowY',(0,cy,.4),(0,0,1),.16,.04,10);k.box('basD',.06,.26,.04,0,cy,.45,0)
    for i in range(12):a=(i+.5)*2*pi/12;d=Vector((C(a),S(a),0));k.beam('gold' if i%2 else 'glowY',Vector((0,cy,-.05))+d*1.06,Vector((0,cy,-.05))+d*(1.32 if i%2 else 1.22),.09,.06)
    for sd in(-1,1):k.beam('gold',(sd*.5,.18,0),(sd*.62,cy-.75,0),.1,.1)
    return dict(dist=.8,ground=False,rays=56)
MODELS=dict(r_bagger=('R',r_bagger),r_pump=('R',r_pump),r_still=('R',r_still),r_homes=('R',r_homes),r_cart=('R',r_cart),
 m_folk=('M',m_folk),m_niche=('M',m_niche),m_city=('M',m_city),m_vault=('M',m_vault),
 p_house=('P',p_house),p_glass=('P',p_glass),p_masks=('P',p_masks),p_gourd=('P',p_gourd),
 f_cooler=('F',f_cooler),f_turbine=('F',f_turbine),f_ash=('F',f_ash),f_pylon=('F',f_pylon),
 a_shell=('A',a_shell),a_relics=('A',a_relics),a_ribs=('A',a_ribs),
 n_numen=('N',n_numen),
 z_casino=('Z',z_casino),
 h_trofei=('H',h_trofei))

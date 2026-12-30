# LUOGHI (6.3.0): un modello = un'idea che si capisce in un colpo d'occhio. Stesse regole di mondi_modelli.py (x = distanza dalla strada, il fronte guarda -x, z lungo la strada).
# I pezzi "a nastro" (r_pipe, r_cliff, f_canal, r_rope, f_line) combaciano ripetuti ogni passo scritto nel commento.
def ring_pts(R,n,a0=0,a1=2*pi):return [(a0+(a1-a0)*i/n) for i in range(n+1)]
# ================================================================ ROBIGO
def r_pipe(k):
    """condotta su cavalletti lungo la strada (passo 18): un giunto ha ceduto e perde ancora essenza"""
    k.lathe('rust',[(.85,-9),(.85,2.2)],1.6,2.5,0,12,axis='z',cap=True);k.lathe('rustL',[(.85,3.6),(.85,9)],1.6,2.35,0,12,axis='z')
    for z in(-8.9,-4.5,0,2.1,3.7,6.4):k.lathe('iron',[(1.02,-.16),(1.02,.16)],1.6,2.5 if z<3 else 2.35,z,12,axis='z')
    k.lathe('oxide',[(.42,-9),(.42,9)],3.1,1.6,0,8,axis='z')
    for z in(-6.7,-1.6,5):
        for s in(-1,1):k.beam('iron',(1.6+s*1.5,-.2,z),(1.6+s*.5,1.8,z),.22)
        k.bx('iron',3.6,.22,.3,2.1,1.55,z,.02)
    k.torus_x('amber',.55,.08,10,x=.62,y=3.1,z=-3.2);k.beam('iron',(.62,3.1,-3.2),(1.3,2.9,-3.2),.12)
    k.lathe('glow',[(.7,2.15),(.6,3.65)],1.6,2.42,0,10,axis='z')
    k.loft('glow',[(2.0,1.5,2.9,.5,.4),(1.2,1.3,2.9,.36,.34),(.1,1.2,2.9,.6,.55)],8,sub=9);k.cy('glow',1.7,.07,1.2,.03,2.9,12);k.cy('glow',.8,.07,-.5,.03,4.3,9)
    k.drift('sand',5,7,1.5,2.8,-6);k.drift('sandD',4,6,1.1,3.2,7);return dict(dist=1.2)
def r_wheel(k):
    """la ruota di un escavatore gigante, sepolta a meta'"""
    n=12;c=(3.2,1.6,0)
    for R,t,m in((6.2,.5,'rust'),(4.9,.3,'oxide')):k.ringd(m,c,(1,0,0),R,t,20)
    k.cy('iron',1.3,1.8,2.3,1.6,0,14,axis='x');k.cy('amber',.6,2.1,2.15,1.6,0,8,axis='x')
    for i in range(6):a=i*pi/3+.2;k.beam('iron' if i%2 else 'rust',(3.2,1.6+C(a)*1,S(a)*1),(3.2,1.6+C(a)*6,S(a)*6),.5,.34)
    for i in range(n):
        a=i*2*pi/n
        if 1.6+C(a)*7<-1:continue
        k.bx('amberF' if i%4==0 else 'rustL',2.1,1.5,1.7,3.2,1.6+C(a)*7,S(a)*7,.12,rx=a)
        for q in(-.6,0,.6):k.prism('iron',[(-.18,0),(0,.7),(.18,0)],.3,3.2+q,y=1.6+C(a)*7.7,z=S(a)*7.7,b=0) if C(a)>.85 else None
    k.drift('sand',9,17,2.4,3.6,-1,n=9);k.drift('sandD',6,8,1.5,1.2,5);return dict(dist=2)
def strati(k,ph,Y,M,buco=None,cima='sandD',amp=1):
    """parete a strati lunga 17 m; buco = (z, mezza larghezza) dove si apre una galleria"""
    N=9
    for j in range(len(Y)-1):
        bm=bmesh.new();A=[];B=[]
        for i in range(N+1):
            z=-8.6+17.2*i/N;w=.55*S(i*2*pi/N*2+j+ph)+.35*S(i*2*pi/N+j*2+ph)
            if i in(0,N):w=.3*S(j*2)
            w*=amp
            hole=buco and abs(z-buco[0])<buco[1] and j<2
            A.append(bm.verts.new((Y[j][1]+w+(1.8 if hole else 0),Y[j][0],z)));B.append(bm.verts.new((Y[j+1][1]+w+(1.8 if hole and j<1 else 0),Y[j+1][0],z)))
        for i in range(N):bm.faces.new((A[i],A[i+1],B[i+1],B[i]))
        k.add(bm,M[j],9);bm.normal_update()
        if sum(f.normal.x for f in bm.faces)>0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    bm=bmesh.new();v=[bm.verts.new(p) for p in((2.6,11.5,-8.6),(2.6,11.5,8.6),(9,12.2,8.6),(9,12.2,-8.6))];bm.faces.new(v);k.add(bm,cima,9)
CLF=[(-.4,1.1),(2.2,.6),(2.5,1.3),(5.2,.9),(5.6,1.7),(8.2,1.4),(8.7,2.3),(11.5,2.8)];CLM=['sandD','sand','concD','sandD','sand','concD','sandD']
# 7.2.4 (richiesta utente: canyon meno pieno): roccia del colore della terra in fasce calme, uguale nelle tre pareti; UNA cosa da guardare per parete, in ferro scuro o luce
def r_cliff(k):
    """parete del canyon (passo 17) con la bocca di una galleria: puntelli, lampada accesa, binario"""
    strati(k,0,CLF,CLM,(-2.6,1.9));k.bx('dark',.3,3.6,3.2,2.3,1.6,-2.6,0)
    for z in(-4.3,-.9):k.bx('cloth',.5,4,.5,.35,1.8,z,.04)
    k.bx('cloth',.6,.55,4.4,.35,4,-2.6,.05);k.beam('cloth',(.4,3.3,-4.2),(.4,4,-3.4),.22);k.beam('cloth',(.4,3.3,-1),(.4,4,-1.8),.22)
    k.beam('iron',(.0,4.0,-2.6),(.0,3.3,-2.6),.06);k.ball('glowA',.3,.36,.3,0,3.05,-2.6,7,5)
    for x in(-3.1,-2.1):k.bx('iron',2.6,.1,.12,1,.07,x,0)
    for i in range(3):k.bx('oxide',.25,.08,1.7,.2+i*.8,.02,-2.6,0)
    k.drift('sand',4,7,1.2,.6,6);return dict(dist=2.2)
def r_cliffb(k):
    """parete del canyon: la vena d'essenza che nessuno ha finito di scavare, l'impalcatura e' crollata"""
    strati(k,1.9,CLF,CLM)
    P=[(.55,1.2,-6.6),(.35,3.0,-4.4),(.9,4.4,-2),(1.0,6.4,.4),(1.3,7.4,3.2),(1.9,9.4,5.4)]
    for a,b in zip(P,P[1:]):
        for q in range(2):u=Vector(a).lerp(Vector(b),(q+.3)/2);k.shard('glow',k.r(.4,.55),k.r(1.5,2.1),u.x+.25,u.y+k.r(-.3,.3),u.z,rx=k.r(-.8,.8),rz=k.r(.7,1.5),seg=5)
    for z in(3.4,7.0):k.beam('iron',(-.4,-.2,z),(-.3,2.5,z),.2)
    k.bx('cloth',1.3,.2,4.8,.1,2.5,5.2,.02,rx=.05)
    k.drift('sand',4,6,1.3,.6,-4.6);k.drift('sandD',3,5,.9,.4,5);return dict(dist=2.2)
def r_cliffc(k):
    """parete del canyon: l'ascensore della miniera, la cabina e' rimasta a mezza altezza con la luce accesa"""
    strati(k,3.7,CLF,CLM,(4.6,1.5));k.bx('dark',.3,3,2.4,2.2,1.3,4.6,0);k.bx('conc',.6,.5,3.4,.4,3.2,4.6,.05)
    for z in(-3.6,-1.2):
        for x in(-.9,.7):k.beam('iron',(x,-.2,z),(x,12.4,z),.24)
    for y in(3.4,9.6):k.beam('iron',(-.9,y,-3.6),(-.9,y,-1.2),.2)
    k.bx('iron',2.2,.4,3.2,-.1,12.5,-2.4,.05);k.cy('amber',.9,.2,-.9,13.3,-2.4,12,axis='x');k.cy('iron',.2,.5,-1.05,13.3,-2.4,6,axis='x')
    for z in(-2.9,-1.9):k.beam('dark',(-.1,7.6,z),(-.1,12.6,z),.06)
    k.bx('amberF',1.5,.2,2.1,-.1,5.2,-2.4,.03);k.bx('amberF',1.5,.2,2.1,-.1,7.6,-2.4,.03);k.bx('glowA',.5,.5,.5,-.1,7.1,-2.4,0)
    for z in(-3.4,-1.4):k.bx('amberF',1.4,2.3,.12,-.1,6.4,z,0)
    for z in(-7,-5.6):k.cy('rustL',.5,1.1,-.2,-.1,z,8);k.torus_y('iron',.52,.05,-.2,.5,z,8)
    k.drift('sand',4,6,1.1,.6,1.6);return dict(dist=2.2)
def r_rope(k):
    """teleferica del minerale (passo 24): pilone e secchi ancora pieni, fermi a mezz'aria"""
    k.truss('rust',(2.2,-.2,0),(2.2,9.6,0),1.3,6,.17,'iron');k.beam('rust',(.2,9.6,0),(4.2,9.6,0),.4);k.beam('iron',(.4,9.6,0),(2.2,8,0),.15);k.beam('iron',(4,9.6,0),(2.2,8,0),.15)
    for x in(.4,4):k.cy('amber',.45,.18,x-.09,9.95,0,10,axis='x')
    for x in(.4,4):
        P=[(x,10.35-1.6*(1-(z/12)**2)*1.0,z) for z in(-12,-8,-4,0)];P[-1]=(x,10.35,0)
        k.tube('dark',[(x,10.35,-12),(x,9.3,-9),(x,8.9,-6),(x,9.3,-3),(x,10.35,0)],.06,4);k.tube('dark',[(x,10.35,0),(x,9.3,3),(x,8.9,6),(x,9.3,9),(x,10.35,12)],.06,4)
    for x,z in((.4,-6),(4,6)):
        for q in(-.8,.8):k.beam('iron',(x,8.85,z),(x,7.3,z+q),.08)
        k.prism('rustL',[(-1.1,7.3),(1.1,7.3),(.75,5.9),(-.75,5.9)],1.5,x,z=z,b=.05,sub=3);k.bx('iron',1.66,.14,2.36,x,7.3,z,.03)
        for i in range(5):k.shard('glow',.22,k.r(.6,1.2),x+k.r(-.4,.4),7.1,z+k.r(-.7,.7),k.r(-.4,.4),k.r(-.4,.4),5)
    k.bx('concD',2.6,.7,2.6,2.2,.1,0,.1);k.drift('sand',5,5,1,3,1.6);return dict(dist=1.5)
def r_grave(k):
    """il campo dei minatori: un casco su ogni palo. Una lampada e' rimasta accesa"""
    n=0
    for i in range(3):
        for j in range(4):
            x,z=1+i*2.1+k.r(-.2,.2),-4.6+j*3+(i%2)*1.3+k.r(-.3,.3);h=2.1+k.r(-.2,.4)+i*.3;l=k.r(-.12,.12);n+=1
            k.beam('cloth',(x,-.2,z),(x+l,h,z+l),.2);k.beam('cloth',(x+l*.7,h*.66,z-.65),(x+l*.7,h*.66,z+.65),.16)
            k.ball('amber' if n%3 else 'amberF',.5,.46,.56,x+l,h-.02,z+l,8,4,top=0);k.cy('amberF',.66,.09,x+l,h-.04,z+l,8);k.cy('glowA' if n==6 else 'dark',.19,.16,x+l-.6,h+.14,z+l,7,axis='x')
            k.drift('sandL' if n%2 else 'sandD',1.7,2.6,.55,x+.9,z,n=4)
    return dict(dist=.9)
def r_tram(k):
    """la fermata dei minatori: l'orologio e' fermo, il vagone e' arrivato e nessuno e' sceso"""
    k.bx('conc',3.4,.4,11,1.9,.1,0,.08)
    for z in(-4.6,0,4.6):k.bx('rust',.3,4.2,.3,2.9,2.2,z,.03);k.beam('rust',(2.9,3.3,z),(1.2,4.2,z),.16)
    k.prism('rustL',[(-5.6,4.25),(-5.6,4.45),(5.6,4.45),(5.6,4.25)],3.6,1.8,b=.04,rz=.1);k.bx('brick',.2,2.2,8.6,3.1,1.5,0,.03)
    k.bx('oxide',.8,.14,3.2,2.3,.95,-2.4,.03);k.bx('oxide',.8,.14,3.2,2.3,.95,2.4,.03)
    # orologio
    k.bx('iron',.24,5.2,.24,.5,2.4,-6,.03);k.cy('iron',1.15,.5,.25,5.8,-6,16,axis='x');k.cy('glowA',.95,.1,.18,5.8,-6,16,axis='x');k.bx('dark',.05,.75,.12,.15,6.1,-6,0);k.bx('dark',.05,.12,.55,.15,5.82,-5.75,0)
    # vagone passeggeri mezzo sepolto
    n0=len(k.parts);k.bx('amberF',3,2.3,9.4,6.3,2.2,.6,.18);k.bx('conc',3.1,.5,9.6,6.3,3.55,.6,.16);k.bx('rust',3.06,.5,9.5,6.3,1.3,.6,.06)
    for i in range(5):k.bx('glowA' if i==3 else 'dark',.06,.95,1.15,4.78,2.65,-3.0+i*1.8,0)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((6.3,0,.6))@Matrix.Rotation(-.09,4,'Z')@Matrix.Rotation(.05,4,'X')@Matrix.Translation((-6.3,0,-.6)))
    # gamelle lasciate in fila sulla banchina
    for i in range(6):k.cy('rustL' if i%2 else 'cloth',.2,.36,.75,.3,-3.4+i*.75,7)
    k.drift('sand',7,8,1.9,7,4);k.drift('sandD',4,5,.8,2.4,5.6);return dict(dist=1.2)
def r_ladle(k):
    """la siviera: cola essenza nelle forme da quando non c'e' piu' nessuno a fermarla"""
    for z in(-3.4,3.4):
        for s in(0,4.4):k.beam('oxide',(1.2+s,-.2,z),(1.6+s*.82,8.4,z),.5)
        k.beam('rust',(1.5,8.4,z),(5.3,8.4,z),.6);k.beam('iron',(1.3,3,z),(5.4,6,z),.18);k.beam('iron',(5.5,3,z),(1.4,6,z),.18)
    k.beam('rust',(3.4,8.8,-4.2),(3.4,8.8,4.2),.8);k.bx('amber',.1,.4,7.4,2.98,8.8,0,0)
    for z in(-1.7,1.7):k.beam('dark',(3.4,8.6,z),(3.2,6.2,z*1.05),.2)
    n0=len(k.parts);k.lathe('iron',[(1.0,-1.5),(1.55,-1.1),(1.85,1.4),(1.85,1.7),(1.6,1.7),(1.5,1.2)],0,0,0,12,axis='y',cap=False);k.torus_y('oxide',1.88,.14,0,.9,0,12);k.cy('glow',1.55,.12,0,1.25,0,12)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((3.1,5.4,0))@Matrix.Rotation(.62,4,'Z'))
    k.loft('glow',[(6.2,1.5,0,.42,.6),(5.2,1.15,0,.3,.45),(2.6,1.05,0,.24,.34),(.7,1.05,0,.42,.5)],8,sub=9)
    for i,z in enumerate((-3.2,0,3.2)):k.bx('conc',2,.8,2.3,1.1,.3,z,.08);k.bx('glow',1.5,.1,1.8,1.1,.72,z,0)
    k.bx('brick',1.6,2.4,7.6,6.3,1.1,0,.1);k.drift('sand',5,8,1.4,7,1);return dict(dist=1.6)
def r_train(k):
    """la locomotiva del minerale uscita dai binari: il faro cerca ancora la strada"""
    for i in range(12):k.bx('oxide',2.4,.14,.36,2,.03,-7.6+i*1.35,.02,ry=.0 if i<8 else (i-7)*.06)
    for x in(1.2,2.8):k.bx('iron',.13,.16,11,x,.17,-2.6,.02)
    def loco(q):
        k.bx('iron',2.6,.6,6.6,0,.95,0,.08);k.lathe('rust',[(1.05,-3.1),(1.15,-2.9),(1.15,1.0)],0,2.2,0,12,axis='z')
        for z in(-2.2,-1,.2):k.lathe('oxide',[(1.2,-.08),(1.2,.08)],0,2.2,z,12,axis='z')
        k.bx('rustL',2.5,2.9,2.3,0,2.7,2.1,.12);k.bx('oxide',2.9,.24,2.8,0,4.2,2.1,.06);k.bx('dark',2.54,.95,1.2,0,3.2,2.0,.02);k.lathe('iron',[(.34,3.2),(.3,4.4),(.52,4.9),(.5,5.0)],0,0,-2.1,9,axis='y');k.ball('amber',.42,.42,.42,0,3.35,-.6,7,4)
        k.cy('iron',.52,.36,0,2.6,-3.2,10,axis='z');k.lathe('glowA',[(.44,-3.48),(.44,-3.4)],0,2.6,0,10,axis='z');k.prism('amberF',[(-4.2,.2),(-3.3,1.2),(-3.3,.2)],2.4,0,b=0)
        for s in(-1,1):
            for z in(-2,-.6,.8,2.2):k.cy('dark',.62,.22,s*1.3-.11,.6,z,12,axis='x');k.cy('amberF',.2,.26,s*1.3-.13,.6,z,6,axis='x')
            k.bx('iron',.12,.2,3.2,s*1.5,.6,-.6,.02)
    n0=len(k.parts);loco(0)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((1.6,.15,4.4))@Matrix.Rotation(.5,4,'Y')@Matrix.Rotation(-.1,4,'Z')@Matrix.Rotation(.06,4,'X'))
    for z,t in((-1.2,0),(-5.4,0)):
        k.prism('rustL' if t==0 and z<-3 else 'rust',[(-1.6,2.3),(1.6,2.3),(1.3,.8),(-1.3,.8)],2.2,2,z=z,b=.05,sub=3);k.bx('iron',2.34,.14,3.3,2,2.3,z,.03)
        for s in(-1,1):
            for q in(-1,1):k.cy('dark',.42,.2,2+s*.95-.1,.5,z+q*.9,9,axis='x')
        for i in range(7):k.shard('glow',.25,k.r(.7,1.4),2+k.r(-.7,.7),2.1,z+k.r(-1.2,1.2),k.r(-.4,.4),k.r(-.4,.4),5)
    k.drift('sand',5,8,1.3,4.6,5);return dict(dist=1.2)
def r_nest(k):
    """il nido: motori, lamiere e fari ricuciti dai batteri mangia-ferro. I fari ti guardano passare"""
    k.loft('oxide',[(-.3,3.4,0,3.4,4.6),(2,3.4,0,3,4),(4.4,3.5,.2,2.2,2.8),(6.4,3.6,.3,1.2,1.5),(7.6,3.6,.3,.4,.5)],11,sub=3)
    for i in range(26):
        a=k.r(1.6,4.7);y=k.r(.4,6);r=3.3*(1-y/9);x,z=3.4+C(a)*r*1.0,S(a)*r*1.3;m=['rust','rustL','iron','amberF','oxide'][i%5];k.bx(m,k.r(.15,.4),k.r(.7,1.7),k.r(.8,2),x,y,z,.03,rx=k.r(-.6,.6),ry=-a+k.r(-.3,.3),rz=k.r(-.4,.4))
    for y,z,r in((1.5,-1.9,.75),(2.3,1.6,.95),(4.1,-.4,.7),(3.4,-2.2,.45),(5.3,.8,.4),(.9,.5,.4)):
        x=3.4-3.15*(1-y/9.2)*math.sqrt(max(.1,1-(z/4.4)**2));k.cy('iron',r*1.25,.6,x-.35,y,z,9,axis='x');k.cy('glowA',r,.08,x-.4,y,z,9,axis='x');k.cy('dark',r*.36,.1,x-.44,y,z,7,axis='x')
    for i in range(6):a=2+i*.45;k.tube('dark',[(3.4+C(a)*2.4,4.6-i*.3,S(a)*3),(3.4+C(a)*3.6,2.4,S(a)*4.4),(3.4+C(a)*4.4,-.2,S(a)*5.6)],.16,5)
    for z in(-.9,0,.9):k.cy('iron',.2,1.6,3.6,7.0,z+.3,7)
    k.drift('sand',8,11,1.0,3.4,0,n=8);return dict(dist=1.3)
# ================================================================ MANES
def m_queue(k):
    """la processione: tutti in fila verso l'archivio, ognuno con la sua luce in mano. Fermi da allora"""
    for i in range(6):
        z=-6.3+i*2.5;x=1.7+.35*S(i*1.7);h=[2.9,2.6,3.0,1.8,2.8,2.7][i];figura(k,x,.0,z,h,arm=(1.15,1.15),ry=0,lean=.05,m='stl' if i%2 else 'st',md='stm')
        lx=x-.0;lz=z-.62*h/2.7
        if i!=4:k.bx('gr',.36,.08,.36,lx,h*.44,lz,0);k.bx('glow',.26,.38,.26,lx,h*.44+.24,lz,0);k.shard('gr',.24,.22,lx,h*.44+.44,lz,seg=4)
        k.drift('sn' if i%2 else 'snb',1.9,1.9,.42,x+.1,z+.1,n=4)
    for x,z,h,r in((3.4,-5,1.6,.4),(3.6,.4,2.3,.5),(3.3,5.2,1.3,.35)):k.shard('ic',r,h,x,-.2,z,k.r(-.1,.1),k.r(-.2,.1))
    return dict(dist=1)
def m_beacon(k):
    """il faro della tormenta: la luce gira ancora, per chi non e' mai tornato"""
    k.off={'mov':(3,10.3,0)};k.on('base');k.lathe('stl',[(2.3,-.3),(2.1,.8),(1.55,4.5),(1.25,8.6)],3,0,0,12,axis='y',sub=3);k.lathe('sn',[(1.75,2.9),(1.72,3.2)],3,0,0,12,axis='y')
    for y,r in((2.4,1.95),(5.2,1.58)):k.torus_y('id',r,.22,3,y,0,12)
    k.lathe('stm',[(1.2,8.5),(2.0,9.0),(2.0,9.25)],3,0,0,12,axis='y');k.lathe('ik',[(1.55,11.6),(1.7,11.8),(0,13.4)],3,0,0,10,axis='y');k.lathe('sn',[(1.3,12.3),(.0,13.6)],3,0,0,8,axis='y')
    for i in range(6):a=i*pi/3;k.beam('gr',(3+C(a)*1.4,9.2,S(a)*1.4),(3+C(a)*1.4,11.7,S(a)*1.4),.13);k.beam('stm',(3+C(a)*1.9,9.2,S(a)*1.9),(3+C(a)*1.9,9.9,S(a)*1.9),.09)
    k.torus_y('stm',1.9,.06,3,9.9,0,12);k.bx('gr',.4,2,1.2,.95,1.1,0,.03,rz=-.1);k.prism('stl',[(-1,0),(0,.7),(1,0)],.6,1,y=2.1,b=0)
    for i,(y,z) in enumerate(((4,.2),(6.6,-.1))):k.bx('glow',.2,.8,.5,1.5+i*.28,y,z,0)
    # ghiaccio portato dal vento, tutto da un lato
    for i in range(9):y=1+i*.9;k.shard('ic' if i%2 else 'il',.28,k.r(1.2,2.2),3+k.r(-.6,.6),y,1.6-i*.08,rx=1.25,rz=0,seg=5)
    k.drift('sn',7,7.5,1.5,3.4,1.2);k.drift('snb',4,4,.8,.8,-2)
    k.on('mov');k.cy('gr',.3,.4,0,-.9,0,8);k.ball('glow',.55,.75,.55,0,0,0,8,5)
    for s in(-1,1):k.loft('glow',[(s*.5,0,0,.3,.36),(s*2.6,0,0,.5,.62)][::s],7,sub=9,axis='z')
    return dict(dist=1.6)
def m_dinner(k):
    """una stanza senza piu' la parete: la tavola e' apparecchiata, la famiglia e' seduta, la lampada e' accesa"""
    k.bx('st',6.4,.5,8.4,3.6,.15,0,.08);k.bx('stm',.6,5.4,8.4,6.5,2.9,0,.08)
    for z in(-4,4):k.bx('stm',5.2,5.4,.6,4.1,2.9,z,.08)
    k.prism('sn',[(-5,5.5),(0,8.2),(5,5.5),(4.6,5.2),(0,7.5),(-4.6,5.2)],6.4,3.9,b=.05,sub=3);k.prism('std',[(-4.1,5.3),(0,7.6),(4.1,5.3)],.4,6.3,b=0)
    for z in(-1.9,1.9):k.bx('gr',.1,1.5,1.2,6.15,3.2,z,0);k.bx('ic',.14,1.3,1,6.12,3.2,z,0)
    k.bx('il',1.7,.18,4,3.1,1.6,0,.03)
    for z in(-1.6,1.6):k.bx('std',1.2,1.2,.2,3.1,.95,z,.02)
    for i,z in enumerate((-1.3,-.2,1.0)):k.cy('sn',.3,.07,2.75+.5*(i%2),1.7,z,8);k.cy('glow' if i==1 else 'ic',.1,.36,3.3,1.7,z+.35,6)
    figura(k,4.7,.35,-1.1,2.6,arm=(.9,1.0),ry=pi/2,m='sn',md='sns');figura(k,4.7,.35,1.1,2.5,arm=(1.1,.8),ry=pi/2,m='sn',md='sns');figura(k,3.0,.35,-2.9,2.5,arm=(1,1),ry=pi,m='sn',md='sns');figura(k,3.1,.35,2.7,1.5,arm=(1.4,1.2),ry=0,m='sn',md='sns')
    k.beam('gr',(3.1,6.9,0),(3.1,4.7,0),.05);k.shard('gr',.6,.5,3.1,4.55,0,seg=6);k.ball('glow',.34,.34,.34,3.1,4.4,0,7,5)
    for i in range(9):k.shard('il' if i%2 else 'ic',.16,-k.r(.7,1.9),.9+k.r(0,.3),5.4+(4-abs(i-4))*.5,-3.9+i*.98,seg=5)
    for x,z,h,r in((1.0,-4.9,3.2,.6),(1.2,4.9,4.4,.8),(5.8,5,5.6,1)):k.shard('ic' if h>4 else 'il',r,h,x,-.3,z,k.r(-.1,.1),k.r(-.1,.1))
    k.drift('sn',5,5,1.2,1.6,-3.8);k.drift('snb',4,4,.7,1.4,3.4);return dict(dist=.6)
def m_bell(k):
    """sotto la campana di vetro: l'ultimo albero, conservato con tutte le foglie"""
    k.cy('stm',3.6,.8,3.8,-.1,0,16);k.cy('stl',3.2,.4,3.8,.7,0,16);k.torus_y('st',3.15,.16,3.8,1.15,0,16)
    for i in range(8):
        a=i*pi/4+.2;P=[(3.8+C(a)*3*C(t),1.1+7.2*S(t)**.9 if t else 1.1,S(a)*3*C(t)) for t in(0,.45,.85,1.2,1.5)];
        for p,q in zip(P,P[1:]):k.beam('il',p,q,.13)
    for y,r in((3.6,2.8),(6.1,2.0)):k.torus_y('il',r,.08,3.8,y,0,16)
    k.ball('ic',.4,.4,.4,3.8,8.5,0,7,5);k.shard('ic',.2,.9,3.8,8.7,0)
    k.loft('stm',[(1,3.8,0,.55,.55),(2.4,3.9,.1,.32,.32),(4,3.8,0,.2,.2)],7,sub=9)
    for a,y,l in((.4,2.8,1.3),(2.3,3,1.4),(4.2,3.1,1.2),(5.4,3.6,1)):k.beam('stm',(3.85,y-.4,0),(3.8+C(a)*l,y+.9,S(a)*l),.14)
    for x,y,z,r in((3.8,5.2,0,1.25),(3,4.2,.9,.9),(4.6,4.3,.8,.9),(3.1,4.4,-1,.85),(4.7,4.6,-.7,.8)):k.rock('id' if r>1 else 'im',r,x,y,z,.85)
    for i in range(9):k.ball('glow',.1,.1,.1,3.8+k.r(-1.6,1.4),k.r(3.6,5.9),k.r(-1.5,1.5),5,3)
    k.bx('gr',.1,.6,1.8,.36,.5,0,0);k.bx('glow',.12,.08,1.3,.32,.5,0,0);k.drift('sn',5,8,.8,1.4,2.4);k.drift('snb',5,4,.6,5.6,-3);return dict(dist=1.2)
def m_shelf(k):
    """gli scaffali dell'archivio: ogni vaso un ricordo. Uno scaffale e' crollato e i ricordi si sono spenti"""
    def rack(x,z,ry,dead,h=9):
        n0=len(k.parts);k.bx('stm',1.4,h,.4,0,h/2-.2,-3,.05);k.bx('stm',1.4,h,.4,0,h/2-.2,3,.05);k.bx('std',.2,h,6,.6,h/2-.2,0,.02);k.prism('stl',[(-3.5,h-.2),(0,h+1),(3.5,h-.2)],1.7,0,b=.05,sub=3)
        for r in range(5):
            y=.4+r*(h-.8)/5;k.bx('stl',1.5,.18,5.8,0,y,0,.02)
            for c in range(6):
                if k.rnd.random()<.14:continue
                on=not dead and k.rnd.random()<.6;zz=-2.35+c*.94;k.cy('glow' if on else 'id',.3,.95,-.1,y+.1,zz,6);k.cy('gr',.2,.22,-.1,y+1.05,zz,6)
        for q in k.parts[n0:]:q[3].transform(Matrix.Translation((x,0,z))@Matrix.Rotation(ry,4,'Y')@(Matrix.Rotation(-.3,4,'Z') if dead else Matrix.Identity(4)))
    rack(2.4,-3.6,0,0);rack(3.4,3.8,.12,1,8)
    for z in(-6.2,-5.4):k.beam('st',(1.0,-.1,z),(2.0,7.6,z),.1)
    for i in range(11):k.beam('st',(1.05+i*.087,.6+i*.65,-6.2),(1.05+i*.087,.6+i*.65,-5.4),.07)
    for i in range(7):k.cy('id' if i%3 else 'ic',.28,.8,k.r(.3,1.6),.0,k.r(1.4,6.4),6)
    for i in range(7):k.shard('il' if i%2 else 'ic',.15,-k.r(.6,1.5),1.4,8.7,-6+i*.9,seg=5)
    k.drift('sn',5,6,1,2,.4);k.drift('snb',5,5,1.4,4.4,6.4);return dict(dist=1.1)
def m_boat(k):
    """la barca nel lago gelato: il pescatore aspetta, la lenza e' ancora nel buco"""
    k.loft('stm',[(-3.4,1.9,1.5,.08,.1),(-2.6,1.9,1.0,.65,.7),(-1,1.9,.8,1.05,.9),(1.2,1.9,.8,1.05,.9),(2.6,1.9,.95,.7,.75),(3.3,1.9,1.3,.12,.2)],10,sub=3,axis='z',flat=-1)
    for z in(-1.6,0,1.5):k.bx('stl',1.9,.12,.4,1.9,.95,z,.02)
    for s in(-1,1):k.tube('stl',[(1.9+s*.1,1.55,-3.35),(1.9+s*.72,1.02,-2.5),(1.9+s*1.08,.9,-.9),(1.9+s*1.08,.9,1.2),(1.9+s*.72,1.0,2.6),(1.9+s*.1,1.35,3.3)],.1,5)
    figura(k,1.9,.45,.6,2.7,arm=(1.1,.7),ry=pi/2,m='stl',md='st');k.beam('gr',(1.3,1.9,.45),(-.9,3.5,.2),.07);k.beam('sns',(-.9,3.5,.2),(-1.1,.05,.2),.03);k.cy('ik',.55,.05,-1.1,.02,.2,10);k.torus_y('il',.6,.1,-1.1,.05,.2,10)
    k.beam('gr',(1.9,1.4,-3.0),(1.9,3.3,-3.2),.1);k.beam('gr',(1.9,3.3,-3.2),(1.9,3.3,-3.8),.07);k.bx('glow',.36,.5,.36,1.9,2.9,-3.8,0);k.shard('gr',.34,.3,1.9,3.15,-3.8,seg=4)
    k.beam('stm',(3.4,.3,-1.9),(4.6,.1,2.4),.12);k.bx('stm',.36,.05,1,4.7,.1,2.9,0,ry=.25)
    for a in range(7):t=a*.9;k.bx('il',k.r(1,1.7),.3,k.r(.9,1.5),1.9+C(t)*2.3,.05,S(t)*3.9,.04,rx=k.r(-.35,.35),rz=k.r(-.35,.35),ry=t)
    k.drift('sn',2,3,.4,2,2.4,n=4);return dict(dist=1)
def m_tower(k):
    """il campanile: la campana si e' gelata a meta' rintocco, il ghiaccio e' cresciuto di traverso col vento"""
    k.bx('st',3.4,8,3.4,3,3.8,0,.12);k.bx('stl',3.9,.5,3.9,3,7.9,0,.1);k.bx('stl',3.7,.4,3.7,3,3.6,0,.08)
    for x in(-1,1):
        for z in(-1,1):k.bx('st',.7,3.2,.7,3+x*1.45,9.7,z*1.45,.06)
    k.bx('stl',4,.5,4,3,11.5,0,.1);k.lathe('id',[(2.7,11.7),(0,15)],3,0,0,4,axis='y',rot=pi/4);k.lathe('sn',[(1.75,12.95),(0,15.2)],3,0,0,4,axis='y',rot=pi/4)
    n0=len(k.parts);k.lathe('gr',[(1.15,-1.7),(1.0,-1.35),(.72,-.6),(.5,0),(.1,.15)],0,0,0,10,axis='y');k.ball('glow',.3,.3,.3,0,-1.8,0,6,4)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((3,11,0))@Matrix.Rotation(.6,4,'X'))
    k.bx('gr',.2,2.2,1.4,1.25,1.2,0,.02);k.prism('stl',[(-1.1,2.3),(0,3.1),(1.1,2.3)],.4,1.2,b=0);k.cy('stm',.8,.2,1.2,5.8,0,12,axis='x');k.bx('glow',.08,.6,.08,1.12,5.95,0,0);k.bx('glow',.08,.08,.4,1.12,5.75,.16,0)
    for i in range(13):k.shard(['il','ic','sn'][i%3],.26,k.r(1.2,2.6),3+k.r(-1.5,1.2),1.5+i*.62,1.6,rx=1.2+k.r(-.1,.15),rz=0,seg=5)
    k.drift('sn',7,8,2.2,3.6,2.2);k.drift('snb',4,4,.8,1,-2.6);return dict(dist=1.6)
# ================================================================ PERSONA
def p_totem(k):
    """il palo dei volti: quattro generazioni una sull'altra. L'ultima ha un occhio in piu', in alto"""
    k.loft('trd',[(-.3,2,0,1.1,1.1),(4,2,0,.85,.85),(9.4,2,0,.7,.7)],9,sub=3)
    maschera(k,1.05,1.5,0,2.9,2.6,'org',mouth='zig');maschera(k,1.1,4.0,0,2.5,2.3,'tr',horn=False,c3='org');maschera(k,1.15,6.3,0,2.8,2.4,'orgd');maschera(k,1.2,8.7,0,2.3,2.3,'wh',c2='pk',c3='org',horn=False)
    k.cy('glow',.3,.16,.72,10.2,0,8,axis='x')
    for s in(-1,1):
        k.prism('pk',[(0,-.2),(s*2.6,1.1),(s*2.9,.3),(s*.4,-1.0)][::s],.2,1.6,y=9.2,b=0);k.prism('org',[(0,-.2),(s*2.0,.5),(s*2.2,-.1),(s*.4,-.7)][::s],.2,1.6,y=6.6,b=0)
    for i in range(5):a=i*1.3;k.shard('pk' if i%2 else 'lf3',.3,1.5,2+C(a)*.3,9.8,S(a)*.45,C(a)*.1,-C(a)*.4+S(a)*.0,4)
    for z in(-2,2):k.cy('st',.5,.7,1.1,-.1,z,8);k.cy('glow',.3,.26,1.1,.6,z,7)
    k.tube('lf1',[(1.4,8.6,.8),(1.1,6,1.1),(1.5,3.4,1),(1,.8,1.4)],.09,4);k.drift('mos',5.5,6,.5,2.2,0);return dict(dist=1)
def p_facetree(k):
    """l'albero che fa i volti: le maschere crescono come frutti, qualcuna e' gia' matura e luminosa"""
    k.loft('tr',[(-.4,4,0,1.9,1.9),(1.2,3.9,.1,1.0,1.0),(4.6,3.6,0,.72,.72),(7,3.7,.1,.6,.6)],9,sub=3)
    B=[(-2.6,8.2,-3.4),(-1.6,8.8,2.8),(1.6,9.2,-3.6),(2.4,8.8,3),(-3,7.2,.2)]
    for x,y,z in B:k.tube('tr',[(3.7,5.6,0),(3.7+x*.5,y-.8,z*.5),(3.7+x,y,z)],.3,5);chioma(k,3.7+x*1.0,y+.8,z,1.7,3)
    chioma(k,3.7,10,0,2.3,5)
    for i,(x,y,z,s,m) in enumerate(((.9,5.9,-3.1,1.5,'org'),(1.6,5.1,-1.3,1.15,'wh'),(.5,5.3,.3,1.6,'orgd'),(1.7,6.1,2.0,1.2,'org'),(2.0,4.8,3.4,1.4,'wh'),(3.6,5.7,-4.0,1.2,'orgd'))):
        k.beam('lf1',(x+.2,y+s*.5,z),(x+.7,8.4,z*.95),.08);maschera(k,x,y-s*.5,z,s,s*1.15,m,rz=k.r(-.1,.1),horn=i%2==0,mouth='zig' if i%2 else 'zig')
    for x,z in((1.4,-3.8),(.9,1.9)):k.cy('mosd',.75,.12,x,.0,z,9);maschera(k,x-.1,.05,z,1.3,1.4,'tr',rz=.5,horn=False)
    k.ball('glow',.22,.22,.22,.6,3.9,-3.1,6,4);k.ball('glow',.22,.22,.22,.3,3.4,.3,6,4)
    for i in range(6):a=i*1.05;k.tube('tr',[(4+C(a)*1.2,1,S(a)*1.2),(4+C(a)*2.4,.3,S(a)*2.4),(4+C(a)*3.4,-.3,S(a)*3.6)],.28,5)
    k.drift('mos',8,9,.6,3.8,0);return dict(dist=1.4)
def p_bridge(k):
    """il villaggio sospeso: due tronchi, le case attorno e un ponte di corda con le lanterne accese"""
    for z,h in((-7,10.5),(7,11.5)):
        k.loft('tr',[(-.4,3.6,z,1.9,1.9),(1,3.6,z,1.25,1.25),(6,3.5,z,1.0,1.0),(h,3.6,z,.8,.8)],9,sub=3);chioma(k,3.6,h+.8,z,2.7,6)
        k.cy('trl',2.6,.28,3.6,4.9,z,12);k.lathe('orgd',[(1.7,5.2),(1.95,6.2),(1.6,7.3)],3.6,0,z,10,axis='y',sub=3);k.lathe('lf1',[(2.7,7.0),(1.5,8.2),(.7,8.8)],3.6,0,z,10,axis='y');k.lathe('lf2',[(2.0,7.9),(.8,9.1)],3.6,0,z,10,axis='y')
        k.cy('dark',.62,.12,1.62,6.1,z,9,axis='x');k.ringd('wh',(1.68,6.1,z),(1,0,0),.72,.1,10);k.cy('glow',.34,.1,1.58,6.1,z,7,axis='x')
        for i in range(5):a=pi*.5+i*pi/4;k.beam('trd',(3.6+C(a)*1,3.6,z+S(a)*1),(3.6+C(a)*2.4,4.9,z+S(a)*2.4),.18)
        for i in range(7):k.beam('trl',(1.9,.4+i*.62,z-.35),(1.9,.4+i*.62,z+.35),.1)
        for q in(-.38,.38):k.beam('trl',(1.9,0,z+q),(1.9,5,z+q),.1)
    P=[(3,5.05-1.3*(1-(z/4.6)**2),z) for z in(-4.6,-3.1,-1.55,0,1.55,3.1,4.6)]
    for a,b in zip(P,P[1:]):
        for i in range(3):q=Vector(a).lerp(Vector(b),(i+.5)/3);k.bx('trl',1.5,.1,.38,q.x,q.y,q.z,.02)
    for dx in(-.75,.75):
        k.tube('wh',[(p[0]+dx,p[1]+1,p[2]) for p in P],.05,4)
        for p in P[1:-1]:k.beam('wh',(p[0]+dx,p[1],p[2]),(p[0]+dx,p[1]+1,p[2]),.05)
    for p in P[1:-1:2]:k.beam('dark',(2.25,p[1]+1,p[2]),(2.25,p[1]+.55,p[2]),.04);k.ball('glow',.25,.32,.25,2.25,p[1]+.3,p[2],7,4)
    k.tube('lf1',[(3,3.8,0),(2.9,2.6,.2),(3.1,1.6,.1)],.07,4);k.drift('mos',6,6,.6,3.6,-7);k.drift('mosd',6,6,.6,3.6,7);return dict(dist=1.4)
def p_terrace(k):
    """i campi a gradoni: il raccolto cresce ancora da solo, lo spaventapasseri porta un volto"""
    for i in range(4):
        x=1.6+i*2.2;h=.7+i*1.15;k.bx('mosd',2.6,h+.6,13-i*1.3,x+.6,h/2-.3,0,.14);k.bx('st',.35,h*.62+.2,13-i*1.3,x-.75,h*.5,0,.05);k.bx('glow',.5,.08,12.4-i*1.3,x-.35,h+.02,0,0)
        for j in range(8-i):
            z=-5.4+i*.6+j*1.5;m=['org','pk','lf3','org'][i]
            for q in range(3):k.fan3('lf3' if q%2 else 'lf2',(x+.8,h,z),(C(q*2.1+j),1.1,S(q*2.1+j)),1.15,.22)
            k.ball(m,.3,.36,.3,x+.75,h+.95+.1*(j%2),z,6,4)
    x,z=.7,3.4;k.beam('trl',(x,0,z),(x,4.1,z),.2);k.beam('trl',(x,2.7,z-1.7),(x,2.9,z+1.7),.17);k.prism('wh',[(-1.5,2.85),(1.5,2.95),(.8,1.1),(-.7,1.2)],.2,x,z=z,b=0);maschera(k,x-.25,3.2,z,1.5,1.7,'org')
    for s in(-1,1):k.prism('orgd',[(0,0),(s*.3,-.6),(s*.0,-1.0)][::s],.12,x,y=2.8,z=z+s*1.6,b=0)
    k.drift('mos',4,5,.6,1,-4.6);return dict(dist=1.2)
def p_bloom(k):
    """il fiore che non ha smesso di crescere: sotto i petali c'e' ancora la porta di una casa"""
    k.loft('lf1',[(-.3,4,0,2.2,2.2),(1.5,4,0,1.9,1.9),(3.6,3.9,0,1.35,1.35),(5.2,3.8,0,1.6,1.6)],10,sub=3);k.bx('dark',.2,2.1,1.3,2.15,1.1,0,.02);k.ringd('wh',(2.1,2.2,0),(1,0,0),.7,.12,10);k.cy('glow',.42,.12,2.0,2.25,0,8,axis='x');k.bx('st',1.2,.2,1.9,1.5,.05,0,.03)
    for lay,(n,L,w,up,y,m) in enumerate(((7,4.6,1.7,.25,5.3,'pk'),(6,3.7,1.4,.85,5.6,'pk'),(5,2.4,1.0,1.7,5.9,'org'))):
        for i in range(n):
            a=i*2*pi/n+lay*.4;d=Vector((C(a),up,S(a))).normalized();o=Vector((3.8,y,0))+Vector((C(a),0,S(a)))*.9;t=o+d*L+Vector((0,-.7 if lay==0 else .1,0));q=Vector((-S(a),0,C(a)));m1=o+d*L*.55+Vector((0,.35,0));bm=bmesh.new()
            V=[bm.verts.new(p) for p in(o,m1+q*w*.8,t,m1-q*w*.8,m1+Vector((0,-.28,0)))];
            for f in((0,1,4),(1,2,4),(2,3,4),(3,0,4)):bm.faces.new([V[j] for j in f])
            W2=[bm.verts.new(v.co-Vector((0,.12,0))) for v in V]
            for f in((0,4,1),(1,4,2),(2,4,3),(3,4,0)):bm.faces.new([W2[j] for j in f])
            k.add(bm,m,9)
    k.ball('org',1.1,.7,1.1,3.8,6.2,0,9,5)
    for i in range(9):a=i*.7;k.ball('glow',.16,.16,.16,3.8+C(a)*.9,6.95+.25*(i%2),S(a)*.9,5,3);k.beam('wh',(3.8+C(a)*.5,6.4,S(a)*.5),(3.8+C(a)*.9,6.95,S(a)*.9),.06)
    for i in range(5):a=pi*.55+i*.55;k.fan3('lf2',(4+C(a)*1.6,.6,S(a)*1.6),(C(a),.5,S(a)),2.8,.8)
    k.drift('mos',8,8,.6,4,0);return dict(dist=1.4)
def p_lotus(k):
    """le case sull'acqua: ogni foglia una casa, ogni casa una lanterna"""
    k.cy('lfd',5,.05,4.2,.0,0,16)
    for x,z,r,h in((2.3,-3.4,2.1,1.0),(5,.4,2.5,1.25),(2.2,3.6,1.8,.9)):
        k.loft('lf2',[(.05,x,z,r*.92,r*.92),(.3,x,z,r,r),(.24,x,z,r*.7,r*.7)],14,sub=9);
        for i in range(7):a=i*2*pi/7+.2;k.beam('lf3',(x,.3,z),(x+C(a)*r*.9,.34,z+S(a)*r*.9),.09)
        k.lathe('wh',[(r*.42,.3),(r*.5,.3+h*.9),(r*.44,.3+h*1.6)],x,0,z,9,axis='y',sub=3)
        for i in range(8):a=i*pi/4;k.shard('pk' if i%2 else 'org',r*.24,h*1.7,x+C(a)*r*.42,.2+h*1.5,z+S(a)*r*.42,rx=S(a)*.75,rz=-C(a)*.75,seg=4)
        k.ball('glow',r*.24,h*.45,r*.24,x,.3+h*2.1,z,8,5);k.cy('dark',h*.34,.1,x-r*.52,.35+h*.8,z,8,axis='x');k.cy('glow',h*.2,.1,x-r*.55,.35+h*.8,z,6,axis='x')
    k.beam('trl',(3.1,.32,-2),(4,.32,-1.1),.4,.1);k.beam('trl',(3,.32,2.7),(3.7,.32,1.9),.4,.1)
    for i in range(6):x,z=k.r(.3,7),k.r(-6,6);k.tube('lf1',[(x,-.1,z),(x+.1,1.8,z),(x+.3,3,z+.2)],.07,4);k.ball('orgd',.12,.42,.12,x+.3,3.1,z+.2,5,3)
    return dict(dist=1)
def p_drum(k):
    """i tamburi portano le notizie da un albero all'altro: il mazzuolo batte ancora, da solo"""
    k.off={'mov':(.9,5.6,-.1)};k.on('base')
    for z in(-2.6,2.6):k.beam('trd',(1.3,-.2,z*1.25),(2.4,6.4,z*.9),.4);k.beam('trd',(4,-.2,z*1.25),(2.6,6.4,z*.9),.36)
    k.beam('tr',(2.5,6.4,-3.4),(2.5,6.4,3.4),.5)
    k.lathe('orgd',[(1.7,-1.4),(2.05,0),(1.7,1.4)],2.7,3.5,0,14,axis='x',sub=3);k.lathe('wh',[(1.62,-1.46),(1.62,-1.36)],2.7,3.5,0,14,axis='x');k.ringd('trl',(1.35,3.5,0),(1,0,0),1.72,.13,14);k.ringd('pk',(1.22,3.5,0),(1,0,0),.95,.1,12);k.cy('pk',.32,.05,1.18,3.5,0,8,axis='x')
    for i in range(12):a=i*pi/6;k.beam('wh',(1.4,3.5+C(a)*1.72,S(a)*1.72),(3.9,3.5+C(a+.26)*1.72,S(a+.26)*1.72),.05)
    for z in(-1.7,1.7):k.beam('wh',(2.5,6.2,z),(2.7,5.1,z*.75),.09)
    for x,z,r,h in((1.6,-4.6,.8,1.6),(1.4,4.4,.65,2.1),(3.2,4.9,.8,1.5)):k.lathe('tr',[(r*.75,0),(r,h*.6),(r*.9,h)],x,0,z,10,axis='y',sub=3);k.cy('wh',r*.86,.07,x,h,z,10);k.torus_y('pk',r*.95,.07,x,h*.82,z,10)
    for s in(-1,1):k.prism('pk',[(0,0),(s*1.4,1.5),(s*1.7,.5),(s*.5,-.6)][::s],.16,2.5,y=6.5,z=s*2.9,b=0)
    k.ball('glow',.25,.3,.25,2.3,6.95,0,6,4);k.drift('mos',6,8,.5,2.6,0)
    k.on('mov');k.beam('trl',(0,0,0),(.1,-2.3,.1),.14);k.ball('org',.36,.36,.36,.1,-2.4,.1,7,5);k.beam('trl',(0,0,0),(1.5,.7,.1),.12);return dict(dist=1.1)
# ================================================================ FAVILLA
def f_lamps(k):
    """il viale dei lampioni: tutti spenti tranne uno"""
    k.bx('bsl',.5,.7,17,.2,.05,0,.06)
    for i in range(4):
        z=-6.6+i*4.4;lit=i==2;n0=len(k.parts);k.cy('bn',.34,.5,0,-.1,0,8);k.cy('bnd',.13,5.6,0,.3,0,7);k.tube('bnd',[(0,5.7,0),(-.25,6.5,0),(-1,6.75,0),(-1.6,6.4,0)],.11,5)
        k.lathe('bn',[(.1,.55),(.62,.1),(.62,0)],-1.6,5.9,0,8,axis='y');k.ball('glow3' if lit else 'bsd',.44,.5,.44,-1.6,5.65,0,8,5)
        if lit:k.lathe('glow',[(.5,.02),(.5,.0)],-1.6,5.98,0,8,axis='y')
        M=Matrix.Translation((1.6,0,z))@(Matrix.Rotation(-.42,4,'X')@Matrix.Rotation(-.2,4,'Z') if i==0 else Matrix.Rotation(k.r(-.05,.05),4,'X'))
        for q in k.parts[n0:]:q[3].transform(M)
    k.cy('glow',1.5,.05,.1,.03,2.2,14)
    for z in(-3,5.6):k.bx('bn',.8,.14,2.4,3.1,.8,z,.03);k.bx('bnd',.6,.8,.2,3.1,.3,z-.9,.02);k.bx('bnd',.6,.8,.2,3.1,.3,z+.9,.02);k.bx('bn',.14,.8,2.4,3.5,1.3,z,.03)
    k.drift('ash',4,7,.8,3.4,-3);k.drift('ash',4,6,.6,3,6);return dict(dist=1)
def f_canal(k):
    """l'acquedotto del fuoco (passo 16): la lava correva nelle case come acqua. La paratoia non chiude piu'"""
    for z in(-6,-2,2,6):k.bx('bsl',1.8,4.6,1.1,2,2.1,z,.1);k.bx('bn',2.2,.4,1.5,2,4.3,z,.05)
    for z in(-8,-4,0,4):
        n=5
        for i in range(n):a,b=pi*i/n,pi*(i+1)/n;k.prism('bsl',[(z+2-C(a)*1.5,4.4+S(a)*1.2),(z+2-C(b)*1.5,4.4+S(b)*1.2),(z+2-C(b)*2.0,5.9),(z+2-C(a)*2.0,5.9)][::-1],1.6,2,b=0,sub=9) if z<4 or i<n else None
    k.bx('bsl',2.6,.5,16.1,2,6,0,.03);k.bx('bn',.4,.8,16.1,.75,6.5,0,.03);k.bx('bn',.4,.8,16.1,3.25,6.5,0,.03);k.bx('glow2',2.1,.1,16.1,2,6.62,0,0)
    for i in range(5):k.bx('glow3' if i%2 else 'glow',.5,.05,1.8,2+k.r(-.5,.5),6.7,-6.4+i*3.2,0)
    k.bx('bnd',.3,2.4,.3,.7,7.6,.9,.02);k.bx('bnd',.3,2.4,.3,.7,7.6,3.1,.02);k.bx('bn',.4,.35,2.7,.7,8.8,2,.03);k.bx('bsd',.16,1.3,1.9,.7,7.7,2,.02);k.torus_x('bn',.5,.08,10,x=.45,y=8.8,z=2)
    k.loft('glow',[(6.5,.45,2,.12,.85),(5.4,-.05,2,.13,.7),(2.5,-.25,2,.13,.6),(.1,-.3,2,.4,1.0)],8,sub=9);k.cy('glow2',1.9,.06,-.4,.03,2,12)
    for i in range(7):k.rock('bs' if i%2 else 'cr',k.r(.4,.8),k.r(-.6,4.6),.05,k.r(-7,7))
    return dict(dist=1.4)
def f_core(k):
    """il reattore: una stella chiusa in gabbia per dare luce alle citta'. Il guscio si e' crepato, dentro e' rimasta una brace"""
    k.cy('bsl',4.4,.7,4.6,-.1,0,16);k.cy('bn',3.9,.3,4.6,.6,0,16);k.ball('glow2',2.5,2.5,2.5,4.6,4.6,0,12,8);c=Vector((4.6,4.6,0))
    for i in range(3):
        for j in range(7):
            if (i*7+j)%5==3 or (i==1 and j in(3,)):continue
            a0,a1=j*2*pi/7+.05,(j+1)*2*pi/7-.05;b0,b1=-pi/2+.35+i*.83,-pi/2+.35+(i+1)*.83-.08;bm=bmesh.new();V=[]
            for r in(2.75,3.0):
                for a,b in((a0,b0),(a1,b0),(a1,b1),(a0,b1)):V.append(bm.verts.new(c+Vector((C(a)*C(b),S(b),S(a)*C(b)))*r))
            for f in((4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)):bm.faces.new([V[q] for q in f])
            k.add(bm,'bsl' if (i+j)%3 else 'bnd',9)
    for i in range(4):
        a=i*pi/2+pi/4;P=[(4.6+C(a)*r,y,S(a)*r) for r,y in((4.2,.6),(4.4,3.4),(3.7,6.8),(2.0,8.8))]
        for p,q in zip(P,P[1:]):k.beam('bn',p,q,.55,.4)
        k.ball('bnd',.5,.5,.5,*P[1],7,5)
    k.cy('bn',2.2,.4,4.6,8.7,0,12);k.cy('bnd',.4,2.4,4.6,9,0,8);k.ball('glow',.3,.3,.3,4.6,11.5,0,6,4)
    for i in range(5):k.bx('bn',.9,.25,2.6,.4+i*.35-.6,.0+i*.13,0,.02) if i<3 else None
    for s in(-1,1):k.tube('bnd',[(4,1,s*3),(2.6,.6,s*5),(1.6,.3,s*7)],.35,7)
    k.drift('ash',6,6,1,7.4,4);return dict(dist=1.6)
def f_mirror(k):
    """il campo degli specchi: guardano tutti il punto dove una volta c'era il sole"""
    for i,(x,z,s) in enumerate(((1.6,-6,1),(4.6,-3.4,1.1),(1.7,-.4,1),(4.8,2.6,1.1),(1.8,5.6,1))):
        n0=len(k.parts);k.box('bnd',.2,3.2,4,0,0,0,.06,sub=9);k.box('bn',.1,2.9,3.7,-.12,0,0,0,sub=9)
        for q in(-.62,.62):k.box('bsd',.05,2.9,.09,-.2,0,q*1.5,0,sub=9)
        k.box('bsd',.05,.09,3.7,-.2,0,0,0,sub=9)
        if i in(1,3):k.box('glow',.05,.5,1.1,-.22,.72,.2,0,sub=9)
        fall=i==4;M=Matrix.Translation((x,1.0 if fall else 3.4*s,z))@Matrix.Rotation(.45,4,'Y')@Matrix.Rotation(-1.15 if fall else -.72,4,'Z')@Matrix.Scale(s,4)
        for q in k.parts[n0:]:q[3].transform(M)
        k.beam('bnd',(x+.4,-.2,z),(x+.2,(1.0 if fall else 3.2*s),z),.26);k.cy('bsl',.6,.4,x+.4,-.1,z,8)
    k.drift('ash',5,8,.6,3.6,0);k.drift('ash',4,5,.7,1.8,6.4);return dict(dist=1.2)
def f_suntower(k):
    """la torre del sole: raccoglieva la luce di tutti gli specchi. In cima e' rimasto un filo di brace"""
    k.loft('bsl',[(-.3,3.4,0,1.9,1.9),(3,3.4,0,1.25,1.25),(10,3.4,0,.8,.8),(12.4,3.4,0,1.2,1.2)],8,sub=9)
    for i in range(4):a=i*pi/2+.4;k.prism('bn',[(1.0,-.2),(3.2,-.2),(.9,5.6)],.4,3.4,ry=a,b=0,sub=9)
    for y in(4.4,7.2,9.6):k.torus_y('bnd',1.4-y*.05,.16,3.4,y,0,10)
    k.cy('bnd',1.7,.4,3.4,12.3,0,12);k.cy('glow2',1.15,1.7,3.4,12.7,0,10)
    for i in range(8):a=i*pi/4;k.beam('bn',(3.4+C(a)*1.35,12.6,S(a)*1.35),(3.4+C(a)*1.35,14.6,S(a)*1.35),.24)
    k.cy('bnd',1.7,.4,3.4,14.5,0,12)
    for i in range(9):a=i*2*pi/9;k.beam('bn',(3.4+C(a)*1.6,14.9,S(a)*1.6),(3.4+C(a)*2.9,16,S(a)*2.9),.16)
    k.bx('bsd',.3,2,1.2,1.5,1,0,.02,rz=-.15);k.drift('ash',7,7,1,3.4,2);return dict(dist=1.6)
def f_swing(k):
    """il cortile dei giochi: un'altalena si muove ancora, forse e' il vento"""
    k.off={'mov':(1.7,4.6,1.5)};k.on('base')
    for z in(-3.4,3.6):k.beam('bn',(.5,-.2,z),(1.7,4.8,z*.96),.22);k.beam('bn',(2.9,-.2,z),(1.7,4.8,z*.96),.22)
    k.beam('bn',(1.7,4.7,-3.9),(1.7,4.7,4.1),.26)
    for q in(-.5,.5):k.beam('bnd',(1.7,4.6,-1.4+q),(1.7,1.2 if q>0 else 2.4,-1.4+q*.7),.06)
    k.bx('crl',.6,.1,1.3,1.7,1.4,-1.35,.02,rx=.8)
    # scivolo
    for z in(5.2,6.2):k.beam('bn',(4.6,-.1,z),(4.6,3.2,z),.16)
    for i in range(6):k.beam('bnd',(4.6,.4+i*.5,5.2),(4.6,.4+i*.5,6.2),.08)
    k.prism('bsl',[(5.1,0),(5.1,.14),(6.3,.14),(6.3,0)],4.6,2.5,y=1.5,b=0,rz=.66)
    k.tube('bs',[(5.4,-.3,-4.4),(5.3,2.6,-4.2),(5.7,5.4,-4.6)],.34,6);k.tube('bs',[(5.35,3,-4.3),(4.3,4.7,-3.6),(4.1,6.2,-3.9)],.18,5);k.tube('bs',[(5.5,4,-4.4),(6.8,5.6,-5),(6.9,6.9,-4.7)],.16,5)
    k.ball('crl',.38,.38,.38,.4,.3,-3,8,5);k.bx('bsl',.4,1,9.6,6.6,.4,0,.05);k.drift('ash',7,9,.5,3,0,n=8);k.drift('ash',3,3,.6,5.4,3)
    k.on('mov')
    for q in(-.5,.5):k.beam('bnd',(0,0,q),(0,-3.4,q),.07)
    k.bx('crl',.6,.12,1.3,0,-3.4,0,.02);return dict(dist=1)
def f_stack(k):
    """le ciminiere: il fumo si e' fermato in cielo ed e' diventato pietra. E' lui che ha spento il sole"""
    for i,(x,z,h,r) in enumerate(((2.4,-3.6,8.6,.95),(4.8,-.2,10.6,1.15),(2.6,3.6,7.4,.9))):
        k.lathe('bsl',[(r*1.25,-.3),(r,h*.5),(r*.82,h),(r*.95,h+.1),(r*.95,h+.5)],x,0,z,10,axis='y',sub=3)
        for y in(.45,.72):k.torus_y('crl',r*(1.1-.28*y),.12,x,h*y,z,10)
        k.cy('glow2',r*.74,.12,x,h+.44,z,9)
        for j in range(5):k.rock('ash' if j%2 else 'bnd',r*(1.15+j*.36),x+j*.55+k.r(-.2,.2),h+1.1+j*1.35,z+j*.75*(1 if i%2 else .8),.8)
    k.bx('bsl',5.4,2.6,10.5,4,1.1,0,.12);k.bx('bnd',5.7,.3,10.8,4,2.5,0,.05)
    for i in range(5):k.bx('glow2' if i in(1,3) else 'bsd',.1,1.1,1.1,1.28,1.2,-4+i*2,0)
    k.drift('ash',5,8,1.1,1.6,2);return dict(dist=1.8)
def f_line(k):
    """la linea della corrente (passo 24): i cavi portano ancora scintille verso case che non ci sono"""
    for s in(-1,1):k.beam('bn',(2+s*1.4,-.2,-.9),(2+s*.35,8.6,-.25),.2);k.beam('bn',(2+s*1.4,-.2,.9),(2+s*.35,8.6,.25),.2);k.beam('bnd',(2+s*1.2,1.8,-.8),(2-s*.8,5,.5),.1);k.beam('bnd',(2+s*.8,5,-.5),(2-s*.5,8,.3),.1)
    k.beam('bn',(2,8.4,0),(2,10.6,0),.26)
    for y,l in((8.6,2.6),(10.2,1.9)):
        k.beam('bn',(2-l,y,0),(2+l,y,0),.24)
        for s in(-1,1):
            x=2+s*l*.92;k.cy('bnd',.2,.6,x,y-.7,0,7);k.ball('glow3',.2,.2,.2,x,y-.8,0,6,4)
            k.tube('bnd',[(x,y-.8,-12),(x,y-1.9,-8.5),(x,y-2.3,-6),(x,y-1.9,-3.5),(x,y-.8,0)],.06,4);k.tube('bnd',[(x,y-.8,0),(x,y-1.9,3.5),(x,y-2.3,6),(x,y-1.9,8.5),(x,y-.8,12)],.06,4)
    for z in(-8.5,4.4):k.ball('glow',.16,.16,.16,2-2.6*.92,8.6-1.9,z,5,3)
    k.bx('bsl',3.6,.6,2.8,2,0,0,.08);k.drift('ash',4,4,.7,3,1);return dict(dist=1.4)
# ================================================================ AUGURA (pietra lunare, nessuna mano: solo cio' che torna)
def a_basin(k):
    """il calice: un fiore di pietra che si riempie d'essenza e trabocca"""
    k.loft('m3',[(-.6,3.4,0,1.6,1.6),(1.2,3.4,0,.85,.85),(2.8,3.4,0,1.2,1.2)],10,sub=9);k.lathe('m2',[(1.1,2.6),(2.4,3.6),(2.9,4.6),(2.6,4.5),(2.1,3.8)],3.4,0,0,14,axis='y',cap=False);k.cy('glow2',2.45,.1,3.4,4.25,0,14)
    for i in range(8):a=i*pi/4;k.shard('m1' if i%2 else 'm2',.75,3.4,3.4+C(a)*2.3,3.4,S(a)*2.3,rx=S(a)*.62,rz=-C(a)*.62,seg=5)
    for a in(2.5,3.5,4.6):x,z=3.4+C(a)*2.7,S(a)*2.7;k.loft('glow',[(4.5,x,z,.2,.26),(2.4,x+C(a)*.35,z+S(a)*.35,.15,.2),(.1,x+C(a)*.45,z+S(a)*.45,.4,.45)],7,sub=9);k.cy('glow',1.0,.05,x+C(a)*.5,.03,z+S(a)*.5,10)
    k.lathe('glow3',[(.35,4.3),(.12,6.5),(0,8.4)],3.4,0,0,8,axis='y');k.ball('glow2',.3,.3,.3,3.4,7.2,0,6,4)
    for i in range(6):a=i*1.1;k.rock('m4' if i%2 else 'm3',k.r(.5,1),3.4+C(a)*2.4,-.1,S(a)*2.6)
    return dict(dist=1.3)
def a_mirror(k):
    """schegge di cielo: lastre che galleggiano e riflettono una stella diversa ciascuna"""
    for i,(x,y,z,w,h,ry,rz) in enumerate(((1.6,3.4,-4.2,2.6,4.8,.5,-.12),(4.2,5.4,-.8,3.4,6.2,.2,.1),(1.5,2.4,2.4,2,3.2,.75,.2),(5.4,3.4,4.6,2.8,5.0,.45,-.2),(2.6,7.6,3.4,1.5,2.2,.3,.4))):
        P=[(-.5,-.36),(-.12,-.5),(.42,-.4),(.5,.12),(.2,.5),(-.3,.38)];n0=len(k.parts)
        k.prism('m1',[(a*w,b*h) for a,b in P],.34,0,b=.04,sub=9);k.prism('shr',[(a*w*.88,b*h*.88) for a,b in P],.06,-.19,b=0,sub=9)
        k.prism('glow2',[(-.06*w,0),(0,.3*h),(.06*w,0),(0,-.3*h)][::-1],.05,-.24,b=0,sub=9);k.prism('glow3',[(-.24*w,0),(0,.04*h),(.24*w,0),(0,-.04*h)][::-1],.05,-.26,b=0,sub=9)
        for q in range(3):k.box('glow',.05,.09,.09,-.24,k.r(-.3,.3)*h,k.r(-.3,.3)*w,0,sub=9)
        for q in k.parts[n0:]:q[3].transform(Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rz,4,'X'))
        for q in range(3):k.shard('m2',.16,.5,x+k.r(-.7,.7),y-h*.62-k.r(0,.6),z+k.r(-.8,.8),k.r(0,3),k.r(0,3),4)
    return dict(dist=1.2,ground=False)
def isola(k,r=2.6):
    k.loft('m3',[(-3.4,.3,.2,.1,.1),(-2.2,.1,.1,r*.42,r*.4),(-.9,0,0,r*.8,r*.76),(0,0,0,r,r*.95),(.25,0,0,r*.9,r*.86)],10,sub=9);k.cy('m1',r*.86,.16,0,.2,0,10)
    for i in range(5):a=i*1.26;k.tube('m4',[(C(a)*r*.5,-1.2,S(a)*r*.5),(C(a)*r*.55,-2.4,S(a)*r*.5),(C(a)*r*.4+.2,-3.6-k.r(0,.9),S(a)*r*.45)],.07,4)
    for i in range(4):k.ball('glow',.12,.12,.12,k.r(-1.4,1.4),-k.r(1.2,2.6),k.r(-1.4,1.4),5,3)
def a_islr(k):
    """un'isola con quello che resta di Robigo: la pompa, diventata pietra"""
    isola(k);k.beam('m2',(-.8,.3,-.9),(0,3.2,0),.26);k.beam('m2',(.8,.3,-.9),(0,3.2,0),.26);k.beam('m2',(-.8,.3,.9),(0,3.2,0),.26);k.beam('m2',(.8,.3,.9),(0,3.2,0),.26)
    n0=len(k.parts);k.bx('m1',.4,.5,4.6,0,0,0,.05);k.prism('m2',[(-2.2,.8),(-2.7,.3),(-2.7,-.8),(-2.2,-.6)],.5,0,b=0);k.bx('m3',.9,.8,.8,0,-.1,2.0,.05)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((0,3.4,0))@Matrix.Rotation(.24,4,'X'))
    k.beam('m4',(0,2.3,-2.4),(0,.3,-1.9),.08);k.cy('glow2',.35,.5,0,.3,-1.8,8);return dict(dist=1,ground=False)
def a_islm(k):
    """un'isola con quello che resta di Manes: chi era in fila, con la sua luce"""
    isola(k,2.4);
    for x,z,h in((-.3,-.7,2.7),(.4,.8,2.3)):k.loft('m2',[(.2,x,z,.62,.62),(h*.55,x,z,.42,.42),(h*.75,x,z,.5,.4),(h*.82,x,z,.2,.2)],8,sub=9);k.ball('m1',.3,.36,.3,x,h*.92,z,7,5);k.beam('m2',(x-.2,h*.66,z),(x-.8,h*.5,z-.1),.16);k.bx('glow2',.26,.36,.26,x-.9,h*.5+.1,z-.1,0)
    for x,z,h in((1.3,-.8,2.2),(1.0,-1.4,1.4),(-1.2,1.3,1.2)):k.shard('m1',.3,h,x,.2,z,k.r(-.2,.2),k.r(-.2,.2))
    return dict(dist=1,ground=False)
def a_islp(k):
    """un'isola con quello che resta di Persona: un volto, e un germoglio che riprova"""
    isola(k,2.5);n0=len(k.parts);k.loft('m2',[(-1.6,0,0,.3,.5),(-1,0,0,.45,1.1),(.4,0,0,.5,1.4),(1.3,0,0,.4,1.0),(1.7,0,0,.2,.4)],10,sub=9)
    for s in(-1,1):k.cy('wet',.34,.2,-.62,.35,s*.55,7,axis='x');k.cy('glow2',.15,.1,-.66,.35,s*.55,6,axis='x');k.shard('m1',.25,1.4,0,1.2,s*.9,rx=s*.6,seg=4)
    k.prism('wet',[(-.6,-.6),(-.3,-.35),(0,-.6),(.3,-.35),(.6,-.6),(0,-1)],.12,-.5,b=0);k.cy('glow3',.13,.1,-.52,1.1,0,6,axis='x')
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((0,1.9,0))@Matrix.Rotation(-.16,4,'X'))
    k.tube('m3',[(1.1,.2,-1.1),(1.2,1.2,-1.2),(1.0,2.1,-1.4)],.09,5);k.fan3('m1',(1.0,2.1,-1.4),(-.6,.7,-.4),1,.35);k.fan3('m1',(1.0,2.0,-1.4),(.7,.7,.3),1,.35);k.ball('glow',.14,.14,.14,1,2.3,-1.4,5,3);return dict(dist=1,ground=False)
def a_islf(k):
    """un'isola con quello che resta di Favilla: il lampione, ancora acceso"""
    isola(k,2.3);k.cy('m2',.4,.5,0,.2,0,8);k.cy('m3',.15,4.2,0,.6,0,7);k.tube('m3',[(0,4.7,0),(-.2,5.4,0),(-.8,5.6,0),(-1.3,5.3,0)],.12,5);k.lathe('m1',[(.1,.5),(.55,.1),(.55,0)],-1.3,4.85,0,8,axis='y');k.ball('glow3',.4,.46,.4,-1.3,4.65,0,8,5)
    k.bx('m2',.7,.14,1.9,.9,.85,.9,.03);k.bx('m3',.5,.6,.2,.9,.5,.2,.02);k.bx('m3',.5,.6,.2,.9,.5,1.6,.02);k.bx('m2',.14,.7,1.9,1.25,1.25,.9,.03);return dict(dist=1,ground=False)
def a_whale(k):
    """lo scheletro del gigante: qualcosa che nuotava qui prima di ogni civilta'"""
    P=[(3.6,1.4+2.3*S(max(0,min(1,(z+9)/16))*pi)**.8,z) for z in(-9,-6.6,-4.2,-1.8,.6,3,5.4,7.6)]
    for p,q in zip(P,P[1:]):k.beam('m2',p,q,.6,.5)
    for i,p in enumerate(P[1:-1]):
        r=1.6+1.5*S((i+1)/7*pi);k.shard('m1',.26,1.0,p[0],p[1]+.2,p[2],rx=-.3,seg=4)
        for s in(-1,1):
            Q=[(p[0],p[1],p[2]),(p[0]+s*r*.75,p[1]-.1,p[2]+.2),(p[0]+s*r,p[1]*.45,p[2]+.5),(p[0]+s*r*.72,-.4,p[2]+.6)]
            for a,b,t in zip(Q,Q[1:],(.36,.32,.24)):k.beam('m1',a,b,t)
    k.loft('m1',[(-9.0,3.6,1.5,.9,.8),(-10.4,3.5,1.7,1.35,1.2),(-12.2,3.4,1.2,1.0,.75),(-14.2,3.3,.6,.35,.3)][::-1],9,sub=9,axis='z');k.loft('m2',[(-14,3.3,-.1,.4,.18),(-11.6,3.4,-.1,1.1,.25),(-9.6,3.5,.3,1.0,.3)],8,sub=9,axis='z')
    for s in(-1,1):k.cy('wet',.42,.24,3.4+s*1.05-.12,1.9,-10.9,8,axis='x');k.ball('glow2',.18,.18,.18,3.4+s*1.15,1.9,-10.9,6,4)
    k.beam('m2',P[-1],(3.4,.6,9.4),.34);k.shard('m2',.5,2.2,3.4,.2,9.6,rx=.9,seg=5)
    for i in range(6):k.rock('m4',k.r(.4,.8),3.4+k.r(-3,3),-.1,k.r(-8,8))
    return dict(dist=1.4)
def a_lid(k):
    """la palpebra: uno sguardo di pietra che affiora dal mare. Sbatte, piano"""
    k.off={'mov':(2.6,2.9,0)};k.on('base');k.ball('m1',2.3,2.3,2.6,3.2,2.9,0,14,9);k.cy('glow2',1.25,.2,.95,2.9,0,14,axis='x');k.cy('wet',.72,.14,.82,2.9,0,12,axis='x');k.cy('glow3',.2,.1,.75,3.3,-.35,6,axis='x')
    k.loft('m3',[(-.6,3.6,0,3.0,4.4),(.9,3.6,0,2.6,3.8),(1.7,3.4,0,2.55,3.3)],13,sub=9)
    for i in range(7):a=pi*.62+i*pi*.76/6;k.shard('m2',.26,1.7,3.4+C(a)*2.6,1.5,S(a)*3.2,rx=S(a)*.9,rz=-C(a)*1.15,seg=4)
    for i in range(7):k.rock('m4' if i%2 else 'm3',k.r(.5,1),k.r(.4,5),-.1,(-4.6 if i%2 else 4.4)+k.r(-.7,.7))
    k.tube('glow',[(1.2,1.2,-2.8),(1.0,.6,-3.6),(.6,.05,-4.4)],.09,4);k.tube('glow',[(1.2,1.2,2.6),(.9,.6,3.5),(.5,.05,4.2)],.09,4)
    k.on('mov');n0=len(k.parts);k.ball('m2',2.75,2.75,3.05,.6,0,0,14,6,top=.12)
    for i in range(7):a=pi*.66+i*pi*.68/6;k.shard('m3',.24,1.5,.6+C(a)*2.7,.35,S(a)*3.0,rx=S(a)*1.2,rz=-C(a)*1.35,seg=4)
    return dict(dist=1.4)
def a_coral(k):
    """l'albero d'essenza: cresce dal fondo, le gocce salgono invece di cadere"""
    def ramo(p,d,L,r,n):
        q=p+d*L;k.beam('m1' if n%2 else 'm2',p,q,r,r*.9)
        if n==0:k.ball('glow3' if k.rnd.random()<.4 else 'glow2',.24,.3,.24,q.x,q.y+.2,q.z,6,4);return
        for s in(-1,1):e=Vector((d.x+s*k.r(.15,.6),d.y+k.r(-.05,.3),d.z+s*k.r(.4,.85))).normalized();ramo(q,e,L*k.r(.66,.82),r*.68,n-1)
    k.loft('m3',[(-.5,3,0,1.5,1.5),(.5,3,0,.75,.75),(1.6,3,0,.5,.5)],8,sub=9);ramo(Vector((3,1.3,0)),Vector((0,1,.05)).normalized(),2.3,.75,4)
    for i in range(8):k.ball('glow',.12,.2,.12,3+k.r(-1.6,1.6),k.r(7.4,11),k.r(-3,3),5,3)
    for i in range(5):a=i*1.25;k.rock('m4',k.r(.4,.8),3+C(a)*1.9,-.1,S(a)*2)
    return dict(dist=1)
# ================================================================ NATURA (7.8.0, richiesta utente: Robigo deserto e roccia, Manes ghiacciai; niente costruzioni)
def colonna(k,L,M,x,z,ax=1,az=1,seg=9,nz=.16,tw=0,cap=None):
    """roccia a strati: L = [(quota, raggio, dx, dz)], M = un materiale per fascia; contorno irregolare uguale su tutti gli strati, cosi' si legge come una massa sola"""
    J=[1+k.r(-nz,nz) for _ in range(seg)];R=[]
    for j in range(len(L)-1):
        bm=bmesh.new();V=[]
        for q in(j,j+1):
            y,r,dx,dz=(L[q]+(0,0))[:4];V.append([bm.verts.new((x+dx+C(i*2*pi/seg+tw*y)*r*ax*J[i],y,z+dz+S(i*2*pi/seg+tw*y)*r*az*J[i])) for i in range(seg)])
        for i in range(seg):e=(i+1)%seg;bm.faces.new((V[0][i],V[1][i],V[1][e],V[0][e]))
        if j==len(L)-2:bm.faces.new(V[1][::-1])
        k.add(bm,M[j%len(M)],9);bm.normal_update()
        c=Vector((x,0,z))
        if sum(f.normal.dot(Vector((f.calc_center_median().x-x,0,f.calc_center_median().z-z))) for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
        if j==len(L)-2 and cap:
            bm=bmesh.new();y,r,dx,dz=(L[-1]+(0,0))[:4];v=[bm.verts.new((x+dx+C(i*2*pi/seg+tw*y)*r*ax*J[i]*1.04,y+.02,z+dz+S(i*2*pi/seg+tw*y)*r*az*J[i]*1.04)) for i in range(seg)];t=bm.verts.new((x+dx,y+r*.12,z+dz))
            for i in range(seg):bm.faces.new((v[i],t,v[(i+1)%seg]))
            k.add(bm,cap,9);bm.normal_update()
            if sum(f.normal.y for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
RSM=['sandD','sand','concD','sand','sandL']
def r_mesa(k):
    """altopiano isolato: base di detriti, pareti a fasce, cima piatta"""
    colonna(k,[(-.2,7.2),(1.6,5.6),(2,5),(5,4.7),(5.4,5.1),(8.4,4.6),(8.9,4.9),(10.2,4.6)],['sandD','sandD','sand','concD','sand','concD','sandL'],6,0,.9,1.35,11,.13,cap='sandL')
    colonna(k,[(-.2,3),(1.2,2.1),(3.6,1.8),(4,2),(5,1.8)],RSM,3.2,8.6,1,1.1,8,.15,cap='sandL')
    k.drift('sand',7,10,1.4,1.4,-5);k.drift('sandD',6,7,1,1,6);return dict(dist=2.4)
def r_spire(k):
    """tre pinnacoli con il cappello di roccia dura"""
    for x,z,h,r in((2.6,-2.6,7.4,1),(4,1.2,9.6,1.25),(1.9,3.6,4.6,.8)):
        colonna(k,[(-.2,r*1.9),(h*.12,r*1.25),(h*.34,r),(h*.5,r*.78),(h*.66,r*.92),(h*.8,r*.6),(h*.84,r*1.25),(h*.94,r*1.3),(h,r*.85)],['sandD','sand','concD','sand','sandL','concD','sandD','sandD'],x,z,1,1,8,.14,cap='sandL')
    k.drift('sand',7,11,1.3,2.4,0);return dict(dist=1.8)
def r_arco(k):
    """arco di roccia scavato dal vento, di fianco alla strada"""
    N=9;P=[(3+S(i*pi/N)*.4,-.3+S(i*pi/N)*7.2,-6+12*i/N) for i in range(N+1)];W=[2.1,1.6,1.35,1.2,1.15,1.1,1.15,1.3,1.7,2.3]
    for i in range(N):
        bm=bmesh.new();V=[]
        for q in(i,i+1):
            c=Vector(P[q]);t=(Vector(P[min(N,q+1)])-Vector(P[max(0,q-1)])).normalized();u=Vector((1,0,0));v=t.cross(u);V.append([bm.verts.new(c+u*C(a*2*pi/7)*W[q]*1.15*(1+.13*S(a*3+q))+v*S(a*2*pi/7)*W[q]*(1+.12*C(a*5+q*2))) for a in range(7)])
        for a in range(7):e=(a+1)%7;bm.faces.new((V[0][a],V[1][a],V[1][e],V[0][e]))
        k.add(bm,['sandD','sand','concD','sand','sandL','sand','concD','sand','sandD'][i],9);bm.normal_update();c=(Vector(P[i])+Vector(P[i+1]))/2
        if sum(f.normal.dot(f.calc_center_median()-c) for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    for z in(-7,7):k.drift('sand',6,7,1.5,3,z)
    for x,z,r in((1.2,-3,.7),(4.6,2,.9),(1.6,1.4,.45)):k.rock('sandD',r,x,.2,z)
    return dict(dist=2)
def r_lame(k):
    """strati ribaltati: lame di roccia che escono inclinate dalla sabbia"""
    for i,(z,h,w) in enumerate(((-5,3.4,3),(-2.6,5.2,3.6),(0,6.4,4),(2.7,4.6,3.4),(5,2.8,2.6))):
        n=len(k.parts);k.prism('sand' if i%2 else 'concD',[(-w*.5,-1),(w*.5,-1),(w*.42,h*.6),(w*.05,h),(-w*.3,h*.72)],.85,3,b=.06);bm=k.parts[n][3];bm.transform(Matrix.Translation((0,0,z))@Matrix.Rotation(.42,4,'X'))
    k.drift('sand',8,13,1.3,2.6,.5);k.rock('sandD',.8,.8,.1,-3.6);k.rock('concD',.55,.9,.1,3.4);return dict(dist=1.8)
def r_massi(k):
    """massi tondi e ciottoli"""
    for m,r,x,z in(('sand',1.5,1.8,0),('concD',1,.6,1.9),('sandD',.75,2.8,-2),('sandL',.5,.3,-1.5),('sand',.35,1.2,3)):k.rock(m,r,x,r*.35,z,.75)
    k.drift('sandD',4.5,6,.7,1.5,0);return dict(dist=1)
def r_muro(k):
    """parete del canyon, solo roccia (passo 17)"""
    strati(k,.8,CLN,CLM,amp=.45);k.drift('sand',4,8,1.4,.5,-3);k.drift('sandD',4,5,1,.5,5);k.rock('sandD',.9,-.3,.2,1.5);return dict(dist=2.2)
def m_monte(k):
    """monte ghiacciato: spigoli blu, neve in cima"""
    for x,z,h,r,sd in((7,0,13,6.4,0),(5,7.4,8.4,4.2,2),(6,-7.6,9.6,4.6,4)):
        seg=7;J=[1+.2*S(i*2.4+sd) for i in range(seg)]
        def an(y,q):return [(x+C(i*2*pi/seg+sd)*r*q*J[i],y,z+S(i*2*pi/seg+sd)*r*q*J[i]) for i in range(seg)]
        for A,B,M in((an(-.3,1),an(h*.34,.68),('id','im')),(an(h*.34,.68),[(p[0],h*(.62+.07*(i%2)),p[2]) for i,p in enumerate(an(0,.36))],('im','ic')),([(p[0],h*(.62+.07*(i%2)),p[2]) for i,p in enumerate(an(0,.36))],None,('sn','snb'))):
            for i in range(seg):
                e=(i+1)%seg;bm=bmesh.new();f=[A[i],B[i],B[e],A[e]] if B else [A[i],(x+.3,h,z),A[e]];bm.faces.new([bm.verts.new(p) for p in f]);bm.normal_update()
                g=bm.faces[:][0]
                if g.normal.dot(Vector((g.calc_center_median().x-x,1,g.calc_center_median().z-z)))<0:bmesh.ops.reverse_faces(bm,faces=[g])
                k.add(bm,M[i%2],9)
    k.drift('sn',9,18,1.6,1.8,0,n=9);return dict(dist=2.4)
def m_arco(k):
    """arco di ghiaccio trasparente sul bordo"""
    N=9;W=[1.9,1.4,1.1,.9,.8,.85,1,1.2,1.5,2]
    P=[(3,-.3+S(i*pi/N)*7.6,-6.4+12.8*i/N) for i in range(N+1)]
    for i in range(N):
        bm=bmesh.new();V=[]
        for q in(i,i+1):
            c=Vector(P[q]);t=(Vector(P[min(N,q+1)])-Vector(P[max(0,q-1)])).normalized();u=Vector((1,0,0));v=t.cross(u);V.append([bm.verts.new(c+u*C(a*pi/3)*W[q]+v*S(a*pi/3)*W[q]*1.1) for a in range(6)])
        for a in range(6):e=(a+1)%6;bm.faces.new((V[0][a],V[1][a],V[1][e],V[0][e]))
        k.add(bm,['im','ic','il','ic','il','ic','il','ic','im'][i],9);bm.normal_update();c=(Vector(P[i])+Vector(P[i+1]))/2
        if sum(f.normal.dot(f.calc_center_median()-c) for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    for i in range(3,8):k.shard('il',.16,k.r(.9,1.9),3+k.r(-.4,.4),P[i][1]-W[i]*.9,P[i][2],rx=pi,seg=5)
    for z in(-6.4,6.4):k.drift('sn',6,6,1.5,3,z);k.shard('ic',.6,2.2,1.4,-.2,z*.75,rx=.2)
    return dict(dist=1.8)
def m_crepa(k):
    """crepaccio: taglio blu profondo nel ghiaccio, labbri di neve rialzati"""
    P=[(.6,-8),(2,-5.4),(1.1,-2.6),(2.6,0),(1.5,2.8),(2.9,5.4),(1.8,8)];W=[.1,.7,1.15,1.35,1.2,.75,.1]
    for i in range(6):
        for q,(m,y,f) in enumerate((('id',.05,1.35),('ik',.07,.8))):
            (x0,z0),(x1,z1)=P[i],P[i+1];w0,w1=W[i]*f,W[i+1]*f;bm=bmesh.new();bm.faces.new([bm.verts.new(p) for p in((x0-w0,y,z0),(x1-w1,y,z1),(x1+w1,y,z1),(x0+w0,y,z0))]);bm.normal_update()
            if bm.faces[:][0].normal.y<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
            k.add(bm,m,9)
        for s in(-1,1):
            a=Vector((P[i][0]+s*(W[i]*1.35+.25),.1,P[i][1]));b=Vector((P[i+1][0]+s*(W[i+1]*1.35+.25),.1,P[i+1][1]));k.beam('snb' if s>0 else 'sn',a,b,.8,.5)
            if i%2==0:k.shard('ic' if s>0 else 'il',k.r(.3,.5),k.r(1,2.1),b.x+s*.3,-.1,b.z,rx=k.r(-.2,.2),rz=-s*.3)
    return dict(dist=1.2)
CLN=[(-.4,.1),(2.2,.7),(2.5,1.2),(5.2,1.6),(5.5,2.1),(8.2,2.5),(8.6,2.8),(11.5,3.2)]# profilo che non sporge mai: niente facce buie verso la strada
def f_vulcano(k):
    """vulcano acceso: cono di basalto, bocca di magma, colate verso la strada"""
    L=[(-.3,7.6),(1.8,5.9),(4.6,4.3),(7.4,3),(9.4,2.3)];colonna(k,L,['ash','bs','bsl','bs'],7,0,.95,1.1,11,.1)
    k.cy('glow2',1.9,.3,7,9.3,0,11);k.cy('glow',1.2,.3,7,9.42,0,9)
    for z0,z1,z2,r in((-.5,-1.2,-2.4,.42),(.9,1.9,1.5,.34)):
        P=[(5.1,9.5,z0),(4.5,7.5,z0),(3.1,4.7,z1),(1.7,1.95,z2),(.2,.1,z2*1.2)];k.tube('glow2',P,r,5);k.tube('glow',[(x-.18,y+.12,z) for x,y,z in P[:4]],r*.5,4)
    k.cy('glow2',1.5,.1,-.1,.02,-2.8,9);k.cy('glow',.8,.12,-.1,.04,-2.8,7)
    colonna(k,[(-.3,2.6),(1.4,1.7),(3,1)],['ash','bsl'],3.4,7.2,1,1,8,.14);k.cy('glow2',.75,.25,3.4,2.95,7.2,8);k.rock('bs',.9,.6,.1,3.8);k.rock('bsl',.6,.2,.1,5.4);return dict(dist=2.4)
def f_faglia(k):
    """faglia: la crosta si e' spaccata e sotto scorre il magma"""
    P=[(.5,-8),(2.1,-5.4),(1.1,-2.6),(2.7,0),(1.4,2.8),(2.8,5.4),(1.7,8)];W=[.1,.8,1.2,1.45,1.25,.8,.1]
    for i in range(6):
        for m,y,f in(('cr',.05,1.4),('glow2',.08,.95),('glow',.11,.45)):
            (x0,z0),(x1,z1)=P[i],P[i+1];w0,w1=W[i]*f,W[i+1]*f;bm=bmesh.new();bm.faces.new([bm.verts.new(p) for p in((x0-w0,y,z0),(x1-w1,y,z1),(x1+w1,y,z1),(x0+w0,y,z0))]);bm.normal_update()
            if bm.faces[:][0].normal.y<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
            k.add(bm,m,9)
        for s in(-1,1):
            a=Vector((P[i][0]+s*(W[i]*1.4+.35),.12,P[i][1]));b=Vector((P[i+1][0]+s*(W[i+1]*1.4+.35),.12,P[i+1][1]));k.beam('bsl' if s>0 else 'bs',a,b,.9,.6)
            if i%2==0:k.shard('bs' if s>0 else 'bsl',k.r(.4,.7),k.r(1,2.2),b.x+s*.5,-.1,b.z,rx=k.r(-.2,.2),rz=-s*.45,seg=5)
    return dict(dist=1.2)
def f_canne(k):
    """canne di basalto a sei lati, con il magma che traspare alla base"""
    for i in range(17):
        a=i*2.4;q=.5+.62*i**.5;x,z=3.4+C(a)*q*1.05,S(a)*q*1.75;h=max(1.3,8.2-q*2.1+1.3*S(i*1.9));k.cy(('bs','bsl','bs','bsd')[i%4],.78,h+.3,x,-.3,z,6,b=.04)
        if i%3==1:k.cy('bn',.5,.08,x,h,z,6,b=0)
    for x,z in((.9,-1.6),(1.1,1.8),(2.6,-4.2)):k.cy('glow2',.8,.1,x,.02,z,8);k.cy('glow',.42,.12,x,.04,z,6)
    k.rock('bs',.6,.3,.1,.2);k.rock('bsl',.8,1.2,.1,4.4);return dict(dist=1.8)
def f_lapilli(k):
    """bombe vulcaniche appena cadute: crosta scura, ancora accese dentro"""
    for m,r,x,z in(('bs',1.5,1.9,0),('bsl',1,.6,2),('bs',.8,2.9,-2.2),('bsl',.5,.4,-1.6)):
        k.rock(m,r,x,r*.4,z,.85);k.ball('glow2',r*.62,r*.62,r*.62,x-r*.34,r*.62,z+r*.3,6,4);k.cy('cr',r*1.5,.06,x,.01,z,8)
    return dict(dist=1)
def f_muro(k):
    """parete di basalto a gradoni, il magma cola dalle fessure (passo 17)"""
    strati(k,.8,CLN,['bs','ash','bsl','bs','ash','bsl','bs'],cima='bs',amp=.45)
    for z,h in((-5.4,8.4),(.6,5.4),(5.6,8.4)):
        t=2.4 if h>6 else 1.7;k.tube('glow2',[(t+.1,h,z),(t-.5,h-.5,z),(1,2.6,z+.2),(.2,.1,z+.1)],.34,5);k.cy('glow2',1.1,.08,-.1,.02,z,8);k.cy('glow',.6,.1,-.1,.04,z,7)
    k.rock('bs',.8,-.2,.2,2.8);return dict(dist=2.2)
# ================================================================ BORDI D'ARENA E PRUE DEI BIVI (8.16.0, richiesta utente: via colonne e cristalli, tutto della stessa materia del luogo)
# *_orlo = modulo lungo circa 6,6 m (z), fronte verso la strada a x 0, si ripete e si incastra col vicino. *_prua = lo sperone che divide le due strade: x 0 al centro, z + verso chi arriva, dentro
# mezza larghezza PRW(d) per non finire sulla strada; due lastre a (+-.96, 2.7, 1.05) portano i cartelli
def PRW(d):
    u=min(max(d,0)/42,1);return .82+.47*(42*u*u*u*(1-.5*u)+max(0,d-42))*.86
def goccia_o(n,z0,z1,w=1,nz=.1,k=None):
    """pianta dello sperone: punta verso chi arriva (z0), fianchi che seguono le due strade, coda tonda (z1)"""
    R=[]
    for i in range(n+1):
        z=z0+(z1-z0)*i/n;d=-z;h=PRW(d)*w*min(1,((i+.35)/n*2.6)**.6)*min(1,((n-i)*.9/n+.28));R.append((h*(1+(k.r(-nz,nz) if k else 0)),z))
    return [(x,z) for x,z in R]+[(-x*(1+(k.r(-nz,nz) if k else 0)),z) for x,z in R[::-1]]
def strato_o(k,P,L,M,cap=None,cz=None):
    """massa a strati da una pianta P [(x,z)]: L = [(quota, scala, dx, dz)], un materiale per fascia"""
    cx=sum(p[0] for p in P)/len(P);cz=sum(p[1] for p in P)/len(P) if cz is None else cz;n=len(P)
    def an(q):
        y,sc,dx,dz=(tuple(q)+(0,0))[:4];return [((p[0]-cx)*sc+cx+dx,(y(p[1]) if callable(y) else y),(p[1]-cz)*(1-(1-sc)*.55)+cz+dz) for p in P]
    for j in range(len(L)-1):
        A,B=an(L[j]),an(L[j+1]);bm=bmesh.new();a=[bm.verts.new(p) for p in A];b=[bm.verts.new(p) for p in B]
        for i in range(n):
            e=(i+1)%n
            if (Vector(A[i])-Vector(A[e])).length<1e-4 and (Vector(B[i])-Vector(B[e])).length<1e-4:continue
            bm.faces.new((a[i],b[i],b[e],a[e]))
        bm.normal_update()
        if sum(f.normal.dot(Vector((f.calc_center_median().x-cx,0,f.calc_center_median().z-cz))) for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
        k.parts.append((k.cur[0],k.cur[1],M[j%len(M)],bm));bmesh.ops.triangulate(bm,faces=bm.faces[:])
    T=an(L[-1]);bm=bmesh.new();v=[bm.verts.new(p) for p in T];c=bm.verts.new((cx+(tuple(L[-1])+(0,0))[2],sum(p[1] for p in T)/n+.06,cz+(tuple(L[-1])+(0,0))[3]))
    for i in range(n):bm.faces.new((v[i],c,v[(i+1)%n]))
    bm.normal_update()
    if sum(f.normal.y for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    k.parts.append((k.cur[0],k.cur[1],cap or M[-1],bm))
def lastre_c(k,m,m2,gl,b=.1):
    """le due lastre dei cartelli, girate appena verso l'esterno"""
    k.on('mov')# pezzo a parte: rientra nello sperone mentre il rover passa, senno' lo coprirebbe
    for s in(-1,1):
        n=len(k.parts);k.box(m,1.86,1.86,.28,0,0,0,b,sub=9);k.box(m2,1.3,.5,.45,-s*.2,-1.05,-.1,.08,sub=9)
        for q in k.parts[n:]:q[3].transform(Matrix.Translation((s*.96,2.7,1.05))@Matrix.Rotation(s*.1,4,'Y')@Matrix.Rotation(-s*.05,4,'Z'))
    k.on('base')
def ovale_o(k,cx,cz,rx,rz,n=9,nz=.13):return [(cx+C(i*2*pi/n)*rx*(1+k.r(-nz,nz)),cz+S(i*2*pi/n)*rz*(1+k.r(-nz,nz))) for i in range(n)]
# --- Robigo: gradoni di arenaria, le stesse fasce della mesa
def r_orlo(k):
    strato_o(k,ovale_o(k,2.3,-.3,2.3,4.3,11),[(-.3,1.06),(.62,.98),(.7,.84),(1.42,.79),(1.5,.62),(2.15,.57)],['sandD','sand','concD','sand','sandL'],'sandL')
    strato_o(k,ovale_o(k,.95,2.3,1.05,1.7,8),[(-.3,1.1),(.5,1),(.56,.76),(1,.68)],['sandD','concD','sand'],'sandL')
    k.rock('sandD',.42,.15,.1,-2.9);k.rock('sand',.26,-.1,.05,-.4)
    k.tube('glowA',[(.02,.05,-2.2),(.16,.42,-1.7),(.3,.62,-1.2),(.48,.72,-.9),(.72,1.1,-.55)],.055,4);k.tube('glowA',[(.3,.62,-1.2),(.16,.3,-.5),(.2,.6,.1)],.045,4);return dict(dist=1.5)
def r_orlo2(k):
    strato_o(k,ovale_o(k,2.7,1.2,2.2,2.9,10),[(-.3,1.08),(.8,1),(.88,.82),(1.9,.76),(1.98,.86),(2.7,.74)],['sandD','sand','concD','sandD','sand'],'sandL')
    strato_o(k,ovale_o(k,1.6,-2.3,1.7,2,9),[(-.3,1.1),(.55,1),(.62,.8),(1.15,.74)],['sandD','sand','concD'],'sandL')
    k.rock('sandD',.55,.2,.12,.2);k.rock('concD',.3,.35,.1,3.6)
    k.tube('glowA',[(.55,.08,.6),(.62,.5,1),(.62,.82,1.3),(.98,1,1.5),(1,1.6,1.9)],.055,4);return dict(dist=1.5)
def r_prua(k):
    P=goccia_o(9,1.3,-15,1,.08,k);h=lambda a,b:(lambda z:a+(b-a)*min(1,max(0,(1.3-z)/8)))
    strato_o(k,P,[(-.4,1.03),(h(.55,.75),1),(h(.6,.82),.88),(h(1.15,1.6),.84),(h(1.2,1.66),.7),(h(1.75,2.5),.66)],['sandD','sand','concD','sand','sandL'],'sandL')
    strato_o(k,ovale_o(k,.12,-5.6,.62,1.9,8),[(2.2,1),(2.85,.9),(2.92,1),(3.25,.82)],['concD','sandD','sand'],'sandL')
    lastre_c(k,'sandD','concD','glowA')
    for x,z,r in((.75,1.5,.36),(-.7,1.7,.3),(.2,2,.22),(-1.1,-8.4,.5),(1.15,-9.6,.55)):k.rock('sandD' if r>.3 else 'sand',r,x,.08,z)
    k.tube('glowA',[(.1,.05,1.35),(.02,.6,1.0),(.14,1.1,.7),(-.04,1.7,.35)],.05,4);return dict(dist=1.8)
# --- Manes: lastre di banchisa spinte una sull'altra, neve sopra
def lastra_o(k,m,w,h,d,x,y,z,rx,ry,rz,neve=1):
    n=len(k.parts);k.box(m,w,h,d,0,0,0,.09,sub=9)
    if neve:k.box('sn',w*.92,h*.3,d*.92,0,h*.58,0,.07,sub=9)
    for q in k.parts[n:]:q[3].transform(Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(rx,4,'X'))
def m_orlo(k):
    for m,w,h,d,x,y,z,rx,ry,rz in(('im',3.2,.62,3.3,2.2,.55,-1.7,.05,.2,.3),('ic',3,.55,3,2.5,.95,1.7,-.06,-.25,.42),('il',2.2,.5,2.3,1.5,.45,.1,.1,.5,.24),('id',2.6,.7,2.6,3.5,1.35,-.2,.03,.1,.55),('ic',1.5,.42,1.6,.7,.3,3.1,0,.7,.2),('im',1.3,.4,1.4,.7,.26,-3,.08,-.4,.16)):lastra_o(k,m,w,h,d,x,y,z,rx,ry,rz)
    k.drift('sn',5,8.4,.9,2.6,0,n=6);k.drift('snb',2.4,3.6,.5,.4,-1,n=5)
    k.tube('glow',[(.62,.22,-1.5),(.78,.5,-.7),(.62,.32,.3),(.86,.62,1)],.05,4);return dict(dist=1.5)
def m_orlo2(k):
    for m,w,h,d,x,y,z,rx,ry,rz in(('ic',3.4,.6,2.8,2.4,.75,-2.2,-.08,-.18,.36),('id',2.8,.72,2.8,3.1,1.25,.9,.06,.3,.5),('im',2.6,.55,2.4,1.9,.55,1.5,.05,-.35,.22),('il',1.7,.45,1.8,.9,.32,-.5,.12,.6,.2),('ic',1.4,.42,1.5,1,.3,3.4,0,.2,.18)):lastra_o(k,m,w,h,d,x,y,z,rx,ry,rz)
    k.drift('sn',5,8.4,1,2.8,.3,n=6);k.drift('snb',2.2,3,.45,.5,2.2,n=5)
    k.tube('glow',[(.7,.25,.2),(.9,.55,.8),(.8,.4,1.7),(1.1,.7,2.4)],.05,4);return dict(dist=1.5)
def m_prua(k):
    P=goccia_o(8,1.2,-15,.98,.06,k);h=lambda a,b:(lambda z:a+(b-a)*min(1,max(0,(1.2-z)/7.5))+.2*S(z*1.7))
    strato_o(k,P,[(-.4,1),(h(.55,.65),.97),(h(1.05,1.3),.9),(h(1.5,1.85),.8)],['id','im','ic'],'sn')
    strato_o(k,[(x*.98,z) for x,z in P],[(h(1.42,1.76),.84),(h(1.6,2.02),.82),(h(1.78,2.3),.68),(h(1.86,2.44),.42)],['snb','sn','sn'],'sn')
    for x,z,q in((.1,-3.4,.5),(-.2,-7.6,.6),(.2,-11,.55)):k.rock('sn',q,x,1.95,z,.5)
    for m,w,hh,d,x,y,z,rx,ry,rz in(('ic',.4,1.6,2.4,.72,.5,-3,0,.06,-.3),('il',.4,1.4,2,-.72,.45,-1.6,0,-.05,.32),('im',.45,1.9,2.8,-.9,.6,-7,0,-.08,.3),('ic',.45,1.8,2.8,1.1,.6,-10.5,0,.14,-.3)):lastra_o(k,m,w,hh,d,x,y,z,rx,ry,rz,0)
    lastre_c(k,'im','id','glow');k.drift('sn',2.6,2.6,.55,0,1.3,n=5)
    k.tube('glow',[(.05,.3,1.22),(-.06,.9,.95),(.1,1.5,.7),(0,2,.5)],.05,4);return dict(dist=1.8)
# --- Persona: radici che si intrecciano, muschio e foglie larghe
def radice_o(k,P,r0,r1,m,seg=6):
    n=len(P)-1
    for i in range(n):
        a,b=Vector(P[i]),Vector(P[i+1]);ra=r0+(r1-r0)*i/n;rb=r0+(r1-r0)*(i+1)/n;d=(b-a).normalized();u=d.cross(Vector((0,1,0)));u=u.normalized() if u.length>.05 else Vector((1,0,0));v=d.cross(u);bm=bmesh.new()
        A=[bm.verts.new(a-d*ra*.2+(u*C(q*2*pi/seg)+v*S(q*2*pi/seg))*ra) for q in range(seg)];B=[bm.verts.new(b+d*rb*.2+(u*C(q*2*pi/seg)+v*S(q*2*pi/seg))*rb) for q in range(seg)]
        for q in range(seg):bm.faces.new((A[q],A[(q+1)%seg],B[(q+1)%seg],B[q]))
        bm.faces.new(A[::-1]);bm.faces.new(B);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append((k.cur[0],k.cur[1],m,bm))
def p_orlo(k):
    k.rock('mosd',2,2.6,.3,-.9,.8);k.rock('mos',1.5,2.3,.35,2.1,.75);k.rock('lf1',1.1,1.1,.1,-3,.7)
    radice_o(k,[(.5,-.2,-3.8),(.7,.9,-2.3),(.8,1.35,-.4),(.6,.8,1.4),(.3,-.2,2.7)],.46,.34,'tr');radice_o(k,[(1.4,.4,-3.2),(1.1,1.7,-1.4),(1.5,2.2,.7),(1.7,1.4,2.7),(1.2,-.1,4)],.38,.28,'trd');radice_o(k,[(.25,-.1,-.8),(.6,.7,.3),(1.1,1,1.6),(1.2,.4,3.2)],.24,.16,'trl',5)
    for x,y,z,d,L,w,m in((1.6,1.6,-2.3,(-.7,.5,-.3),2,.5,'lf3'),(1.8,1.9,-.6,(-.5,.8,.4),1.9,.46,'lf2'),(1.5,1.4,1.5,(-.8,.5,.3),2.1,.52,'lf3'),(2.4,1.6,2.8,(-.2,.8,.6),1.8,.5,'lf1'),(2.8,1.8,.5,(.1,1,-.1),2,.55,'lf2'),(.7,.5,3,(-.7,.45,.5),1.3,.36,'lf2')):k.fan3(m,(x,y,z),d,L,w)
    for x,y,z in((.42,1.2,-1.2),(.4,.95,.9),(1,1.85,-.5)):k.ball('pk',.17,.2,.17,x,y+.2,z,6,4)
    k.ball('glow',.1,.1,.1,.3,1.42,-1.2,5,3);k.ball('glow',.1,.1,.1,.28,1.17,.9,5,3);k.ball('glow',.12,.12,.12,.86,2.1,-.5,5,3);return dict(dist=1.4)
def p_orlo2(k):
    k.rock('mosd',1.8,2.5,.3,1.4,.85);k.rock('mos',1.7,2.7,.3,-1.8,.75);k.rock('lf1',.9,1,.1,3.5,.7);k.rock('st',.6,.6,.12,-.2,.7)
    radice_o(k,[(.3,-.2,-2.6),(.7,.8,-1.4),(1.1,1.5,.2),(.9,1.1,2),(.5,-.2,3.3)],.44,.3,'trd');radice_o(k,[(1.2,-.1,-4),(1,1.2,-2.9),(1.4,1.9,-1),(1.7,1.6,1.1),(1.6,.3,3.1)],.36,.26,'tr')
    for x,y,z,d,L,w,m in((1.7,1.7,-2.6,(-.6,.6,-.4),2.1,.55,'lf2'),(1.5,1.6,.4,(-.7,.7,.2),1.9,.5,'lf3'),(2.2,1.5,2.4,(-.5,.7,.5),2.1,.55,'lf2'),(2.7,1.9,-.6,(0,1,.2),2,.5,'lf1'),(.6,.4,-3.4,(-.7,.5,-.3),1.4,.38,'lf3')):k.fan3(m,(x,y,z),d,L,w)
    for x,y,z in((.7,1.7,.2),(.5,1.2,-1.5)):k.ball('pk',.2,.24,.2,x,y+.2,z,6,4);k.ball('glow',.11,.11,.11,x-.14,y+.42,z,5,3)
    return dict(dist=1.4)
def p_prua(k):
    # un tronco caduto: la base spezzata verso chi arriva, radici sui due lati, muschio e foglie basse sopra. Basso, il rover ci passa accanto e si deve sempre vedere
    n0=len(k.parts);k.lathe('tr',[(.95,0),(.9,1.6),(.86,4),(.98,7),(1.1,10),(1.05,13.4)],0,0,0,9,axis='z',sub=9);k.lathe('trl',[(.62,-.12),(.74,.05)],0,0,0,9,axis='z',sub=9);k.lathe('trd',[(.36,-.16),(.4,0)],0,0,0,8,axis='z',sub=9)
    for q in k.parts[n0:]:q[3].transform(Matrix.Translation((0,1.02,.1))@Matrix.Rotation(pi,4,'Y')@Matrix.Rotation(-.012,4,'X'))
    for sg in(-1,1):
        radice_o(k,[(sg*.5,1.5,-.2),(sg*.78,.95,.5),(sg*.62,.3,1.3),(sg*.35,-.2,2)],.36,.16,'trd');radice_o(k,[(sg*.55,1.3,-4.6),(sg*1,.7,-5.4),(sg*1.02,-.2,-6.6)],.32,.18,'trl')
    for x,z,r,m in((.15,-2.6,.75,'mos'),(-.2,-5.2,.9,'mosd'),(.25,-8.2,1,'mos'),(-.2,-11.4,1.2,'mosd')):k.rock(m,r,x,1.75,z,.42)
    for i in range(9):a=i*2.4;z=-1.8-i*1.25;k.fan3(('lf2','lf3','lf1')[i%3],(.25*S(a),1.85,z),(.75*(1 if i%2 else -1),.75,.3*C(a)),1.35,.4)
    lastre_c(k,'trl','trd','glow',.06)
    for x,y,z in((.5,1.95,-1.1),(-.45,2,-3.4),(.5,2.1,-6.6)):k.ball('pk',.24,.28,.24,x,y,z,6,4);k.ball('glow',.11,.11,.11,x*1.1,y+.22,z+.12,5,3)
    return dict(dist=1.8)
# --- Favilla: selciato di basalto a sei lati, il magma traspare sotto
def f_orlo(k,sd=0):
    for i in range(6):
        for j in range(3):
            x=.55+j*1.12+(i%2)*.1;z=-3.2+i*1.26+(j%2)*.62;h=(.45+.62*j)*(1+.34*S(i*1.9+j*2.3+sd*2.1))+.25*(1 if (i*3+j+sd)%4==0 else 0);k.cy(('bs','bsl','bsd','ash')[(i*2+j+sd)%4],.7,h+.35,x,-.3,z,6,b=.05,rot=pi/6)
    for x,z,r in((-.1,-2+sd,.32),(-.15,1.4-sd,.26)):k.rock('bsd',r,x,.08,z)
    k.tube('glow2',[(-.05,.05,-3),(.02,.07,-1.7),(-.08,.05,-.4),(.04,.07,.9),(-.02,.05,2.4)],.1,4);k.tube('glow2',[(1.1,.7,-2.6),(1.12,.85,-1.2),(1.08,.75,.2),(1.12,.9,1.6)],.07,4);return dict(dist=1.5)
def f_orlo2(k):return f_orlo(k,1)
def f_prua(k):
    # canne di basalto a prua: basse davanti, un organo dietro; due rivoli di magma scendono ai lati
    n=0
    for i in range(12):
        z=.9-i*1.3;w=PRW(-z)*.86;m=max(1,int((w*2)/1.05+.5))
        for j in range(m):
            x=0 if m==1 else -w+.45+(2*w-.9)*j/(m-1);d=.9-z;h=1.3+1.4*min(1,d/6)*(1-.5*max(0,(d-10)/6))-.6*abs(x)/max(w,.1)+.35*S(i*2.1+j*1.7);k.cy(('bs','bsl','bsd','bs','ash')[(i+j*2)%5],.6,h+.3,x,-.3,z+(j%2)*.5,6,b=.05,rot=pi/6);n+=1
    lastre_c(k,'bsd','bs','glow2')
    for s in(-1,1):k.tube('glow2',[(s*.3,2.3,-3.9),(s*.74,1.6,-3.3),(s*.88,.7,-2.6),(s*.82,.05,-1.4),(s*.62,.05,.2)],.12,4);k.tube('glow',[(s*.42,2.2,-3.7),(s*.84,1.45,-3.2),(s*.97,.7,-2.5)],.06,4)
    for x,z,r in((.5,1.7,.3),(-.45,1.9,.26),(1,-9.8,.5)):k.rock('bsd',r,x,.08,z)
    return dict(dist=1.8)
# ================================================================ ARCHI SOPRA LA STRADA E GALLERIE (8.18.0, richiesta utente): x 0 = centro della strada, si passa sotto. Luce libera |x| < 6,3 (galleria 4,45), niente sotto y 10,8
def giro_o(k,R,m,seg=8,nz=.12,ph=0,chiudi=True):
    """massa che segue un arco: R = [(x,y,z,raggio nel piano dell'arco, raggio lungo la strada)], m(i,a) materiale della faccia. Due anelli alla stessa quota = cornice"""
    J=[1+k.r(-nz,nz) for _ in range(seg)];n=len(R);V=[]
    for i,(x,y,z,w,d) in enumerate(R):
        a=next((R[j] for j in range(i-1,-1,-1) if abs(R[j][0]-x)+abs(R[j][1]-y)>.3),R[i]);b=next((R[j] for j in range(i+1,n) if abs(R[j][0]-x)+abs(R[j][1]-y)>.3),R[i]);t=Vector((b[0]-a[0],b[1]-a[1],0)).normalized();u=Vector((0,0,1));v=t.cross(u)
        V.append([Vector((x,y,z))+v*C(q*2*pi/seg+ph)*w*J[q]+u*S(q*2*pi/seg+ph)*d*J[(q+3)%seg] for q in range(seg)])
    G={}
    for i in range(n-1):
        c=(Vector(R[i][:3])+Vector(R[i+1][:3]))/2
        for q in range(seg):e=(q+1)%seg;G.setdefault(m(i,q),[]).append((c,(V[i][q],V[i+1][q],V[i+1][e],V[i][e])))
    if chiudi:
        for i,o in((0,1),(n-1,n-2)):G.setdefault(m(min(i,n-2),0),[]).append((Vector(R[o][:3]),V[i]))
    for mt,F in G.items():
        bm=bmesh.new();fs=[]
        for c,p in F:fs.append((bm.faces.new([bm.verts.new(q) for q in p]),c))
        bm.normal_update();bmesh.ops.reverse_faces(bm,faces=[f for f,c in fs if f.normal.dot(f.calc_center_median()-c)<0]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append((k.cur[0],k.cur[1],mt,bm))
def gradone_o(k,m,y0,y1,cx,cz,rx,rz,s0=1,s1=.94,n=10,nz=.1):
    """una fascia di roccia orizzontale, chiusa anche sotto (si vede da sotto): s0/s1 = quanto si stringe alla base e in cima"""
    P=ovale_o(k,cx,cz,rx,rz,n,nz);bm=bmesh.new();A,B=[[bm.verts.new(((x-cx)*q+cx,y,(z-cz)*q+cz)) for x,z in P] for y,q in((y0,s0),(y1,s1))]
    for a in range(n):e=(a+1)%n;bm.faces.new((A[a],B[a],B[e],A[e]))
    bm.faces.new(A);bm.faces.new(B);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append((k.cur[0],k.cur[1],m,bm))
def r_ponte(k):
    """Gola sepolta: ponte naturale di arenaria. Le stesse fasce orizzontali della mesa e dei bordi, che sporgono una sull'altra fino a toccarsi sopra la strada"""
    L=[('sandD',-.4,1.2,10,3.2,3.9,1,.9),('sand',1.2,2.9,9.7,2.65,3.2,1,.95),('concD',2.9,3.6,9.6,2.95,3.5,.95,1),('sand',3.6,5.7,9.3,2.25,2.8,1,.93),('sandD',5.7,6.4,9.1,2.6,3.1,.93,1),('sand',6.4,8.1,8.6,2.2,2.6,1,1),('concD',8.1,8.9,8.1,2.75,2.9,.93,1),('sand',8.9,10.2,7.4,2.9,2.5,.95,1),('sandD',10.2,11.1,6.5,3.4,2.8,.92,1)]
    for q,dy,g in((1,0,1),(-1,.35,1.06)):
        for m,y0,y1,x,rx,rz,s0,s1 in L:gradone_o(k,m,y0+(dy if y0>2 else 0),y1+(dy if y1>2 else 0),q*x*(1.02 if q<0 else 1),k.r(-.25,.25),rx*g,rz*g,s0,s1)
    gradone_o(k,'sand',11.1,12.3,0,0,9,2.35,.95,1,14,.07);gradone_o(k,'concD',12.3,12.9,-.5,.1,8,2.65,.96,1,14,.07);gradone_o(k,'sandL',12.9,13.9,-1.5,0,5.6,2,1,.84,12);gradone_o(k,'sandL',13.9,14.7,-2.3,.1,3,1.4,1,.8,9);gradone_o(k,'sandL',12.9,13.6,6.3,0,1.8,1.6,1,.84,9)
    for x,z,r,m in((6.6,2.8,.7,'sandD'),(-7,3.1,.85,'sand'),(7.3,-3.4,.9,'concD'),(-6.8,-2.8,.55,'sandD'),(-7.6,4.3,.45,'sandL')):k.rock(m,r,x,r*.3,z)
    for x in(-10,9.8):k.drift('sand',6,9.4,1.5,x,0)
    k.tube('glowA',[(7.0,1.3,2.2),(6.9,2.2,1.9),(6.6,3.1,2.1),(7.1,4.2,1.7),(7.05,5.4,1.8)],.06,4);k.tube('glowA',[(-6.8,4.2,1.6),(-6.7,5.4,1.9),(-6.3,6.4,1.7)],.06,4);return dict(dist=2)
def r_costole(k):
    """Ossa del gigante: una coppia di costole e il suo tratto di spina dorsale (passo 17: le vertebre si seguono da un modulo all'altro)"""
    k.lathe('sandL',[(.62,-8.5),(.62,8.5)],0,13.1,0,7,axis='z',sub=9)
    for i in range(5):
        z=-6.8+i*3.4;g=1.2 if i==2 else 1
        k.lathe('cloth',[(.7*g,-1.1),(1.2*g,-.85),(.95*g,0),(1.2*g,.85),(.7*g,1.1)],0,13.1,z,8,axis='z',sub=9)
        k.prism('cloth',[(z-.55,13.8),(z+.6,13.8),(z+1.35,15.6*(1.03 if i==2 else 1)),(z+.75,15.8*(1.03 if i==2 else 1))],.42,0,b=.08,sub=9)
        for q in(-1,1):k.box('sandL',1.5,.5,.9,q*1.45,12.95,z,.12,0,q*.35,-q*.28,sub=9)
    for q in(-1,1):
        P=[(.9,13,0),(2.9,12.75,.15),(5.1,11.7,.4),(7,9.7,.7),(8,7,.95),(8.1,4.2,1),(7.4,1.6,.8),(6.75,-.5,.5)];W=[.95,.72,.62,.6,.56,.52,.48,.42]
        giro_o(k,[(q*x,y,z*(1 if q>0 else .8),w*.72,w) for (x,y,z),w in zip(P,W)],lambda i,a:'sandL' if a in(3,4) else 'cloth' if i<6 else 'sandL',8,.05)
        k.drift('sand',3.6,4.6,.9,q*7.1,.5,n=6)
    # una costola spezzata, appoggiata: la punta e' rimasta a terra
    giro_o(k,[(9.3,-.2,4,.3,.4),(9.9,1.6,4.6,.32,.44),(11,3.2,5.4,.3,.42),(12.6,4.2,6.2,.2,.3)],lambda i,a:'sandL' if a in(3,4) else 'cloth',7,.05)
    for x,z,r in((6.9,-2.4,.4),(-7.2,3,.5),(-8.2,-2.6,.75)):k.rock('sandD',r,x,.1,z)
    return dict(dist=1.8)
def m_volta(k):
    """Grotta dell'aurora: lastre di banchisa spinte una contro l'altra fino a chiudersi sopra la strada, neve sopra e ghiaccioli sotto"""
    P=[(8.9,-.4,0,1.9,2.5),(8.8,2,.1,1.6,2.1),(8.4,4.8,.1,1.4,1.85),(7.5,7.6,0,1.25,1.7),(5.7,10.2,-.1,1.1,1.6),(3,12,0,1,1.5),(0,12.7,.1,.95,1.45)]
    R=P+[(-x,y+(.25 if 1<y<11 else 0),-z,w*1.05,d) for x,y,z,w,d in P[-2::-1]]
    giro_o(k,R,lambda i,q:('id','id','im','im','ic','ic')[min(i,11-i)] if q in(2,3,4) else ('id','im','ic','im','ic','il')[min(i,11-i)] if q in(1,5) else ('im','ic','il','sn','sn','sn')[min(i,11-i)],8,.12)
    # lastre accatastate che spuntano dai fianchi, inclinate come la volta
    for m,w,h,d,x,y,z,rx,ry,rz in(('ic',3.6,.8,3.9,10,1.3,.5,.05,.08,1.32),('il',3.2,.7,3.4,9.75,4.3,-.5,-.06,-.08,1.42),('im',3.3,.75,3.7,9,7.1,.5,.05,.06,1.12),('ic',3.3,.7,3.4,7.3,10.2,-.4,-.05,-.06,.82),
        ('il',3.4,.8,3.8,-10,1.6,-.5,.05,-.08,-1.34),('im',3.2,.7,3.4,-9.8,4.9,.5,-.05,.08,-1.4),('ic',3.4,.75,3.6,-8.7,8,-.4,.05,-.06,-1.05),('il',3.2,.7,3.4,-6.7,10.9,.4,.04,.06,-.74)):lastra_o(k,m,w,h,d,x,y,z,rx,ry,rz)
    for m,w,h,d,x,y,z,ry,rz in(('sn',4.6,.7,2.9,-1.9,13.55,.1,.05,-.09),('snb',3.6,.6,2.7,2.9,13.1,-.1,-.06,.26)):k.box(m,w,h,d,x,y,z,.16,0,ry,rz,sub=9)
    for x,h,z in((-4.3,1.1,.4),(-3,.8,-.5),(-1.4,1.25,.2),(.5,.85,-.4),(1.9,1.2,.5),(3.5,.9,-.1),(5,1.3,.3)):k.shard('il',.2,h,x,12.05-abs(x)**1.75*.115,z,rx=pi,seg=5)
    for x,z in((8.2,0),(-8.4,0)):k.drift('sn',6,8.5,1.5,x,z)
    for x,z,h in((6.9,2.3,1.5),(-6.9,-2.4,1.8),(-7.2,2.7,1.1)):k.shard('ic',.42,h,x,-.1,z,rx=.15,rz=.2 if x<0 else -.2)
    for x,y,z,h,rz in((-7.0,2.7,1.5,1.5,-.7),(-6.9,2.4,1.9,.9,-1.1),(6.9,4.2,1.2,1.4,.8),(6.75,3.8,1.6,.8,1.2)):k.shard('glow',.27,h,x,y,z,rz=rz,seg=5)
    k.tube('glow',[(7.0,.6,1.5),(6.95,1.5,1.7),(7.05,2.4,1.5),(6.8,3.6,1.6)],.06,4);return dict(dist=1.8)
def p_radici(k):
    """Radici giganti: tre radici che si attorcigliano scavalcando la strada, muschio, foglie e liane in fiore"""
    N=14
    def via(ph,sw,rs):
        Q=[]
        for i in range(N+1):
            u=i/N;a=pi*u;x=8.6*C(a)*(1+.06*S(a*2));y=-.5+13*S(a)**.8;t=ph+u*2.4*pi;f=sw*min(1,.55+S(a));Q.append((x+C(a)*C(t)*f*.75,y+S(a)*C(t)*f*.62,S(t)*f+rs*(1-S(a))))
        return Q
    for ph,sw,r0,m,rs in((0,1.05,.85,'trd',0),(2.1,1.05,.66,'tr',.9),(4.2,1.05,.46,'trl',-1)):
        Q=via(ph,sw,rs);n=len(Q);giro_o(k,[(x,y,z,r0*(1.45 if i in(0,n-1) else 1.18 if i in(1,n-2) else 1),r0*(1.45 if i in(0,n-1) else 1.1)) for i,(x,y,z) in enumerate(Q)],lambda i,a,m=m:m,7,.08,chiudi=False)
    # radici che si allargano al suolo
    for q in(-1,1):
        for z,l,m in((2.2,2.6,'tr'),(-2.4,2.9,'trd')):radice_o(k,[(q*8.4,2.2,z*.25),(q*8,1.1,z*.7),(q*7.6,.3,z*1.25),(q*(7.2),-.3,z*1.25+(l-2)*(1 if z>0 else -1))],.5,.22,m)
        k.rock('mos',1.2,q*9.4,.3,q*1.4,.7);k.rock('mosd',1.5,q*9.6,.3,-q*1.6,.7)
    for x,y,z,r,m in((-5.9,11.1,.1,1.15,'mos'),(-3.2,13.2,.3,1.35,'mosd'),(.4,13.9,-.2,1.5,'mos'),(4,12.9,.2,1.25,'mosd'),(6.7,10.2,-.2,1,'mos'),(8.3,6.4,.4,.8,'mosd'),(-8.3,6.8,-.3,.85,'mos')):k.rock(m,r,x,y,z,.52)
    L=[(-6.6,11.2,-.9,.45),(-4.4,12.7,-.6,.8),(-2,13.8,-.3,.95),(.6,14.3,.2,1),(2.9,13.7,.5,.9),(5.2,12.2,.8,.6),(7.3,9.4,.95,.3),(-8.4,8,-.95,.3)]
    for i,(x,y,dx,dy) in enumerate(L):
        for j in(-1,1):k.fan3(('lf2','lf3','lf1')[(i+(j>0))%3],(x,y,j*.5),(dx*.6+.25*j,dy*.7+.25,j*.7),2.1,.6)
    for x,y,z,h in((-4.6,10.9,.5,1.1),(-1.7,11.9,-.4,1.3),(1.6,12,.5,1.2),(4.3,11.2,-.3,1)):
        k.tube('lf1',[(x,y+.5,z),(x+.1,y-h*.5,z+.06),(x-.05,y-h,z)],.06,4)
        for q in(-1,1):k.fan3('lf3',(x,y-h*.45,z),(q*.8,-.5,.2),.7,.24)
        k.ball('pk',.24,.3,.24,x-.05,y-h-.1,z,6,4);k.ball('glow',.11,.12,.11,x-.05,y-h-.34,z,5,3)
    return dict(dist=1.8)
def p_steli(k):
    """Palude luminosa: due steli giganti si piegano sulla strada, in punta la campanula che fa luce"""
    for q in(-1,1):
        z=q*1.15;P=[(7.6,-.5,z),(7.95,2.2,z),(7.9,4.9,z*.98),(7.2,7.6,z*.95),(5.9,9.9,z*.9),(4.3,11.5,z*.85),(2.8,12.2,z*.8),(1.75,12,z*.78)];n=len(P)
        giro_o(k,[(q*x,y,zz,.62-.055*i,.62-.055*i) for i,(x,y,zz) in enumerate(P)],lambda i,a:'lf2' if a in(0,1,6) else 'lf1',7,.05,chiudi=False)
        for i in(1,3,5):x,y,zz=P[i];k.lathe('mos',[(.0,-.16),(.78-.07*i,-.05),(.72-.07*i,.16),(0,.2)],q*x,y,zz,7,axis='y',sub=9)
        # campanula: petali svasati, bulbo acceso dentro
        x,y,zz=P[-1];x=q*(x-.1);k.lathe('lfd',[(.16,.1),(.62,-.12),(.5,-.4)],x,y+.05,zz,8,axis='y',sub=9);k.lathe('pk',[(.42,-.2),(.74,-.62),(.8,-1.0),(1.12,-1.32)],x,y,zz,8,axis='y',sub=9,cap=False)
        for i in range(6):a=i*pi/3+.3;k.fan3('pk' if i%2 else 'wh',(x+C(a)*.72,y-1.0,zz+S(a)*.72),(C(a)*.8,-.55,S(a)*.8),.85,.3)
        k.ball('glow',.5,.62,.5,x,y-.86,zz,8,5)
        # foglie larghe lungo lo stelo e alla base
        for j,(i,d,L,w,m) in enumerate(((2,(.5,.8,.6),2.6,.75,'lf3'),(3,(.6,.7,-.6),2.7,.8,'lf2'),(4,(.4,.95,.4),2.3,.7,'lf3'),(5,(-.2,1,-.35),2,.6,'lf1'))):x,y,zz=P[i];k.fan3(m,(q*x,y,zz),(q*d[0],d[1],d[2]),L,w)
        for i in range(6):a=i*pi/3+.4;k.fan3(('lf1','lf2','lf3')[i%3],(q*7.8,.1,z),(C(a)*(.8 if C(a)*q>0 else .35),.62,S(a)*.8),2.3,.62)
        k.rock('mosd',1.1,q*8.4,.15,z+1.2,.6);k.rock('mos',.8,q*8.7,.15,z-1.1,.6);k.ball('glow',.16,.16,.16,q*7.1,.5,z+.9,5,3);k.ball('glow',.12,.12,.12,q*7.0,.32,z-.9,5,3)
    return dict(dist=1.8)
# gallerie: moduli lunghi 10 (z -5..5) che si seguono senza giunta: le due sezioni agli estremi sono uguali
def galleria_o(k,P,M,amp,nz=5,liscio=0):
    """parete e volta: P = [(x,y)] da destra a sinistra, M(i,j) materiale; le facce guardano dentro"""
    n=len(P);O=[[(k.r(-1,1),k.r(-1,1)) for _ in range(n)] for _ in range(nz)];G={}
    def v(i,j):
        dx,dy=O[j%nz][i];x,y=P[i];e=0 if i in(0,n-1) else 1;s=1 if x>0 else -1 if x<0 else 0;return Vector((x+s*abs(dx)*amp*e,y+(abs(dy) if y>9 else dy)*amp*e*.8,-5+10*j/nz))
    for j in range(nz):
        for i in range(n-1):G.setdefault(M(i,j),[]).append((v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)))
    for m,F in G.items():
        bm=bmesh.new()
        for p in F:bm.faces.new([bm.verts.new(q) for q in p])
        bm.normal_update();c=Vector((0,5.5,0));bmesh.ops.reverse_faces(bm,faces=[f for f in bm.faces if f.normal.dot(Vector((0,5.5,f.calc_center_median().z))-f.calc_center_median())<0]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append((k.cur[0],k.cur[1],m,bm))
def m_galleria(k):
    """crepaccio coperto: pareti di ghiaccio a faccette, cornici di neve, una costola di ghiaccio chiaro per modulo"""
    P=[(4.7,-.3),(4.75,1.5),(5.15,3.4),(5.3,5.6),(5.1,8),(4.4,10.2),(2.5,11.9),(0,12.5)];P=P+[(-x,y) for x,y in P[-2::-1]]
    H=('id','im','id','ik','id','ik','ik');galleria_o(k,P,lambda i,j:H[min(i,13-i)] if (i*2+j*3)%5 else 'im' if min(i,13-i)<5 else 'id',.38)
    R=[(5.1,-.4,2.6,.5,.75),(5.0,2.4,2.5,.42,.6),(5.3,5.4,2.7,.42,.6),(5.0,8.6,2.6,.46,.65),(3.5,11.3,2.5,.5,.7),(0,12.5,2.6,.5,.7)]
    giro_o(k,R+[(-x,y,z+.2,w,d) for x,y,z,w,d in R[-2::-1]],lambda i,q:'il' if q in(3,4) else 'ic' if q in(2,5) else 'im',7,.14,chiudi=False)
    for q in(-1,1):
        for m,w,h,d,x,y,z,rx,ry,rz in(('ic',1.7,.42,3,4.25,.42,-2.7,.05,.12,.42),('im',1.6,.4,2.6,4.35,.4,.4,-.05,-.18,.5),('il',1.5,.38,2.4,4.2,.36,3.4,.04,.2,.36)):lastra_o(k,m,w,h,d,q*x,y+(.08 if q<0 else 0),q*z,rx,q*ry,q*rz)
        k.drift('snb',1.7,3.4,.42,q*3.95,q*1.9,n=5);k.drift('sn',1.5,2.6,.36,q*3.9,-q*3.6,n=5)
        k.box('sn',.8,.28,2.7,q*4.95,3.55,-q*1.6,.1,0,q*.1,q*.12,sub=9);k.box('snb',.7,.24,2.1,q*5.0,6.3,q*.4,.1,0,-q*.12,q*.1,sub=9)
        for y,z,h in((4.5,.2,1.3),(4.2,.75,.8),(4.9,-.3,.7)):k.shard('glow',.22,h,q*5.05,y,q*z,rz=q*.85,seg=5)
    for x,h,z in((-2.6,1.1,-2),(-1,.8,.6),(.8,1.15,-3.2),(2.4,.9,-.6),(1.6,.7,4)):k.shard('il',.18,h,x,12.1-abs(x)*.25,z,rx=pi,seg=5)
    return dict(dist=2)
def p_galleria(k):
    """galleria di radici: terra e muschio scuri, radici che fanno da centine e corrono lungo le pareti, funghi accesi in basso"""
    P=[(4.9,-.3),(5,1.8),(5.4,4),(5.5,6.4),(5.1,8.8),(3.9,11),(2,12.3),(0,12.7)];P=P+[(-x,y) for x,y in P[-2::-1]]
    galleria_o(k,P,lambda i,j:('mosd','lfd','trd','lfd','mosd','lfd','trd')[(min(i,13-i)+j*2)%7],.35)
    for z,r,m,dz in((-3.1,.42,'tr',.7),(1.7,.5,'trd',-.8),(2.7,.27,'trl',.9)):
        R=[(4.95,-.4),(4.95,2.3),(5.15,5),(4.95,7.7),(4.1,10.1),(2.3,11.7),(0,12.3)];R=R+[(-x,y) for x,y in R[-2::-1]];giro_o(k,[(x,y,z+dz*S(i*1.1),r*(1.5 if i in(0,12) else 1),r*(1.5 if i in(0,12) else 1)) for i,(x,y) in enumerate(R)],lambda i,a,m=m:m,6,.08,chiudi=False)
    for q in(-1,1):
        # radici lungo la parete: entrano ed escono alla stessa quota, si collegano al modulo vicino
        radice_o(k,[(q*5.0,3.1,-5),(q*4.95,3.7,-2.6),(q*5.0,2.8,0),(q*4.95,2.4,2.6),(q*5.0,3.1,5)],.3,.3,'tr');radice_o(k,[(q*5.1,7.2,-5),(q*5.05,6.6,-2),(q*5.05,7.6,1.6),(q*5.1,7.2,5)],.2,.2,'trl',5)
        for x,z,r,m in((4.4,-3.9,.8,'mos'),(4.5,-1.2,.95,'mosd'),(4.35,1.5,.75,'mos'),(4.5,3.9,.9,'mosd')):k.rock(m,r,q*x,.15,q*z,.62)
        for i,(z,y) in enumerate(((-4.2,.5),(-2.2,.6),(.2,.5),(2.7,.6))):k.fan3(('lf2','lf3')[i%2],(q*4.45,y,q*z),(-q*.35,.85,.45*(1 if i%2 else -1)),1.25,.36)
        for z,h,r in((-2.8,.62,.34),(-2.3,.4,.24),(2.2,.7,.36),(2.75,.45,.22)):k.cy('wh',.08,h,q*3.95,0,q*z,5,b=0);k.lathe('glow',[(r,-.02),(r*.8,.12),(.02,.26)],q*3.95,h,q*z,7,axis='y',sub=9)
        for z,y in((0.6,5.2),(-3.9,8.4)):k.ball('glow',.15,.2,.15,q*5.0,y,q*z,5,3)
    for x,z,h in((-2.2,-1,.9),(1.4,.2,1.1),(-.6,3.6,.8)):k.tube('lf1',[(x,12.2,z),(x+.08,12-h*.5,z),(x,12-h,z)],.06,4);k.ball('pk',.2,.24,.2,x,11.9-h,z,6,4)
    return dict(dist=2)
MODELS.update({n:(p,globals()[n]) for p,L in dict(R='r_pipe r_wheel r_cliff r_cliffb r_cliffc r_rope r_grave r_tram r_ladle r_train r_nest r_mesa r_spire r_arco r_lame r_massi r_muro r_orlo r_orlo2 r_prua r_ponte r_costole',M='m_queue m_beacon m_dinner m_bell m_shelf m_boat m_tower m_monte m_arco m_crepa m_orlo m_orlo2 m_prua m_volta m_galleria',
 P='p_totem p_facetree p_bridge p_terrace p_bloom p_lotus p_drum p_orlo p_orlo2 p_prua p_radici p_steli p_galleria',F='f_lamps f_canal f_core f_mirror f_suntower f_swing f_stack f_line f_vulcano f_faglia f_canne f_lapilli f_muro f_orlo f_orlo2 f_prua',A='a_basin a_mirror a_islr a_islm a_islp a_islf a_whale a_lid a_coral').items() for n in L.split()})

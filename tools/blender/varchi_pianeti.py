# 7.5.0: emblemi dei varchi (v_*) e dettagli dei cinque pianeti (w_*). Misure fini (millesimi). Davanti = +z. I pianeti hanno raggio 1: la sfera la fa il gioco (src_planets.js), qui solo cio' che ci sta sopra
def mark(k):return len(k.parts)
def turn(k,n0,M):
    for p in k.parts[n0:]:p[3].transform(M)
def T(x,y,z):return Matrix.Translation((x,y,z))
def Rm(a,ax):return Matrix.Rotation(a,4,ax)
def ell(k,m,rx,ry,rz,x,y,z,seg=14,n=8):
    k.loft(m,[(y+ry*S(-pi/2+pi*(i/n)*.999+.0005),x,z,max(rx*C(-pi/2+pi*i/n),.002),max(rz*C(-pi/2+pi*i/n),.002)) for i in range(n+1)],seg,sub=9)
def fine(k):k.hi=1;k.ms=.01;k.ls=9;return k
def gun(k,z,f):
    """fucile laser lungo x, bocca a +x"""
    n=mark(k);q=lambda m,w,h,d,x,y,b=.012,**a:k.box(m,w,h,d,x,y,z,b,sub=9,**a)
    q('steel',.44,.15,.12,-.02,0,.03);q('steelD',.2,.19,.135,-.1,.005,.03);q('gold',.05,.2,.14,.03,0,.01);q('steelD',.16,.09,.09,-.3,-.03,.02,rz=.18);q('steel',.09,.19,.1,-.41,-.055,.025,rz=.1);q('steelD',.07,.16,.075,-.08,-.14,.015,rz=-.25)
    q('steelD',.28,.045,.06,.02,.1,.01);q('gold',.05,.06,.05,.12,.125,.01)
    k.lathe('steelD',[(.055,.2),(.055,.26),(.036,.27),(.036,.5),(.056,.51),(.056,.6),(.03,.6),(.026,.54)],0,0,z,10,axis='x',sub=9);k.lathe('glowC',[(.043,.29),(.047,.3),(.047,.34),(.043,.35)],0,0,z,10,axis='x',sub=9);k.lathe('glowC',[(.043,.4),(.047,.41),(.047,.45),(.043,.46)],0,0,z,10,axis='x',sub=9)
    k.box('glowC',.13,.055,.13,-.1,.01,z,.01,sub=9);k.disc('glowW',(.545,0,z),(1,0,0),.026,.012,8)
    turn(k,n,T(0,0,z)@Rm(f,'Z')@T(0,0,-z)) if f<pi/2 else turn(k,n,T(0,0,z)@Matrix.Diagonal((-1,1,1,1))@Rm(pi-f,'Z')@T(0,0,-z))
    if f>pi/2:
        for p in k.parts[n:]:bmesh.ops.reverse_faces(p[3],faces=p[3].faces[:])
def v_armeria(k):
    fine(k);pts=[(0,.5),(.4,.36),(.42,-.08),(.25,-.38),(0,-.56),(-.25,-.38),(-.42,-.08),(-.4,.36)]
    def plate(m,s,d,z,b):
        bm=bmesh.new();v=[bm.verts.new((x*s,y*s,0)) for x,y in pts];f=bm.faces.new(v);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,d),verts=[q for q in r['geom'] if isinstance(q,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=1,affect='EDGES',clamp_overlap=True);bm.transform(T(0,0,z));k.add(bm,m,9)
    plate('gold',1.02,.09,-.12,.02);plate('steelD',.9,.12,-.11,.015);plate('rust',.72,.12,-.1,.012)
    for x,y in pts:k.lathe('goldD',[(.028,0),(.028,.02),(.012,.035)],x*.955,y*.955,-.03,6,sub=9)
    gun(k,.1,.8);gun(k,.23,pi-.8)
    k.lathe('gold',[(.12,.28),(.125,.3),(.1,.33),(.07,.335),(.07,.31),(0,.31)],0,0,0,12,sub=9);k.disc('glowA',(0,0,.315),(0,0,1),.07,.02,10)
    return dict(dist=.3,ground=False,rays=48)
def v_santuario(k):
    fine(k)
    k.torus('gold',.42,.035,0,.08,-.12,24,6);k.torus('goldD',.33,.014,0,.08,-.12,24,5)
    for i in range(16):
        a=i*2*pi/16;d=Vector((C(a),S(a),0));o=Vector((0,.08,-.12));L=.17 if i%2==0 else .1;k.beam('glowA' if i%2==0 else 'gold',o+d*.46,o+d*(.46+L),.05 if i%2==0 else .035,.03)
    # ali: tre file di penne
    for sd in(-1,1):
        for r,(n,L,w) in enumerate(((5,.52,.13),(4,.38,.11),(3,.25,.09))):
            for i in range(n):
                a=.95-.36*i-.1*r;c=Vector((sd*(.13+.015*i),.12-.045*i,.0+.035*r));d=Vector((sd*C(a),S(a),0));q=Vector((-d.y,d.x,0));ln=L*(1-.09*i);bm=bmesh.new()
                prof=[(0,.35),(.3,.9),(.7,1),(.92,.6),(1,.08)];P=[c+d*ln*t+q*w*.5*h for t,h in prof]+[c+d*ln*t-q*w*.5*h for t,h in prof[::-1]]
                f=bm.faces.new([bm.verts.new(p) for p in P]);e=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,.03),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);k.add(bm,'cream' if (i+r)%2==0 else 'stone',9)
    # coppa con la goccia di luce
    k.lathe('gold',[(.2,-.5),(.2,-.46),(.09,-.42),(.05,-.36),(.05,-.28),(.09,-.24),(.2,-.14),(.235,-.02),(.2,-.02),(.16,-.12),(.05,-.2)],0,0,.12,14,axis='y',sub=9,cap=False);k.torus_y('cream',.225,.02,0,-.02,.12,14)
    k.lathe('glowW',[(0,-.2),(.12,-.12),(.155,0),(.12,.12),(.06,.24),(0,.38)],0,.06,.12,12,axis='y',sub=9)
    k.lathe('glowC',[(0,-.1),(.05,-.05),(.065,.02),(.045,.1),(0,.2)],0,.05,.25,8,axis='y',sub=9)
    return dict(dist=.3,ground=False,rays=48)
def v_patto(k):
    fine(k)
    k.torus('wine',.5,.03,0,.02,-.16,28,5);k.torus('glowR',.44,.01,0,.02,-.15,28,4)
    for i in range(7):a=pi/2+i*2*pi/7;d=Vector((C(a),S(a),0));k.shard('obs',.05,.2,d.x*.5,.02+d.y*.5,-.16,rz=a-pi/2,seg=4)
    # polso e mano con gli artigli
    k.lathe('ink',[(.2,-.62),(.17,-.5),(.12,-.38),(.15,-.28)],0,0,0,8,axis='y',sub=9);k.lathe('gold',[(.165,-.5),(.18,-.47),(.17,-.43)],0,0,0,8,axis='y',sub=9,cap=False);k.lathe('glowR',[(.176,-.475),(.186,-.465),(.176,-.455)],0,0,0,8,axis='y',sub=9,cap=False)
    ell(k,'obs',.21,.1,.17,0,-.26,0,10,6)
    for a,r0,h in((-2.75,.17,.36),(-2.05,.16,.44),(-1.45,.16,.47),(-.75,.17,.4),(.9,.16,.3),(2.2,.16,.3)):
        d=Vector((C(a),0,S(a)));b=Vector((0,-.24,0))+d*r0;P=[b,b+d*.14+Vector((0,.12,0)),b+d*.13+Vector((0,.12+h*.42,0)),b-d*.02+Vector((0,.1+h*.82,0))]
        for i,(p,q) in enumerate(zip(P,P[1:])):k.beam('obs' if i%2==0 else 'steelD',p,q,.075-.012*i,.075-.012*i)
        for p in P[1:3]:ell(k,'obs',.05,.05,.05,p.x,p.y,p.z,6,4)
        t=(P[3]-P[2]).normalized();k.beam('gold',P[3],P[3]+t*.05-d*.03,.04,.04);k.beam('gold',P[3]+t*.05-d*.03,P[3]+t*.1-d*.085,.024,.024)
    # fiamma con l'occhio
    k.lathe('glowV',[(0,-.16),(.13,-.08),(.17,.04),(.13,.18),(.06,.32),(0,.5)],0,.02,0,10,axis='y',sub=9)
    for sd,h in((-1,.24),(1,.3)):k.lathe('glowV',[(0,-.02),(.06,.04),(.05,.12),(0,h)],sd*.14,.06,.02,7,axis='y',sub=9)
    ell(k,'glowW',.11,.065,.05,0,.06,.145,10,6);ell(k,'ink',.03,.055,.03,0,.06,.19,6,4)
    return dict(dist=.25,ground=False,rays=48)
def v_sfida(k):
    fine(k)
    k.lathe('gold',[(.4,-.1),(.45,-.07),(.46,0),(.45,.07),(.4,.1),(.37,.1),(.36,.05)],0,0,0,22,sub=9);k.disc('cream',(0,0,.05),(0,0,1),.365,.02,22);k.torus('goldD',.46,.014,0,0,0,22,4)
    for i in range(12):
        a=i*pi/6;d=Vector((C(a),S(a),0));o=Vector((0,0,.075));k.beam('ink' if i%3 else 'wine',o+d*.29,o+d*.345,.028 if i%3 else .045,.02)
    n=mark(k);bm=bmesh.new();V=[bm.verts.new((0,0,.078))]+[bm.verts.new((S(a)*.27,C(a)*.27,.078)) for a in[j*1.75/8 for j in range(9)]]
    for j in range(8):bm.faces.new((V[0],V[j+2],V[j+1]))
    k.parts.append(('base',1,'glowR',bm))
    k.beam('ink',(0,-.05,.1),(0,.27,.1),.036,.02);k.beam('ink',(-.04,.01,.115),(S(1.75)*.24,C(1.75)*.24,.115),.036,.02);k.lathe('gold',[(.05,.08),(.05,.13),(.02,.14)],0,0,0,8,sub=9)
    k.lathe('steelD',[(.05,.44),(.05,.52)],0,0,0,8,axis='y',sub=9);k.lathe('gold',[(.075,.5),(.09,.52),(.09,.6),(.07,.62)],0,0,0,10,axis='y',sub=9)
    for sd in(-1,1):
        n=mark(k);k.lathe('goldD',[(.03,.44),(.03,.5)],0,0,0,6,axis='y',sub=9);k.lathe('gold',[(.05,.49),(.05,.55)],0,0,0,8,axis='y',sub=9);turn(k,n,Rm(sd*.72,'Z'))
        # saette ai lati
        x=sd*.6;P=[(x-.02,.26),(x+.09,.26),(x+.03,.06),(x+.11,.06),(x-.07,-.26),(x-.01,-.02),(x-.1,-.02)];bm=bmesh.new();f=bm.faces.new([bm.verts.new((a,b,-.03)) for a,b in P]);e=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,.06),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append(('base',1,'glowA',bm))
    return dict(dist=.25,ground=False,rays=48)
def v_caduti(k):
    fine(k)
    for i in range(9):a=i*.698;k.rock('stoneD' if i%2 else 'stone',.13,C(a)*.34,-.5,S(a)*.24,sy=.6)
    k.lathe('stoneD',[(.44,-.62),(.4,-.52),(.3,-.47)],0,0,0,10,axis='y',sub=9)
    # elmo aperto, spaccato
    k.loft('steel',[(-.46,0,0,.27,.27),(-.38,0,0,.31,.31),(-.16,0,0,.33,.33),(.02,0,0,.28,.28),(.12,0,0,.17,.17),(.16,0,0,.03,.03)],14,sub=9);k.torus_y('steelD',.3,.035,0,-.44,0,14);k.box('gold',.05,.6,.05,0,-.1,.0,.01) if 0 else None
    n=mark(k);k.torus('gold',.325,.022,0,-.12,0,18,5);turn(k,n,T(0,0,0)@Rm(pi/2,'Y'))
    k.box('ink',.42,.17,.12,0,-.2,.27,.03,sub=9);k.box('glowV',.13,.05,.04,-.1,-.19,.335,.008,rz=-.15,sub=9);k.box('glowV',.13,.05,.04,.1,-.19,.335,.008,rz=.15,sub=9)
    for p,q in(((.09,.13,.2),(.15,.0,.28)),((.15,.0,.28),(.08,-.06,.33))):k.beam('ink',p,q,.03,.05)
    # lama piantata dietro
    n=mark(k);k.box('cream',.085,.7,.025,0,.3,0,.01,sub=9,taper=None);k.box('steel',.03,.66,.035,0,.28,0,0,sub=9);k.box('gold',.3,.05,.07,0,-.06,0,.015,sub=9);turn(k,n,T(-.24,.1,-.2)@Rm(.32,'Z'))
    for x,y,z,s in((.33,.24,.05,1),(.13,.44,-.02,.8),(.47,.02,.08,.65)):
        k.lathe('glowV',[(0,-.13*s),(.065*s,0),(0,.17*s)],x,y,z,6,axis='y',sub=9);k.lathe('glowW',[(0,-.05*s),(.025*s,.01),(0,.08*s)],x-.01,y+.01,z+.05*s,5,axis='y',sub=9)
    return dict(dist=.3,ground=False,rays=48)
def v_mio(k):
    fine(k)
    k.drift('rust',1.15,.8,.26,0,0,n=8,y=-.56);k.rock('stoneD',.1,.42,-.46,.18);k.rock('stoneD',.08,-.45,-.47,.2)
    n=mark(k)
    k.box('steelD',.62,.16,.44,0,0,0,.03,sub=9);k.box('steel',.5,.14,.36,-.02,.12,0,.04,sub=9);k.box('steel',.3,.2,.28,-.08,.27,0,.04,sub=9);k.box('ink',.22,.11,.04,-.08,.28,.14,.02,sub=9);k.box('glowC',.06,.05,.02,-.13,.28,.165,.005,sub=9);k.box('glowC',.03,.02,.02,-.03,.27,.165,0,sub=9)
    k.box('gold',.52,.03,.03,-.02,.06,.2,.005,sub=9);k.lathe('steelD',[(.035,0),(.035,.22),(.05,.23),(.05,.28)],.2,.17,0,8,axis='x',sub=9)
    for sx,sz,dy,rz in((-.33,.2,-.06,0),(.34,.2,-.1,.35),(-.33,-.2,-.06,0),(.36,-.2,.02,-.3)):
        m=mark(k);k.prism('ink',[(-.15,-.09),(.15,-.09),(.19,.0),(.12,.1),(-.12,.1),(-.19,.0)],.13,0,b=.015,sub=9)
        for q in(-.09,0,.09):k.lathe('steel',[(.042,-.08),(.042,.08)],0,-.01,q,8,axis='x',sub=9)
        k.box('gold',.15,.03,.2,0,.12,0,.01,sub=9);turn(k,m,T(sx,dy-.04,sz)@Rm(rz,'Z'))
    k.beam('steelD',(-.2,.36,-.08),(-.3,.66,-.1),.022,.022);k.beam('steelD',(-.3,.66,-.1),(-.2,.76,-.1),.018,.018);k.quad('glowC',[(-.3,.66,-.1),(-.27,.55,-.1),(-.06,.55,-.08),(-.1,.64,-.09)])
    k.beam('ink',(.1,.2,.19),(.22,.08,.2),.03,.02);k.beam('ink',(.22,.08,.2),(.18,-.02,.23),.03,.02)
    turn(k,n,T(0,-.17,.02)@Rm(-.24,'Z')@Rm(.12,'X'))
    return dict(dist=.35,ground=False,rays=48)
# ---- cartelli del bivio (b_*): servono solo a tools/icone.py, nel gioco non entrano ----
def rk(k,m,r,x,y,z,sy=.8):k.rock(m,r,x,y,z,sy=sy)
def b_strada(k):
    fine(k);bm=bmesh.new();N=10;V=[]
    f=lambda t:(.22*S(t*2.6),-.45+.2*t,.55-1.25*t,.42-.2*t)
    for i in range(N+1):x,y,z,w=f(i/N);V.append([bm.verts.new((x-w,y,z)),bm.verts.new((x+w,y,z)),bm.verts.new((x+w,y-.1,z)),bm.verts.new((x-w,y-.1,z))])
    for A,B in zip(V,V[1:]):
        for j in range(4):bm.faces.new((A[j],A[(j+1)%4],B[(j+1)%4],B[j]))
    bm.faces.new(V[0]);bm.faces.new(V[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);k.add(bm,'steelD',9)
    for i in(0,1,2,3,4):
        a=f(i*.2+.04);b=f(i*.2+.13);k.beam('glowW',(a[0],a[1]+.012,a[2]),(b[0],b[1]+.012,b[2]),.05,.02)
    for sd in(-1,1):
        for i in range(9):a=f(i/9);b=f((i+1)/9);k.beam('glowC',(a[0]+sd*a[3],a[1]+.02,a[2]),(b[0]+sd*b[3],b[1]+.02,b[2]),.03,.04)
    k.lathe('glowA',[(0,-.24),(.17,-.17),(.24,0),(.17,.17),(0,.24)],.12,.1,-.85,14,axis='y',sub=9)
    for x,s in((-.52,.3),(-.34,.2),(.6,.26)):k.shard('rust',s*.7,s*1.5,x,-.28,-.7,seg=4)
    return dict(dist=.3,ground=False,rays=32)
def b_passo(k):
    fine(k);k.disc('ink',(0,-.1,-.12),(0,0,1),.36,.04,14);k.disc('glowC',(0,-.12,-.1),(0,0,1),.24,.03,12);k.disc('glowW',(0,-.14,-.08),(0,0,1),.12,.03,10)
    for i in range(11):
        a=-.35+i*(pi+.7)/10;rk(k,['stone','stoneD','rust'][i%3],.17+.03*S(i*2.3),C(a)*.44,-.1+S(a)*.44,0,sy=.95)
    for sd in(-1,1):
        rk(k,'stoneD',.22,sd*.5,-.38,.05);k.shard('stone',.13,.5,sd*.52,.0,-.05,rz=-sd*.2,seg=5)
        k.beam('gold',(sd*.36,-.5,.2),(sd*.36,-.2,.2),.04,.04);k.lathe('glowA',[(0,-.05),(.05,0),(0,.1)],sd*.36,-.14,.2,6,axis='y',sub=9)
    return dict(dist=.3,ground=False,rays=32)
def b_caccia(k):
    '''fauci spalancate'''
    fine(k)
    for up in(1,-1):
        n=mark(k);k.loft('wine',[(.1,0,-.06,.43,.4),(.24,0,-.08,.44,.4),(.36,0,-.14,.34,.3),(.42,0,-.2,.16,.16)],12,sub=9);k.loft('glowR',[(.085,0,-.04,.34,.32),(.1,0,-.04,.36,.34)],12,sub=9)
        for i in range(7):
            a=pi*.5+(i-3)*.42;x,z=C(a)*.39,-.05+S(a)*.36;h=.2 if i in(1,5) else .13;k.lathe('cream',[(.05,.12),(.045,.06),(0,.1-h)],x,0,z,5,axis='y',sub=9)
        if up<0:turn(k,n,T(0,-.06,0)@Rm(.42,'X')@Matrix.Diagonal((1,-1,1,1)));[bmesh.ops.reverse_faces(p[3],faces=p[3].faces[:]) for p in k.parts[n:]]
        else:turn(k,n,T(0,.02,0)@Rm(-.35,'X'))
    for sd in(-1,1):
        ell(k,'glowA',.085,.06,.05,sd*.2,.4,.1,8,5);k.box('ink',.02,.09,.03,sd*.2,.4,.15,0);k.lathe('stoneD',[(.09,0),(.07,.12),(.0,.34)],sd*.34,.34,-.2,6,axis='y',sub=9);k.box('wine',.2,.04,.1,sd*.2,.475,.08,.01,rz=sd*.35,sub=9)
    k.loft('glowR',[(-.12,0,.12,.1,.2),(-.08,0,.13,.12,.24)],8,sub=9)
    return dict(dist=.25,ground=False,rays=32)
def b_mini(k):
    '''maschera del guardiano'''
    fine(k);k.loft('steel',[(-.5,0,0,.12,.12),(-.4,0,0,.24,.22),(-.1,0,0,.36,.3),(.2,0,0,.38,.3),(.38,0,0,.28,.24),(.46,0,0,.08,.08)],8,sub=9)
    k.prism('gold',[(.3,.3),(.38,.1),(.36,-.3),(.26,-.36)],.09,0,b=.015,sub=9);k.torus_y('gold',.375,.03,0,.24,0,12)
    for sd in(-1,1):
        k.box('ink',.2,.11,.1,sd*.16,.06,.26,.01,rz=sd*.25,sub=9);k.box('glowR',.14,.05,.05,sd*.16,.055,.32,.006,rz=sd*.25,sub=9);k.box('steelD',.19,.22,.12,sd*.2,-.2,.2,.03,ry=sd*.4,sub=9)
        for i in range(3):k.box('ink',.02,.1,.03,sd*(.1+.05*i),-.22,.29-.03*i,0,ry=sd*.4,sub=9)
        k.lathe('cream',[(.13,0),(.1,.12),(.07,.26),(0,.46)],0,0,0,7,axis='y',sub=9);turn(k,len(k.parts)-1,T(sd*.3,.24,0)@Rm(-sd*.75,'Z'))
    k.lathe('glowA',[(0,-.07),(.055,0),(0,.09)],0,.36,.25,6,axis='y',sub=9)
    return dict(dist=.25,ground=False,rays=32)
def b_arena(k):
    fine(k);k.lathe('stoneD',[(.62,-.3),(.6,-.24),(.44,-.24)],0,0,0,18,axis='y',sub=9,cap=False);k.disc('rust',(0,-.27,0),(0,1,0),.5,.03,18);k.disc('glowR',(0,-.235,0),(0,1,0),.3,.01,16);k.disc('rust',(0,-.225,0),(0,1,0),.24,.01,16)
    for i in range(14):
        a=(i+.5)*2*pi/14;x,z=C(a)*.55,S(a)*.55;h=.42 if z<.1 else .16;k.box('stone' if i%2 else 'stoneD',.17,h,.13,x,-.26+h/2,z,.012,ry=-a+pi/2,sub=9)
        if z<.1:k.box('gold',.2,.045,.16,x,-.26+h+.01,z,.01,ry=-a+pi/2,sub=9)
    for sd in(-1,1):
        k.lathe('steelD',[(.05,-.26),(.035,.34),(.09,.4),(.1,.46)],sd*.52,0,.12,8,axis='y',sub=9);k.lathe('glowA',[(0,.42),(.085,.48),(.06,.6),(0,.76)],sd*.52,0,.12,7,axis='y',sub=9);k.lathe('glowW',[(0,.45),(.04,.5),(0,.62)],sd*.52,0,.17,6,axis='y',sub=9)
    k.beam('cream',(-.2,-.18,.12),(.2,.22,-.1),.05,.03);k.beam('cream',(.2,-.18,.12),(-.2,.22,-.1),.05,.03);k.beam('gold',(-.2,-.05,.08),(-.09,-.16,.1),.04,.04);k.beam('gold',(.2,-.05,.08),(.09,-.16,.1),.04,.04)
    return dict(dist=.3,ground=False,rays=32)
def b_tempesta(k):
    fine(k)
    for x,y,z,r,m in((-.3,.22,0,.24,'steel'),(.02,.32,-.05,.32,'cream'),(.34,.22,0,.23,'steel'),(-.1,.16,.12,.24,'cream'),(.18,.14,.12,.22,'steel'),(-.42,.14,.02,.15,'steelD'),(.48,.13,.02,.14,'steelD')):ell(k,m,r,r*.72,r*.8,x,y,z,12,8)
    P=[(.06,.08),(.2,.08),(.1,-.12),(.22,-.12),(-.06,-.56),(.02,-.24),(-.1,-.24)];bm=bmesh.new();f=bm.faces.new([bm.verts.new((a,b,.16)) for a,b in P]);e=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,.09),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.triangulate(bm,faces=bm.faces[:]);k.parts.append(('base',1,'glowA',bm))
    for x,y,s in((-.42,-.14,1),(-.28,-.36,.8),(.36,-.2,.9),(.44,-.42,.7)):k.beam('glowC',(x+.05*s,y+.1*s,.1),(x-.05*s,y-.1*s,.1),.045,.03)
    return dict(dist=.3,ground=False,rays=32)
def b_agguato(k):
    '''tre punte che arrivano da ogni parte su un bersaglio'''
    fine(k);k.torus('glowR',.2,.045,0,0,-.04,20,5);k.disc('glowW',(0,0,-.03),(0,0,1),.06,.03,8)
    for a in(pi/2,pi/2+2.094,pi/2-2.094):
        n=mark(k);k.lathe('steel',[(0,.24),(.14,.46),(.07,.43),(.05,.43)],0,0,0,4,axis='y',sub=9,cap=False);k.lathe('goldD',[(.045,.4),(.045,.66)],0,0,0,6,axis='y',sub=9)
        for q in(0,1):k.box('glowR',.26 if q==0 else .03,.16,.02 if q==0 else .2,0,.62,0,.004,sub=9)
        turn(k,n,Rm(a-pi/2,'Z'))
    return dict(dist=.25,ground=False,rays=32)
# ---- pianeti ----
def core(k):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=.985);k.parts.append(('core',1,list(k.P)[0],bm))
def on(v,h=1.0):v=Vector(v).normalized();return T(*(v*h))@v.to_track_quat('Y','X').to_matrix().to_4x4()
def w_robigo(k):
    """un anello di sassi e sabbia, un arco di roccia e i pinnacoli del deserto: solo natura (7.8.1)"""
    fine(k);core(k);n=mark(k);N=78
    for i in range(N):
        a=i*2*pi/N;q=1.36+.05*S(i*2.4);m=mark(k);r=(.075,.045,.06,.035,.09,.05)[i%6]*(1.25 if i%13==0 else 1);k.rock(('sand','rust','sandL','sandD')[i%4],r,0,q,.045*S(i*1.7),sy=.8);turn(k,m,Rm(a-pi/2,'Z'))
    for i in range(110):
        a=i*2.39996;q=1.24+.26*((i*7)%11)/11;m=mark(k);k.box('sandL' if i%3 else 'sand',.022,.016,.022,0,q,.02*S(i),0,sub=9);turn(k,m,Rm(a,'Z'))
    turn(k,n,Rm(.42,'X')@Rm(pi/2,'X')@Rm(.2,'Z'))
    # arco di roccia sulla cima
    m=mark(k);P=[(C(pi*i/8)*.26,S(pi*i/8)*.32,0) for i in range(9)];W=[.1,.08,.065,.06,.058,.06,.07,.085,.11]
    for i in range(8):k.beam(('rust','sand','sandL','sand')[i%4],P[i],P[i+1],W[i]*1.5,W[i]*1.3)
    k.rock('sandD',.12,.27,.0,.05,sy=.6);k.rock('sandD',.1,-.27,.0,-.03,sy=.6);turn(k,m,on((.3,.86,.42),.99))
    # pinnacoli con il cappello
    for v,s in(((-.52,.62,.55),1.1),((-.62,.5,.6),.75),((.72,-.5,.5),1),((.62,-.62,.46),.7),((-.2,.9,-.1),1),((.85,.1,-.5),1),((-.75,-.45,.4),.9)):
        m=mark(k);k.box('sandD',.12,.05,.12,0,.02,0,.02,sub=9);k.box('rust',.075,.13,.075,0,.1,0,.012,sub=9);k.box('sand',.06,.08,.06,0,.2,0,.01,sub=9);k.box('sandL',.12,.05,.12,0,.255,0,.014,sub=9);turn(k,m,on(v,1.0)@Matrix.Scale(s,4))
    return dict(dist=.35,ground=False,rays=40)
def mont(k,m,mc,w,h,lx=0,lz=0,seg=6,cap=.55):
    """picco a facce: base larga, spalla, cima storta; mc = cima di un altro colore"""
    t=cap;f=lambda u:(u*h,lx*u*u,lz*u*u,w*(1-u)**.9*.5+.004,w*(1-u)**.9*.46+.004);k.loft(m,[(-.05,0,0,w*.56,w*.52),f(.0),f(.3),f(t)],seg,sub=9);k.loft(mc,[(t*h-.004,lx*t*t,lz*t*t,f(t)[3]*1.12,f(t)[4]*1.12),f((1+t)/2),f(1)],seg,sub=9)
def w_manes(k):
    """ghiacciai: due catene di picchi, i crepacci li scava plSurf e iceberg alla deriva (7.11.0: niente volto)"""
    fine(k);core(k);rr=random.Random(4)
    def range_(a,b,n,h0,w0):
        A,B=Vector(a).normalized(),Vector(b).normalized()
        for i in range(n):
            t=i/(n-1);e=S(pi*(t*.86+.07));v=A.slerp(B,t)+Vector((rr.uniform(-.05,.05),rr.uniform(-.05,.05),rr.uniform(-.05,.05)));m=mark(k);h=h0*(.45+.6*e)*(1 if i%2 else .72);mont(k,'il' if i%2 else 'ic','sn',w0*(.8+.5*e),h,rr.uniform(-.05,.05),rr.uniform(-.05,.05),6 if i%2 else 5,.42);turn(k,m,on(v,.99))
    range_((-.95,.5,.25),(.35,1,.35),9,.4,.3);range_((.98,.1,.3),(.35,-.95,.25),8,.3,.26);range_((-.5,-.6,-.7),(.6,.3,-.8),7,.34,.3)
    # iceberg staccati che gli galleggiano attorno
    n=mark(k)
    for i,(a,r,z) in enumerate(((.3,1.4,.05),(.95,1.34,-.04),(1.5,1.44,.02),(2.6,1.36,.04),(3.3,1.42,-.05),(4.1,1.35,.03),(5.0,1.43,0),(5.7,1.36,-.03))):
        m=mark(k);q=.05+.035*((i*3)%4)/3;k.rock('il' if i%2 else 'sn',q,0,0,0,sy=.55);k.shard('ic',q*.9,q*2.2,0,-q*.2,0,rz=pi,seg=5);k.shard('sn',q*.6,q*1.3,q*.2,q*.2,0,rz=-.2,seg=5);turn(k,m,Rm(a,'Z')@T(0,r,z))
    turn(k,n,Rm(-.38,'X')@Rm(pi/2,'X')@Rm(.2,'Z'))
    return dict(dist=.35,ground=False,rays=40)
def w_persona(k):
    """il pianeta porta una maschera: penne, radici che lo abbracciano, chiome"""
    fine(k);core(k);n=mark(k)
    for i in range(11):
        a=(i-5)*.27;L=1.7-.1*abs(i-5);m=['pk','ye','lf2'][i%3];d=Vector((S(a),C(a),-.12));c=Vector((S(a)*.9,.7+C(a)*.55,-.12));q=Vector((C(a),-S(a),0));bm=bmesh.new();P=[(0,.12),(.35,.22),(.75,.2),(1,.03)];A=[c+d*L*t+q*w for t,w in P]+[c+d*L*t-q*w for t,w in P[::-1]];f=bm.faces.new([bm.verts.new(p) for p in A]);e=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,.09),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);k.add(bm,m,9);k.beam('woodD',c,c+d*L*.9,.06,.14)
    P0=k.P;maschera(k,0,0,0,2.3,2.9,'wood',ry=pi/2,c2='wh',c3='pk');k.torus('woodD',.2,.05,0,.95,.5,10,5);k.disc('ye',(0,.95,.52),(0,0,1),.16,.05,8)
    turn(k,n,T(0,.04,.92)@Rm(-.06,'X')@Matrix.Scale(.4,4))
    rr=random.Random(5)
    def arcp(a,b,h,j):return [(Vector(a).normalized().slerp(Vector(b).normalized(),t/8)*(1.0+h*S(t/8*pi)+rr.uniform(-j,j))) for t in range(9)]
    for a,b in(((.55,.5,.6),(.3,-.9,-.2)),((-.6,.35,.6),(-.4,-.8,.45)),((.5,-.4,.75),(1,.2,-.6)),((-.5,-.35,.8),(-1,.4,-.4)),((-.2,1,.1),(.3,.2,-1)),((.7,.7,.1),(-.1,-.2,-1))):k.tube('root',[tuple(p) for p in arcp(a,b,.03,.02)],.035,6)
    for i in range(40):
        v=Vector((rr.uniform(-1,1),rr.uniform(-1,1),rr.uniform(-1,1)))
        if v.length<.2:continue
        v.normalize()
        if v.z>.5 and abs(v.x)<.62 and abs(v.y)<.72:continue
        m=mark(k);r=rr.uniform(.07,.14);k.rock(['lf1','lf2','lfd'][i%3],r,0,r*.4,0,sy=.75);k.rock(['lf2','lf1','lf2'][i%3],r*.7,r*.7,r*.4,r*.3,sy=.75)
        if i%4==0:k.shard('pk',.03,.12,0,r*.8,0,seg=5);k.rock('glow',.022,0,r+.1,0)
        turn(k,m,on(v,.98))
    return dict(dist=.35,ground=False,rays=40)
def w_favilla(k):
    """crosta spaccata: un vulcano con le colate, coni minori, zolle sollevate attorno allo squarcio (lo squarcio di magma lo fa plSurf) (7.11.0: niente catene)"""
    fine(k);core(k);rr=random.Random(6)
    def cone(v,s,riv,seed):
        r2=random.Random(seed);m=mark(k);k.lathe('bs',[(.34,-.03),(.24,.08),(.16,.2),(.105,.31),(.085,.31),(.07,.25)],0,0,0,10,axis='y',sub=9,cap=False);k.lathe('bsd',[(.36,-.04),(.3,.03),(.245,.085)],0,0,0,10,axis='y',sub=9,cap=False);k.lathe('bsl',[(.108,.295),(.112,.318),(.084,.318)],0,0,0,10,axis='y',sub=9,cap=False)
        k.disc('glow2',(0,.27,0),(0,1,0),.085,.015,10);k.disc('glow3',(0,.283,0),(0,1,0),.045,.012,8)
        for j in range(riv):
            a=j*2*pi/riv+seed;P=[(.09,.315),(.135,.255),(.185,.175),(.25,.095),(.34,.02)];Q=[]
            for n,(r,y) in enumerate(P):b=a+.16*S(n*1.9+j);Q.append((C(b)*r,y+.008,S(b)*r))
            for n,(A,B) in enumerate(zip(Q,Q[1:])):k.beam('glow3' if n==0 else 'glow' if n<3 else 'glow2',A,B,.05-.006*n,.03)
        for j in range(5):a=r2.uniform(0,6.28);k.rock('bsd',.05,C(a)*.3,.03,S(a)*.3,sy=.7)
        turn(k,m,on(v,.985)@Matrix.Scale(s,4))
    cone((.44,.6,.68),1.1,5,1);cone((-.78,.5,.3),.62,3,2);cone((.88,-.3,.3),.6,3,3);cone((-.2,-.95,.1),.7,3,4);cone((.1,.3,-1),1.1,5,5);cone((-.85,-.3,-.5),.6,3,6)
    # fontana del vulcano: spruzzi che salgono e ricadono
    m=mark(k)
    for j in range(5):
        a=j*1.257+.4;R=.13+.05*(j%2);H=.3+.09*((j*2)%3)
        for t in range(7):u=t/6;k.rock('glow3' if t<2 else 'glow' if t<5 else 'glow2',.03-.0025*t,C(a)*R*u*1.5,.32+H*4*u*(1-u)*.75,S(a)*R*u*1.5)
    turn(k,m,on((.44,.6,.68),.985)@Matrix.Scale(1.1,4))
    # zolle di crosta sollevate sull'orlo dello squarcio, inclinate verso l'esterno
    c=Vector((-.17,-.2,.96)).normalized();u=Vector((.98,0,.17)).normalized();u=(u-c*u.dot(c)).normalized();w=c.cross(u)
    for i in range(9):
        a=i*2*pi/9+rr.uniform(-.12,.12);d=.6+rr.uniform(-.04,.05);v=(c+(u*C(a)+w*S(a))*d).normalized();ot=(u*C(a)+w*S(a));ot=(ot-v*ot.dot(v)).normalized();m=mark(k);W=rr.uniform(.2,.28);h=rr.uniform(.05,.075)
        sg=(5,4,6,5,7,4,5,6,5)[i];W=(.3,.2,.26,.17,.31,.22,.27,.19,.24)[i];e=(.62,.9,.5,1,.55,.75,.6,.85,.7)[i];L=lambda y,q:(y,.012*q*S(i),0,W*.66*q,W*.66*e*q);n2=mark(k);k.loft('bsd',[L(-.05,.7),L(-.01,1)],sg,sub=9);k.loft('bs' if i%3 else 'bsl',[L(-.01,1.03),L(.035,1.0),L(.05,.84)],sg,sub=9);k.loft('glow2',[L(-.068,.5),L(-.05,.72)],sg,sub=9);turn(k,n2,Rm(-.35-.3*rr.random(),'X')@Rm(rr.uniform(-.6,.6),'Y'))
        z=ot;y=v;x=y.cross(z);M=Matrix((( x.x,y.x,z.x,v.x*1.02),(x.y,y.y,z.y,v.y*1.02),(x.z,y.z,z.z,v.z*1.02),(0,0,0,1)));turn(k,m,M)
    # schegge di crosta saltate via, ancora calde sotto
    for i in range(12):
        a=rr.uniform(0,6.28);d=rr.uniform(.05,.45);v=(c+(u*C(a)+w*S(a))*d).normalized();m=mark(k);q=rr.uniform(.03,.065);k.rock('bs' if i%2 else 'bsl',q,0,0,0,sy=.6);k.rock('glow2',q*.6,0,-q*.45,0,sy=.5);turn(k,m,on(v,1.12+rr.uniform(0,.26)))
    return dict(dist=.3,ground=False,rays=40)
def w_augura(k):
    """un'onda che fa il giro del mondo e un astrolabio spezzato"""
    fine(k);core(k)
    # cresta: sezione che si arriccia, portata lungo un cerchio, alta in mezzo e bassa alle punte
    n=mark(k);N=46;R=[];prof=[(0,-.24),(.05,-.12),(.15,-.03),(.27,.02),(.335,.09),(.33,.17),(.285,.215),(.25,.19),(.27,.14),(.24,.09),(.15,.055),(.06,.06),(0,.1)]
    for mi,(a,b) in(('sea',(0,3)),('m3',(2,5)),('m1',(4,8)),('seaD',(7,13))):
        bm=bmesh.new();R=[]
        for i in range(N+1):
            t=i/N;u=-1.5+3.0*t;h=max(.03,S(t*pi)**.7)*(1+.12*S(t*21));P=[]
            for y,z in prof[a:b]:
                r=.985+y*h;la=.12+z*h*1.05;P.append(bm.verts.new((r*S(u)*C(la),r*S(la),r*C(u)*C(la))))
            R.append(P)
        for A,B in zip(R,R[1:]):
            for i in range(len(A)-1):bm.faces.new((A[i],B[i],B[i+1],A[i+1]))
        bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4);bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update();k.parts.append(('base',1,mi,bm))
        q=[bm.verts.new(v.co*1) for v in []]
    rr=random.Random(3)
    for i in range(26):
        t=rr.uniform(.15,.85);u=-1.5+3*t;h=S(t*pi)**.7;r=1.0+(.33+rr.uniform(0,.1))*h;la=.12+rr.uniform(.12,.34)*h;k.rock('glow',rr.uniform(.012,.028),r*S(u)*C(la),r*S(la),r*C(u)*C(la))
    turn(k,n,Rm(-.5,'Z')@Rm(.25,'X')@Rm(-.35,'Y'))
    def ring(R,w,d,a0,a1,m,M,tick=0):
        n=mark(k);N=int((a1-a0)*9);bm=bmesh.new();V=[]
        for i in range(N+1):
            a=a0+(a1-a0)*i/N;V.append([bm.verts.new((C(a)*r,z,S(a)*r)) for r,z in((R,-d),(R+w,-d),(R+w,d),(R,d))])
        for A,B in zip(V,V[1:]):
            for j in range(4):bm.faces.new((A[j],A[(j+1)%4],B[(j+1)%4],B[j]))
        bm.faces.new(V[0][::-1]);bm.faces.new(V[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);k.add(bm,m,9)
        for i in range(0,N*2,1) if tick else []:
            a=a0+(a1-a0)*(i+.5)/(N*2);L=.08 if i%6==0 else .035;k.beam('glow2' if i%6==0 else 'm2',(C(a)*(R+w),0,S(a)*(R+w)),(C(a)*(R+w+L),0,S(a)*(R+w+L)),.014,.014)
        turn(k,n,M)
    ring(1.5,.06,.016,.5,5.9,'m1',Rm(.5,'Z')@Rm(.28,'X'),1);ring(1.36,.03,.012,2.2,7.6,'m3',Rm(-.75,'Z')@Rm(.2,'X'))
    for a in(.5,5.9):
        m=mark(k);k.lathe('glow',[(0,-.07),(.04,0),(0,.09)],C(a)*1.53,0,S(a)*1.53,6,axis='y',sub=9);turn(k,m,Rm(.5,'Z')@Rm(.28,'X'))
    return dict(dist=.35,ground=False,rays=40)
for _n,_p in dict(v_armeria='V',v_santuario='V',v_patto='V',v_sfida='V',v_caduti='V',v_mio='V',w_robigo='J1',w_manes='J2',w_persona='J3',w_favilla='J4',w_augura='J5').items():MODELS[_n]=(_p,globals()[_n])
for _n in('strada','passo','caccia','mini','arena','tempesta','agguato'):MODELS['b_'+_n]=('V',globals()['b_'+_n])

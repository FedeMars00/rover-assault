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
    """la corona dentata di un escavatore grande come il mondo, spezzata, e le torri di trivellazione"""
    fine(k);core(k);n=mark(k);N=44;a0,a1=.55,5.75
    for i in range(N):
        a=a0+(a1-a0)*(i+.5)/N;w=(a1-a0)/N*1.42*1.06;m=mark(k);broken=i in(0,1,N-1,N-2)
        k.box('iron' if i%4 else 'ironD',w,.09 if not broken else .05,.2,0,1.36,0,0,sub=9);k.box('rust',w,.05,.24,0,1.42,0,0,sub=9)
        if i%2==0 and not broken:k.box('rustL' if i%4 else 'rust',w*.62,.13,.17,0,1.49,0,.02,sub=9)
        if i%6==3:k.box('glow',w*.4,.03,.05,0,1.38,.105,0,sub=9)
        turn(k,m,Rm(a-pi/2,'Z'))
    for a in(1.3,2.5,3.7,4.9):
        d=Vector((C(a),S(a),0));k.truss('ironD',d*.96,d*1.33,.09,2,.022,'rust')
    for a,s in((a0-.03,1),(a1+.03,-1)):
        d=Vector((C(a),S(a),0));q=Vector((-d.y,d.x,0))*-s
        for j in range(3):k.beam('iron',d*1.36+Vector((0,0,(j-1)*.07)),d*(1.36-.05*j)+q*(.14+.05*j)+Vector((0,0,(j-1)*.11)),.025,.025)
    turn(k,n,Rm(.42,'X')@Rm(pi/2,'X')@Rm(.2,'Z'))
    for v,s in(((.35,.55,.75),1),((-.55,.3,.75),.8),((.1,-.45,.9),.7),((-.2,.9,-.1),1),((.8,-.1,-.5),.9)):
        m=mark(k);k.truss('ironD',(0,0,0),(0,.3,0),.1,2,.024,'rust');k.box('iron',.16,.05,.16,0,.02,0,.01,sub=9);k.box('rustL',.13,.06,.13,0,.31,0,.012,sub=9);k.beam('iron',(-.12,.34,0),(.2,.4,0),.022,.03);k.box('glow',.03,.03,.03,.19,.37,0,0,sub=9);turn(k,m,on(v,.98)@Matrix.Scale(s*.8,4))
    return dict(dist=.35,ground=False,rays=40)
def w_manes(k):
    """un volto addormentato che affiora dal ghiaccio, con la sua corona di guglie"""
    fine(k);core(k);n=mark(k)
    k.loft('st',[(-.6,0,-.02,.1,.12),(-.52,0,0,.2,.2),(-.36,0,.0,.29,.27),(-.1,0,0,.35,.3),(.14,0,0,.37,.31),(.34,0,-.02,.33,.28),(.5,0,-.05,.2,.2),(.56,0,-.07,.06,.08)],18,sub=9)
    k.box('stl',.6,.075,.14,0,.17,.245,.03,sub=9)
    k.prism('stl',[(.27,.16),(.33,.1),(.43,-.1),(.39,-.145),(.26,-.14)],.1,0,b=.02,sub=9)
    for sd in(-1,1):
        ell(k,'stl',.105,.055,.06,sd*.17,.06,.275,10,6);k.box('std',.2,.018,.05,sd*.17,.02,.305,.005,rz=sd*.08,sub=9);k.box('stl',.11,.15,.08,sd*.25,-.15,.21,.03,ry=sd*.5,sub=9)
        k.box('id',.016,.2,.02,sd*.17,-.1,.32,0,ry=sd*.3,sub=9);k.box('glow',.014,.05,.02,sd*.17,-.19,.33,0,sub=9)
    k.box('stl',.17,.035,.06,0,-.245,.3,.012,sub=9);k.box('std',.19,.014,.05,0,-.272,.3,.003,sub=9);k.box('stl',.15,.04,.06,0,-.3,.29,.014,sub=9);ell(k,'st',.1,.07,.06,0,-.44,.235,8,5)
    k.box('sn',.5,.05,.2,0,.225,.2,.02,sub=9);k.box('sn',.08,.03,.1,0,-.09,.385,.01,sub=9)
    for i in range(9):
        a=(i-4)*.3;h=.42-.055*abs(i-4);k.shard(['il','ic','il','sn'][i%4],.065,h,S(a)*.34,.3+C(a)*.16,-.02,rz=-a*.8,seg=5)
    turn(k,n,T(0,.02,.8)@Rm(-.12,'X'))
    rr=random.Random(8)
    for i in range(22):
        v=Vector((rr.uniform(-1,1),rr.uniform(-1,1),rr.uniform(-1,1)))
        if v.length<.2 or (v.normalized().z>.55 and abs(v.normalized().x)<.6):continue
        m=mark(k);h=rr.uniform(.12,.3);k.shard(['ic','il','sn','id'][i%4],h*.24,h,0,0,0,seg=5);k.shard('il',h*.15,h*.6,h*.3,0,.02,rz=-.4,seg=4);turn(k,m,on(v,.97))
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
    """una brace incatenata: due giri di catena, il lucchetto con la fornace dentro, bocche di fuoco"""
    fine(k);core(k)
    def chain(R,n,r,M,skip=0):
        for i in range(n):
            if i<skip:continue
            m=mark(k);k.torus('iron' if i%3 else 'bone',.1,.028,0,0,0,8,3);turn(k,m,Rm(i*2*pi/n,'Z')@T(0,R,0)@Rm(pi/2 if i%2 else .25,'X')@Matrix.Diagonal((1.35,1,1,1)));turn(k,m,M)
    chain(1.095,32,0,Rm(pi/2-.35,'X')@Rm(.1,'Y'));chain(1.095,32,0,Rm(-.62,'Y')@Rm(pi/2,'X')@Rm(1.05,'Y'))
    n=mark(k);k.box('ironD',.42,.4,.14,0,0,0,.04,sub=9);k.box('iron',.36,.34,.17,0,0,0,.03,sub=9);k.lathe('ironD',[(.115,.08),(.13,.1),(.115,.12),(.09,.12)],0,0,0,12,sub=9);k.disc('glow2',(0,0,.09),(0,0,1),.1,.02,12)
    for q in(-.05,0,.05):k.box('ironD',.02,.2,.03,q,0,.115,.004,sub=9)
    k.disc('glow',(0,0,.1),(0,0,1),.055,.02,8)
    for x in(-.15,.15):
        for y in(-.14,.14):k.lathe('bone',[(.022,.08),(.022,.1),(.01,.108)],x,y,0,6,sub=9)
    k.torus('bone',.13,.035,0,.22,0,14,6);turn(k,n,on((.05,-.1,1),1.08)@Rm(pi/2,'X')@Rm(pi,'Z')) if 0 else turn(k,n,Rm(.1,'X')@T(.02,0,1.1))
    for v,s in(((.62,.6,.5),1),((-.7,.45,.55),.9),((-.35,-.75,.55),1),((.75,-.45,.45),.8),((0,1,-.1),1.1),((.1,.1,-1),1.2),((-1,-.1,-.3),1)):
        m=mark(k);k.lathe('bs',[(.2,0),(.13,.09),(.085,.17),(.06,.17),(.05,.12)],0,0,0,9,axis='y',sub=9,cap=False);k.lathe('bsd',[(.2,-.02),(.205,.01)],0,0,0,9,axis='y',sub=9,cap=False);k.disc('glow2',(0,.13,0),(0,1,0),.062,.015,9);k.disc('glow',(0,.145,0),(0,1,0),.034,.012,7)
        for j in range(3):a=j*2.1+s;k.beam('glow2',(C(a)*.07,.155,S(a)*.07),(C(a)*.165,.03,S(a)*.165),.018,.02)
        turn(k,m,on(v,.97)@Matrix.Scale(s,4))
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

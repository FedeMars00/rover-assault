# Pianeti come civilta' cadute: paesaggi ai bordi della strada. python3 tools/blender/mondi.py [nome...] -> src/src_worlds.js (blocco WM)
# x = distanza dalla strada (0 = lato strada, il fronte guarda -x), y alto, z lungo la strada. Sotto y 0 e' sepolto.
import sys,os,math,json,random,struct,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import base
from base import *
S=math.sin;C=math.cos
PALS=dict(
 R=dict(rust=0x8a3a1a,rustL=0xa04a22,oxide=0x5a2a12,iron=0x3b302b,dark=0x1c1512,amber=0xe6a022,amberF=0xb8701e,conc=0x7a5640,concD=0x4e3424,brick=0x7a3424,sand=0x8e562e,sandL=0x9e6236,sandD=0x6c3e20,cloth=0xc8a070,glow=0xb49aff,glowA=0xffc83d),
 M=dict(sn=0xf2f8fc,snb=0xd2e4f0,sns=0xa9c4da,il=0xb6e2f6,ic=0x86bfe4,im=0x5a94c8,id=0x34679e,ik=0x1c3e6e,stl=0x7e7e86,st=0x66666e,stm=0x50505a,std=0x3a3a44,gr=0x1a1e2c,glow=0x9a86ff),
 P=dict(lfd=0x0e2a10,lf1=0x1f5a18,lf2=0x2f7a22,lf3=0x3c9a2a,mos=0x4a6a30,mosd=0x2a3a20,tr=0x5a3a1a,trd=0x3a2412,trl=0x7a5a3a,st=0x8a8a84,pk=0xff3cac,wh=0xe8dcb8,org=0xc8782a,orgd=0x8a4a1a,dark=0x140e08,glow=0xcfe6ff),
 # Favilla: citta' spenta e fredda (viola grigi di GHOSTPAL, marcatore alfa 0.25) contro il suolo che brucia
 F=dict(bs=0x3a355c,bsd=0x15122a,bsl=0x5a5488,ash=0x5e4a44,cr=0x3a0c06,crl=0xa84a14,bn=0xc4bdf0,bnd=0x7d75b8,glow=0xffb000,glow2=0xff6a00,glow3=0xfff07a),
 N=dict(st=0xe6dce6,stm=0xb4a4ba,std=0x5a4a68,gold=0xe8a84a,goldd=0x8a4f28,ink=0x1a1020,glowS=0xfff0d8,glowI=0xff6a1a,glowD=0x7a2408,glowL=0xffc23a,glowK=0x0a0408,glowF1=0xc83a0a,glowF2=0xff6a14,glowF3=0xffb02a,glowF4=0xfff0c0),
 Z=dict(felt=0x3aa05c,feltD=0x1c4a32,wood=0x8a4f28,woodD=0x55301c,woodK=0x2e1810,brass=0xffc83d,cop=0xc07a3c,cream=0xfff6e6,sand=0xffe0a0,coral=0xff6a3d,wine=0x8a2e5a,pink=0xff7ac0,ink=0x140a07,teal=0x2a8a9a,glowP=0xff7ac0,glowA=0xffc83d),
 H=dict(rock=0xa0602e,rockD=0x5e3418,iron=0x4c5563,ironD=0x1b2029,gold=0xd99a1a,ice=0xd8dde3,iceD=0x8aa4c8,gree=0x4a8a1a,greeD=0x24480e,bas=0x4a566e,basD=0x252c3a,cream=0xe6dccf,glowO=0xff6a00,glowY=0xffc040,glowG=0x9ae62a,glowV=0x6a78ff),
 # varchi della corsa (7.5.0)
 V=dict(steel=0x93a2b8,steelD=0x46526a,ink=0x171a28,gold=0xf4b644,goldD=0x9c5c20,cream=0xfff0d8,stone=0xcfc0aa,stoneD=0x7c6a60,wine=0x7c2350,obs=0x6e4cc0,rust=0xa8552a,glowA=0xffb000,glowC=0x00e5ff,glowV=0x9a7cff,glowW=0xfff6e6,glowR=0xff4f8f),
 # pianeti (7.5.0)
 J1=dict(sand=0xe09a52,sandL=0xf4bc7c,sandD=0x7c3a1c,rust=0xa8522a,rustL=0xd07a3a),
 J2=dict(stl=0xe2e4ee,st=0xc0c4d8,std=0x6a7096,sn=0xf4faff,il=0xaee4fa,ic=0x6fb4ea,id=0x3468b0,glow=0x9a86ff),
 J3=dict(wood=0xb0682c,woodD=0x6e3c1a,wh=0xf4e6c2,pk=0xff3cac,ye=0xffcf3a,dark=0x1a0f0a,lf1=0x2f7a2a,lf2=0x4fa838,lfd=0x1c4a1c,root=0x7a4a24,glow=0xfff07a),
 J4=dict(iron=0x9a8e94,ironD=0x5a4e58,bone=0xd8c8c0,bs=0x3a2c30,bsd=0x221719,glow=0xffb000,glow2=0xff6a00),
 J5=dict(m1=0xe6dcff,m2=0xb0a0e4,m3=0x7a62c8,sea=0x4a2fa0,seaD=0x2a1a6a,glow=0xffffff,glow2=0xb494ff),
 A=dict(m1=0xe4e0ea,m2=0xbab4c6,m3=0x8e889c,m4=0x4e4860,wet=0x110a28,shr=0x251650,glow=0x7a58e0,glow2=0xb494ff,glow3=0xffffff))
class W(Org):
    def __init__(s,name,pal):
        super().__init__(name);s.P=pal;s.rnd=random.Random(sum(map(ord,name)));s.ls=2.4
    ms=3
    def add(s,bm,mat,sub=3):return super().add(bm,mat,max(sub,s.ms))
    def r(s,a,b):return s.rnd.uniform(a,b)
    def bx(s,m,w,h,d,x,y,z,b=.05,rx=0,ry=0,rz=0,sub=2.6,taper=None):return s.box(m,w,h,d,x,y,z,b if min(w,h,d)>.55 else 0,rx,ry,rz,max(sub,2.6),taper)
    def cy(s,m,r,h,x,y,z,seg=10,r2=None,axis='y',b=.05,rot=0,sub=3):
        """cilindro con bordo smussato, y = base"""
        r2=r if r2 is None else r2;b=min(b,r*.4,r2*.4+1e-3);P=[(max(r-b,0),0),(r,b),(r2,h-b),(max(r2-b,0),h)] if min(r,h)>.5 else [(r,0),(r2,h)];return s.lathe(m,P,x,y,z,seg,axis=axis,rot=rot,sub=sub)
    def beam(s,m,a,b,t,t2=None):
        A,B=Vector(a),Vector(b);d=B-A;L=d.length;bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bm.transform(Matrix.Diagonal((t,t2 or t,L,1)));bm.transform(Matrix.Translation((A+B)/2)@d.to_track_quat('Z','Y').to_matrix().to_4x4());return s.add(bm,m,2.5)
    def truss(s,m,a,b,w,n,t=.12,m2=None):
        """traliccio a sezione quadrata fra a e b"""
        A,B=Vector(a),Vector(b);d=(B-A).normalized();u=d.cross(Vector((0,1,0)));u=u.normalized() if u.length>.05 else Vector((1,0,0));v=d.cross(u);Q=[u*w/2+v*w/2,u*w/2-v*w/2,-u*w/2-v*w/2,-u*w/2+v*w/2]
        for q in Q:s.beam(m,A+q,B+q,t)
        for i in range(n):
            p,q=A.lerp(B,i/n),A.lerp(B,(i+1)/n)
            for j in range(4):
                e=Q[j],Q[(j+1)%4];s.beam(m2 or m,p+e[i%2],q+e[1-i%2],t*.6)
    def drift(s,m,w,d,h,x,z,ms=None,n=7,y=-.12):
        """cumulo (sabbia, neve, cenere) morbido"""
        bm=bmesh.new();V=[];sx,sz=s.r(-.15,.15),s.r(-.15,.15)
        for i in range(n+1):
            R=[]
            for j in range(n+1):
                u,v=i/n*2-1,j/n*2-1;t=max(0,1-(u-sx)**2*.96-(v-sz)**2*.96) if abs(u)<1 and abs(v)<1 else 0
                R.append(bm.verts.new((x+u*w/2,y+h*t**.85*(1+s.r(-.08,.08)),z+v*d/2)))
            V.append(R)
        for i in range(n):
            for j in range(n):bm.faces.new((V[i][j],V[i][j+1],V[i+1][j+1],V[i+1][j]))
        s.add(bm,m,9);bm.normal_update()
        if sum(f.normal.y for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces[:])# foglio aperto: deve guardare in su
        return bm
    def rock(s,m,r,x,y,z,sy=.7):
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=1,radius=r)
        for v in bm.verts:v.co*=s.r(.75,1.15);v.co.y*=sy
        s.xf(bm,x,y,z,s.r(0,3),s.r(0,3),0);return s.add(bm,m,9)
    def shard(s,m,r,h,x,y,z,rx=0,rz=0,seg=6,ry=0,tip=.55):
        bm=bmesh.new();a=[[bm.verts.new((C(i*2*pi/seg)*r*q,yy,S(i*2*pi/seg)*r*q)) for i in range(seg)] for q,yy in((1,0),(1.06,h*.35),(.8,h*tip))];t=bm.verts.new((r*.12,h,0))
        for A,B in zip(a,a[1:]):
            for i in range(seg):j=(i+1)%seg;bm.faces.new((A[i],B[i],B[j],A[j]))
        for i in range(seg):bm.faces.new((a[-1][i],t,a[-1][(i+1)%seg]))
        bm.faces.new(a[0]);s.xf(bm,x,y,z,rx,ry,rz);return s.add(bm,m,9)
    def win(s,x,y,z,w,h,fr,gl,t=.07):
        """finestra sulla facciata verso la strada"""
        s.bx(gl,.06,h,w,x,y,z,0);s.bx(fr,.16,t*1.4,w+.22,x-.04,y+h/2+t*.5,z,.02);s.bx(fr,.2,t*1.6,w+.26,x-.06,y-h/2-t*.6,z,.02)
        for q in(-1,1):s.bx(fr,.13,h,t,x-.03,y,z+q*(w/2+t*.3),.01)
        s.bx(fr,.08,h,.04,x-.03,y,z,0)
    def torus_y(s,m,R,r,x,y,z,seg=12,rot=0):
        n=len(s.parts);s.torus(m,R,r,0,0,0,seg,4);s.parts[n][3].transform(Matrix.Translation((x,y,z))@Matrix.Rotation(pi/2,4,'X')@Matrix.Rotation(rot,4,'Z'))
    def torus_x(s,m,R,r,seg=12,x=0,y=0,z=0):
        n=len(s.parts);s.torus(m,R,r,0,0,0,seg,4);s.parts[n][3].transform(Matrix.Translation((x,y,z))@Matrix.Rotation(pi/2,4,'Y'))
    def disc(s,m,c,n,r,h,seg=8):
        """disco spesso h, centro c, che guarda verso n"""
        n=Vector(n).normalized();bm=bmesh.new();q=n.to_track_quat('Z','Y').to_matrix().to_4x4();V=[[bm.verts.new((C(i*2*pi/seg)*r*f,S(i*2*pi/seg)*r*f,z)) for i in range(seg)] for z,f in((-h,1),(h*.4,1),(h,.88))]
        for A,B in zip(V,V[1:]):
            for i in range(seg):j=(i+1)%seg;bm.faces.new((A[i],A[j],B[j],B[i]))
        bm.faces.new(V[-1]);bm.transform(Matrix.Translation(Vector(c))@q);return s.add(bm,m,9)
    def ringd(s,m,c,n,R,r,seg=10):
        k=len(s.parts);s.torus(m,R,r,0,0,0,seg,4);s.parts[k][3].transform(Matrix.Translation(Vector(c))@Vector(n).normalized().to_track_quat('Z','Y').to_matrix().to_4x4())
    def quad(s,m,P):
        bm=bmesh.new();v=[bm.verts.new(p) for p in P];bm.faces.new(v);bm.faces.new([bm.verts.new(p) for p in P][::-1]);s.parts.append((s.cur[0],s.cur[1],m,bm));bmesh.ops.triangulate(bm,faces=bm.faces[:]);return bm
    def fan3(s,m,c,d,L,w):
        """foglia larga piegata a meta'"""
        c=Vector(c);d=Vector(d).normalized();q=d.cross(Vector((0,1,0)));q=q.normalized() if q.length>.05 else Vector((1,0,0));u=q.cross(d);bm=bmesh.new();a=bm.verts.new(c);t=bm.verts.new(c+d*L-u*L*.22*(1 if u.y>0 else -1));b=bm.verts.new(c+d*L*.5+u*.08);l=bm.verts.new(c+d*L*.45+q*w-u*.05);r=bm.verts.new(c+d*L*.45-q*w-u*.05)
        for f in((a,l,b),(b,l,t),(a,b,r),(b,t,r)):bm.faces.new(f);
        g=[bm.verts.new(v.co-u*.03) for v in(a,l,b,t,r)]
        for f in((0,2,1),(2,3,1),(0,4,2),(2,4,3)):bm.faces.new([g[i] for i in f])
        s.parts.append((s.cur[0],s.cur[1],m,bm));return bm
    def done(s,dist=1.8,rays=56,ground=True,min_ao=0):
        D=[]
        for i in range(rays):u=(i+.5)/rays;a=i*2.399963;r=math.sqrt(1-u*u);D.append(Vector((r*C(a),r*S(a),u)))
        V=[];F=[];mats=list(s.P);out={}
        for g,l,m,bm in s.parts:
            if m.startswith('glow'):continue
            o=len(V);bm.verts.index_update();of=Vector(s.off.get(g,(0,0,0)));V+=[v.co+of for v in bm.verts];F+=[[o+v.index for v in f.verts] for f in bm.faces]
        if ground:o=len(V);V+=[Vector((-60,0,-60)),Vector((-60,0,60)),Vector((60,0,60)),Vector((60,0,-60))];F.append([o,o+1,o+2,o+3])
        T=BVHTree.FromPolygons(V,F)
        for g,l,m,bm in s.parts:
            glow=m.startswith('glow');bm.normal_update();bm.verts.index_update();of=Vector(s.off.get(g,(0,0,0)));key=g+('_g' if glow else '');P,A,M,I=out.setdefault(key,([],[],[],[]));o=len(P)
            for v in bm.verts:
                a=1
                if not glow:
                    n=v.normal;t=n.orthogonal().normalized();b=n.cross(t);p=v.co+of+n*.02;h=0
                    if p.y<-.05:a=.4
                    else:
                        for d in D:
                            w=t*d.x+b*d.y+n*d.z;q=T.ray_cast(p,w,dist)
                            if q[0] is not None:h+=1-q[3]/dist
                        a=1-h/rays
                P.append(tuple(v.co));A.append(a);M.append(mats.index(m))
            # le facce del tutto sotto terra non si vedono mai
            for f in bm.faces:
                if all((v.co+of).y<-.14 for v in f.verts) and ground:continue
                I+=[o+v.index for v in f.verts]
        s.out={}
        for g,(P,A,M,I) in out.items():
            if g=='core':continue# solo per le ombre
            mp={};N=[]
            for i in I:
                if i not in mp:mp[i]=len(mp)
                N.append(mp[i])
            inv=sorted(mp,key=mp.get);s.out[g]=([P[i] for i in inv],[A[i] for i in inv],[M[i] for i in inv],N)
        return s
    def js(s):
        o={}
        for g,(P,A,M,I) in s.out.items():
            # compatto: differenze fra valori vicini, scritte in 1-2 byte (posizioni a 1 cm)
            B=bytearray();
            def vi(n):
                n=(n<<1)^(n>>31)
                while n>127:B.append(n&127|128);n>>=7
                B.append(n)
            vi(len(P));vi(len(I))
            for ax in range(3):
                q=0
                for c in P:v=int(round(c[ax]*(1000 if getattr(s,'hi',0) or len(s.P)in(15,16) and 'glowA' in s.P and 'felt' in s.P or 'glowS' in s.P else 100)));vi(v-q);q=v
            for a,m in zip(A,M):B.append(int(max(0,min(1,a))*15)*16+m)
            q=0
            for v in I:vi(v-q);q=v
            o[g]=base64.b64encode(bytes(B)).decode()
        return o
    def tri(s):return sum(len(v[3])//3 for v in s.out.values())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mondi_modelli.py')).read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mondi_scene.py')).read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'varchi_pianeti.py')).read())
if __name__=='__main__':
    want=sys.argv[1:];D=os.path.dirname(os.path.abspath(__file__));cache=os.path.join(D,'mondi.json');old=json.load(open(cache)) if os.path.exists(cache) else {}
    for n in[q for q in MODELS if q.startswith('a_')]:MODELS.pop(n)# 7.3.0: Augura e' solo un oceano, i suoi modelli non vanno piu' nel gioco (le funzioni restano qui)
    for n,(pal,fn) in MODELS.items():
        if want and n not in want and n in old:continue
        k=W(n,PALS[pal]);r=fn(k);k.done(**(r if isinstance(r,dict) else {}));old[n]=k.js();print(n,k.tri(),'tri',sum(len(v) for v in old[n].values())//1024,'KB')
    old={n:old[n] for n in MODELS};json.dump(old,open(cache,'w'))
    json.dump({n:old.pop(n) for n in[q for q in old if q.startswith('b_')]},open(os.path.join(D,'cartelli.json'),'w'));[MODELS.pop(n) for n in[q for q in MODELS if q.startswith('b_')]]# solo per le icone
    # 7.8.1: scene non piu' usate (vedi EDZ in src/src_edge.js). Restano in mondi.json e nelle funzioni, ma non pesano nel gioco: per rimetterne una basta toglierla da qui e rilanciare
    FUORI='r_bagger r_pump r_still r_homes r_cart r_pipe r_wheel r_cliff r_cliffb r_cliffc r_rope r_grave r_tram r_ladle r_train r_nest m_folk m_niche m_city m_vault m_queue m_beacon m_dinner m_bell m_shelf m_boat m_tower f_cooler f_turbine f_ash f_pylon f_lamps f_canal f_core f_mirror f_suntower f_swing f_stack f_line'.split()
    for n in FUORI:old.pop(n,None);MODELS.pop(n,None)
    s=json.dumps(old,separators=(',',':'));print(len(s)//1024,'KB in tutto')
    open(os.path.join(D,'..','..','src','src_worlds.js'),'w').write('//@@DATA\n/* PAESAGGI DELLE CIVILTA\' CADUTE, fatti in Blender (tools/blender/mondi.py, mondi_modelli.py: non modificare a mano) */\nconst WMC='+json.dumps({k:list(v.values()) for k,v in PALS.items()},separators=(',',':'))+',WMP='+json.dumps({n:v[0] for n,v in MODELS.items()},separators=(',',':'))+',WMD='+s+';\n//@@CODE\n'+open(os.path.join(D,'mondi.js')).read())

# attrezzi comuni ai modelli fatti in Blender: pezzi, smussi, ombre negli angoli (occlusione ambientale) calcolate una volta e salvate nei vertici.
# coordinate del gioco: x destra, y alto, z verso chi guarda (il davanti di un'arma e' -z). Uscita: src/src_models.js (blocco MD)
import bpy,bmesh,math,random,base64,struct,json
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
MAT={'body':0,'plate':1,'dark':2,'metal':3,'acc':4,'gold':5,'glow':6,'cer':7,'glass':8}
pi=math.pi
class Kit:
    def __init__(s,name):s.name=name;s.off={};s.parts=[];s.cur=('base',1);s.ls=.1
    def on(s,group,lv=1):s.cur=(group,lv);return s
    def add(s,bm,mat,sub=.16):
        """sub = lato massimo delle facce: le grandi si dividono, cosi' l'ombra sfuma"""
        bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4])
        for _ in range(4):
            E=[e for e in bm.edges if e.calc_length()>sub]
            if not E:break
            bmesh.ops.subdivide_edges(bm,edges=E,cuts=1,use_grid_fill=True);bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4])
        bmesh.ops.triangulate(bm,faces=bm.faces[:]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);s.parts.append((s.cur[0],s.cur[1],mat,bm));return bm
    def xf(s,bm,x,y,z,rx=0,ry=0,rz=0):
        m=Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z');bm.transform(m)
    def box(s,mat,w,h,d,x,y,z,b=.02,rx=0,ry=0,rz=0,sub=.16,taper=None):
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bm.transform(Matrix.Diagonal((w,h,d,1)))
        if taper:
            for v in bm.verts:
                if v.co.z<0:v.co.x*=taper[0];v.co.y*=taper[1]
        if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(b,min(w,h,d)*.45),segments=1,affect='EDGES')
        s.xf(bm,x,y,z,rx,ry,rz);return s.add(bm,mat,sub)
    def prism(s,mat,pts,w,x,y=0,z=0,b=.02,sub=.16,rz=0,ry=0):
        """profilo laterale (z,y) estruso in x per una larghezza w, centrato in x"""
        bm=bmesh.new();vs=[bm.verts.new((-w/2,p[1],p[0])) for p in pts];f=bm.faces.new(vs);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(w,0,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
        if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=1,affect='EDGES',clamp_overlap=True)
        s.xf(bm,x,y,z,0,ry,rz);return s.add(bm,mat,sub)
    def lathe(s,mat,prof,x,y,z,seg=8,axis='z',rot=0,sub=None,sx=1,sy=1,cap=True):
        """solido di rotazione: prof = [(raggio, distanza lungo l'asse)], l'asse e' z (canne) o y (colonne)"""
        if sub is None:sub=s.ls
        bm=bmesh.new();R=[]
        for r,a in prof:
            if r<=1e-5:R.append([bm.verts.new((0,0,a))])
            else:R.append([bm.verts.new((math.cos(rot+i*2*math.pi/seg)*r*sx,math.sin(rot+i*2*math.pi/seg)*r*sy,a)) for i in range(seg)])
        for A,B in zip(R,R[1:]):
            for i in range(seg):
                j=(i+1)%seg
                if len(A)==1:bm.faces.new((A[0],B[i],B[j]))
                elif len(B)==1:bm.faces.new((A[i],A[j],B[0]))
                else:bm.faces.new((A[i],A[j],B[j],B[i]))
        if cap and len(R[0])>1:bm.faces.new(R[0][::-1])
        if cap and len(R[-1])>1:bm.faces.new(R[-1])
        if axis=='y':bm.transform(Matrix.Rotation(-math.pi/2,4,'X'))
        if axis=='x':bm.transform(Matrix.Rotation(math.pi/2,4,'Y'))
        s.xf(bm,x,y,z);return s.add(bm,mat,sub)
    def bore(s,mat,r,hole,l,x,y,z,seg=8,rot=0,deep=.6,lip=.012):
        """canna forata: l'apertura guarda -z, z = fondo"""
        return s.lathe(mat,[(r*.96,0),(r,-.02),(r,-l+lip),(r-lip,-l),(hole+lip*.6,-l),(hole,-l+lip),(hole*.9,-l+l*deep),(0,-l+l*deep)],x,y,z,seg,rot=rot)
    def torus(s,mat,R,r,x,y,z,seg=10,rs=5):
        bm=bmesh.new();V=[[bm.verts.new(((R+r*math.cos(j*2*math.pi/rs))*math.cos(i*2*math.pi/seg),(R+r*math.cos(j*2*math.pi/rs))*math.sin(i*2*math.pi/seg),r*math.sin(j*2*math.pi/rs))) for j in range(rs)] for i in range(seg)]
        for i in range(seg):
            for j in range(rs):bm.faces.new((V[i][j],V[(i+1)%seg][j],V[(i+1)%seg][(j+1)%rs],V[i][(j+1)%rs]))
        s.xf(bm,x,y,z);return s.add(bm,mat,.4)
    def tube(s,mat,pts,r,seg=5):
        """cavo: segue i punti"""
        bm=bmesh.new();P=[Vector(p) for p in pts];R=[];up=Vector((0,1,0))
        for i,p in enumerate(P):
            d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();a=d.cross(up);a=a.normalized() if a.length>1e-3 else Vector((1,0,0));b=d.cross(a)
            R.append([bm.verts.new(p+(a*math.cos(k*2*math.pi/seg)+b*math.sin(k*2*math.pi/seg))*r) for k in range(seg)])
        for A,B in zip(R,R[1:]):
            for k in range(seg):bm.faces.new((A[k],A[(k+1)%seg],B[(k+1)%seg],B[k]))
        bm.faces.new(R[0][::-1]);bm.faces.new(R[-1]);return s.add(bm,mat,.4)
    def bolt(s,x,y,z,r=.022,axis='x',mat='dark'):return s.lathe(mat,[(r,0),(r,.014),(r*.6,.02)] if x>=0 or axis!='x' else [(r*.6,-.02),(r,-.014),(r,0)],x,y,z,6,axis=axis)
    def bake(s,rays=96,dist=.5):
        """ombra negli angoli per vertice; s.off = dove sta l'origine di ogni gruppo nel modello montato"""
        rnd=random.Random(4);D=[]
        for i in range(rays):u=(i+.5)/rays;a=i*2.399963;r=math.sqrt(1-u*u);D.append(Vector((r*math.cos(a),r*math.sin(a),u)))
        out={}
        trees={}
        for lv in sorted({p[1] for p in s.parts}):
            V=[];F=[]
            for g,l,m,bm in s.parts:
                if l>lv or m in('glow','glass'):continue
                o=len(V);bm.verts.index_update();V+=[v.co+Vector(s.off.get(g,(0,0,0))) for v in bm.verts];F+=[[o+v.index for v in f.verts] for f in bm.faces]
            trees[lv]=BVHTree.FromPolygons(V,F)
        for g,l,m,bm in s.parts:
            bm.normal_update();bm.verts.index_update();T=trees[l];ao=[]
            for v in bm.verts:
                n=v.normal;t=n.orthogonal().normalized();b=n.cross(t);p=v.co+Vector(s.off.get(g,(0,0,0)))+n*.006;h=0;back=0
                for d in D:
                    w=t*d.x+b*d.y+n*d.z;loc,nn,ix,ds=T.ray_cast(p,w,dist)
                    if loc is not None:
                        if nn.dot(w)>0:back+=1
                        h+=(1-ds/dist)
                ao.append(None if back>rays*.4 else 1-h/rays)
            for _ in range(6):
                for v in bm.verts:
                    if ao[v.index] is None:
                        q=[ao[e.other_vert(v).index] for e in v.link_edges if ao[e.other_vert(v).index] is not None]
                        if q:ao[v.index]=min(1,sum(q)/len(q)*.8)
            k=(g,l);P,C,M,I=out.setdefault(k,([],[],[],[]));o=len(P)
            for v in bm.verts:P.append(tuple(v.co));C.append(max(.0,min(1,(ao[v.index] if ao[v.index] is not None else .35))));M.append(MAT[m])
            for f in bm.faces:I+=[o+v.index for v in f.verts]
        s.out=out;return s
    def js(s):
        """compatto: posizioni a 16 bit, ombra e materiale a 8 bit, indici a 16 bit, in base64"""
        o={}
        for (g,l),(P,C,M,I) in s.out.items():
            b=struct.pack('<HH',len(P),len(I))+b''.join(struct.pack('<hhh',*[int(round(c*8000)) for c in p]) for p in P)+bytes(min(255,int(round(c*32))*8) for c in C)+bytes(M)
            if len(b)%2:b+=b'\0'
            b+=struct.pack('<%dH'%len(I),*I);o.setdefault(g,[]).append([l,base64.b64encode(b).decode()])
        return o
    def stats(s):return {f'{g}{l}':(len(P),len(I)//3) for (g,l),(P,C,M,I) in s.out.items()}
class Org(Kit):
    """forme organiche: loft fra anelli, ellissoidi, lamine, dischetti appoggiati alla superficie"""
    def loft(s,mat,rings,n=12,sub=.2,a0=0,a1=2*pi,thick=0,axis='y',cap=True,p=2.0,flat=None):
        """anelli lungo l'asse: (posizione, cx, c2, r1, r2). axis y: r1=x r2=z, c2=z. axis z: r1=x r2=y, c2=y. p>2 = piu' squadrato. flat=(+1|-1): mezza forma, piatta sotto|sopra.
        thick: guscio aperto da a0 a a1"""
        bm=bmesh.new();full=abs(a1-a0-2*pi)<1e-4;R=[]
        def pt(r,a,o=0):
            c,sn=math.cos(a),math.sin(a);e=2/p;x=math.copysign(abs(c)**e,c)*(r[3]+o);w=math.copysign(abs(sn)**e,sn)*(r[4]+o)
            if flat==1 and w<0:w=0
            if flat==-1 and w>0:w=0
            return (r[1]+x,r[0],r[2]+w) if axis=='y' else (r[1]+x,r[2]+w,r[0])
        m=n if full else n+1
        for r in rings:R.append([bm.verts.new(pt(r,a0+(a1-a0)*i/n)) for i in range(m)])
        def skin(R,rev=False):
            for A,B in zip(R,R[1:]):
                for i in range(n):
                    j=(i+1)%m;f=[A[i],A[j],B[j],B[i]];bm.faces.new(f[::-1] if rev else f)
        skin(R)
        if thick:
            Q=[[bm.verts.new(pt(r,a0+(a1-a0)*i/n,-thick)) for i in range(m)] for r in rings];skin(Q,True)
            for A,B in((R[0],Q[0]),(Q[-1],R[-1])):
                for i in range(n):bm.faces.new((A[(i+1)%m],A[i],B[i],B[(i+1)%m]))
            if not full:
                for i in range(len(R)-1):
                    for e,fl in((0,0),(m-1,1)):
                        f=[R[i][e],R[i+1][e],Q[i+1][e],Q[i][e]];bm.faces.new(f[::-1] if fl else f)
        elif cap and full:bm.faces.new(R[0][::-1]);bm.faces.new(R[-1])
        bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4);bmesh.ops.dissolve_degenerate(bm,edges=bm.edges[:],dist=1e-4)
        return s.add(bm,mat,sub)
    def hit(s,bm,o,d):
        t=BVHTree.FromBMesh(bm);l,n,i,ds=t.ray_cast(Vector(o),Vector(d).normalized());return (l,n) if l else None
    def patch(s,mat,bm,o,d,r,h=.012,n=6,star=0,rot=0,sq=1):
        """dischetto (o stella) appoggiato alla superficie dove cade il raggio"""
        q=s.hit(bm,o,d)
        if not q:return
        l,nn=q
        if nn.dot(Vector(d))>0:nn=-nn
        t=Vector((0,1,0)).cross(nn);t=t.normalized() if t.length>.05 else Vector((1,0,0));b=nn.cross(t)
        b2=bmesh.new();m=n*2 if star else n;V=[]
        for hh in(-.02,h):V.append([b2.verts.new(l+nn*hh+(t*math.cos(rot+i*2*pi/m)*sq+b*math.sin(rot+i*2*pi/m))*(r*(star if star and i%2 else 1))) for i in range(m)])
        for i in range(m):j=(i+1)%m;b2.faces.new((V[0][i],V[0][j],V[1][j],V[1][i]))
        b2.faces.new(V[1]);return s.add(b2,mat,.5)
    def fan(s,mat,pts,th,x,y,z,ry=0,rz=0,rx=0,b=.006):
        """lamina piatta: contorno (x,y) spesso th"""
        bm=bmesh.new();v=[bm.verts.new((p[0],p[1],-th/2)) for p in pts];f=bm.faces.new(v);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,0,th),verts=[q for q in r['geom'] if isinstance(q,bmesh.types.BMVert)])
        bm.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X'));return s.add(bm,mat,.3)
    def ball(s,mat,rx,ry,rz,x,y,z,n=8,m=5,sub=.4,top=None):
        """ellissoide; top=k: solo la calotta sopra quella quota (-1..1)"""
        lo=-1 if top is None else top;P=[]
        for i in range(m+1):
            a=math.asin(lo)+(pi/2-math.asin(lo))*i/m;P.append((y+math.sin(a)*ry,x,z,max(1e-5,math.cos(a)*rx),max(1e-5,math.cos(a)*rz)))
        return s.loft(mat,P,n,sub)

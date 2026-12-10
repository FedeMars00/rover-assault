import numpy as np
from PIL import Image
rng=np.random.default_rng(7);N=300
def noise(n,cells,seed):
    r=np.random.default_rng(seed).random((cells+1,cells+1))
    x=np.linspace(0,cells,n,endpoint=False);x0=x.astype(int);f=x-x0;f=f*f*(3-2*f)
    a=r[x0][:,x0];b=r[x0][:,x0+1];c=r[x0+1][:,x0];d=r[x0+1][:,x0+1]
    fy=f[:,None];fx=f[None,:]
    return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy
def fbm(seed,o=5,base=3):
    s=np.zeros((N,N));w=1;t=0
    for i in range(o):s+=w*noise(N,base*2**i,seed+i);t+=w;w*=.5
    return s/t
yy,xx=np.mgrid[0:N,0:N]/N
img=np.zeros((N,N,3))
C=lambda h:np.array([int(h[i:i+2],16)/255 for i in (1,3,5)])
# fondo: blu notte in alto a sinistra, nero in basso a destra
g=np.clip(1-(xx*.55+yy*.75),0,1)
img+=g[...,None]*C('#0d1236')*1.1
# nebulose: fascia viola-magenta in diagonale, velo ciano in alto a destra, brace ambra in basso
n1=fbm(11);n2=fbm(23);n3=fbm(37,6,4)
band=np.exp(-((yy-(1.05-xx*1.0))/.28)**2)
neb=np.clip((n1-.42)*2.6,0,1)**1.6*band
img+=neb[...,None]*C('#7a2fa0')*1.6+ (neb**2)[...,None]*C('#d0509a')*1.1
cy=np.exp(-(((xx-.86)/.32)**2+((yy-.16)/.26)**2))
img+=(np.clip((n2-.38)*2.6,0,1)**1.3*cy)[...,None]*C('#1a8aaa')*1.7
am=np.exp(-(((xx-.62)/.4)**2+((yy-.98)/.16)**2))
img+=(np.clip((n3-.45)*2.4,0,1)**1.4*am)[...,None]*C('#ff8a3d')*.8
# polvere scura che taglia la nebulosa
dust=np.clip((fbm(51,5,5)-.55)*3,0,1)*band
img*=(1-dust*.55)[...,None]
acc=np.zeros((N,N,3))
def splat(x,y,col,k,s=.7):
    x0,y0=int(x),int(y)
    for dy in range(-2,3):
        for dx in range(-2,3):
            X,Y=x0+dx,y0+dy
            if 0<=X<N and 0<=Y<N:
                w=np.exp(-((X+.5-x)**2+(Y+.5-y)**2)/(2*s*s));acc[Y,X]+=col*k*w
def galaxy(cx,cy,R,ratio,rot,arms,n,cin,cout,core,seed,twist=.36):
    r=np.random.default_rng(seed);cr,sr=np.cos(rot),np.sin(rot)
    for i in range(n):
        arm=i%arms;t=r.random()**.8*4.2*np.pi
        rad=.06*np.exp(twist*t);rad=min(rad,1.0)
        a=t+arm*2*np.pi/arms+r.normal(0,.09+.16*rad)
        rr=rad*(1+r.normal(0,.07))
        px,py=np.cos(a)*rr,np.sin(a)*rr*ratio
        X=cx+(px*cr-py*sr)*R;Y=cy+(px*sr+py*cr)*R
        col=cin*(1-rad)+cout*rad
        splat(X,Y,col,(.42-.25*rad)*r.random()**.5,.6)
    # nucleo
    gx=((xx*N-cx)*cr+(yy*N-cy)*sr)/R;gy=(-(xx*N-cx)*sr+(yy*N-cy)*cr)/(R*ratio)
    acc[...]+=np.exp(-(gx**2+gy**2)/.009)[...,None]*core*1.7+np.exp(-(gx**2+gy**2)/.05)[...,None]*core*.28+np.exp(-(gx**2+gy**2)/.5)[...,None]*cout*.12
galaxy(.24*N,.83*N,.4*N,.4,-.38,2,11000,C('#ffe7c0'),C('#7fd8ff'),C('#ffd49a'),3)
galaxy(.82*N,.17*N,.17*N,.8,.9,2,3600,C('#fff4e0'),C('#c070ff'),C('#ffe0b0'),5,.4)
galaxy(.93*N,.62*N,.05*N,.35,-.2,2,240,C('#ffffff'),C('#9fd8ff'),C('#ffe0c0'),9)
galaxy(.07*N,.3*N,.04*N,.5,.6,2,180,C('#ffffff'),C('#ffb0d0'),C('#ffe0c0'),13)
galaxy(.55*N,.93*N,.035*N,.3,.1,2,140,C('#ffffff'),C('#9fefff'),C('#fff0d0'),17)
img+=acc
# stelle
for i in range(1100):
    X,Y=rng.integers(0,N,2);b=rng.random()**3*.9+.08
    c=[C('#ffffff'),C('#bfe8ff'),C('#ffe0b0'),C('#ffc0e0')][rng.integers(0,4)]
    img[Y,X]+=c*b
def sparkle(X,Y,L,col):
    img[Y,X]+=col*1.6
    for d in range(1,L+1):
        k=(1-d/(L+1))*1.1
        for (dx,dy) in((d,0),(-d,0),(0,d),(0,-d)):
            if 0<=X+dx<N and 0<=Y+dy<N:img[Y+dy,X+dx]+=col*k
    for (dx,dy) in((1,1),(1,-1),(-1,1),(-1,-1)):img[Y+dy,X+dx]+=col*.35
for (X,Y,L,c) in[(40,40,4,'#ffffff'),(262,96,3,'#9fefff'),(24,150,2,'#ffe7c0'),(280,268,4,'#ffffff'),(150,22,2,'#9fefff'),(118,286,3,'#ffd27a'),(206,252,2,'#ffffff'),(286,30,2,'#ffffff')]:
    sparkle(X,Y,L,C(c))
# leggibilita': ombra morbida dietro il titolo e vignettatura
ti=np.exp(-(((xx-.5)/.52)**2+((yy-.47)/.24)**2)**1.4)
img*=(1-.62*ti)[...,None]
vig=np.clip(1-((xx-.5)**2+(yy-.5)**2)*1.15,0,1)**.8
img*=vig[...,None]*.92+.08
# tavolozza a 16 colori + retinatura Bayer 4x4 (come nel gioco)
PAL=np.array([C(h) for h in['#000000','#05060f','#0b1030','#16205a','#2a1f66','#4a2484','#7a2fa0','#c04fa8','#0f3e5c','#1a8aaa','#00e5ff','#9fefff','#ff8a3d','#ffd27a','#fff4e0','#ffffff']])
B4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.47
th=B4[yy.astype(int)*0+np.arange(N)[:,None]%4,np.arange(N)[None,:]%4]
x=np.clip(img,0,1.2)+th[...,None]*.1
d=((x[:,:,None,:]-PAL[None,None])**2).sum(-1);q=PAL[d.argmin(-1)]
out=Image.fromarray((q*255).astype(np.uint8)).resize((1200,1200),Image.NEAREST)
out.save('bg.png')

# icone in pixel art ricavate dai modelli 3D del gioco: python3 tools/icone.py [prova.png] -> icone.png + tabella in src/src_icons.js
import asyncio,sys,os,io,base64,json,colorsys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image,ImageFilter,ImageEnhance
import numpy as np
C=48
V={'item:jukebox':(2.65,.25),'item:drone':(-.9,.35),'weapon:ricerca':(-2.2,.55),'item:buio':(-.35,.15),'b_mini':(-.25,.08),'b_agguato':(-.2,.1),'b_caccia':(-.3,.12)}  # vista per modello: (giro, inclinazione)
def pix(im,pad=2,col=26):
    """384 px -> 48: contorno scuro, pochi colori scelti sul singolo disegno, niente sfumature sporche"""
    im=im.convert('RGBA');n=C-2*pad;a=np.asarray(im).astype(float)/255;k=a.shape[0]/n
    rgb=a[...,:3]*a[...,3:];S=Image.fromarray((np.dstack([rgb,a[...,3]])*255).astype('uint8'),'RGBA').resize((n,n),Image.BOX);b=np.asarray(S).astype(float)/255
    al=b[...,3];c=b[...,:3]/np.maximum(al[...,None],1e-3);m=al>.45
    # piu' contrasto e colore, come nei giochi a 32 bit
    g=c.mean(-1,keepdims=True);c=np.clip(g+(c-g)*1.28,0,1);c=np.clip((c-.5)*1.12+.53,0,1)
    if m.sum()>4:
        q=Image.fromarray((c[m].reshape(-1,1,3)*255).astype('uint8'),'RGB').quantize(col,method=Image.MEDIANCUT,kmeans=4,dither=0).convert('RGB');c[m]=np.asarray(q).reshape(-1,3)/255
    o=np.zeros((C,C,4));o[pad:pad+n,pad:pad+n,:3][m]=c[m];o[pad:pad+n,pad:pad+n,3][m]=1
    M=o[...,3]>0;E=np.zeros_like(M);E[1:]|=M[:-1];E[:-1]|=M[1:];E[:,1:]|=M[:,:-1];E[:,:-1]|=M[:,1:];E&=~M
    # contorno: la tinta del bordo molto scura, non nero piatto
    for y,x in zip(*np.nonzero(E)):
        w=[o[yy,xx,:3] for yy,xx in((y-1,x),(y+1,x),(y,x-1),(y,x+1)) if 0<=yy<C and 0<=xx<C and M[yy,xx]];o[y,x,:3]=np.mean(w,0)*.16+np.array([.02,.025,.05]);o[y,x,3]=1
    # filo di luce in alto a sinistra
    T=M&~np.roll(M,1,0);o[...,:3][T]=np.clip(o[...,:3][T]*1.18+.06,0,1)
    return Image.fromarray((o*255).round().astype('uint8'),'RGBA')
GLY="""async([d,c,fam])=>{const mk=(col,w)=>fam?d:`<path d="${d}"/>`,h=v=>'#'+v.map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join(''),C=[c>>16&255,c>>8&255,c&255],hi=h(C.map(v=>v+(255-v)*.62)),md=h(C),lo=h(C.map(v=>v*.5)),dk=h(C.map(v=>v*.24+10));
 const g=(st,w,y)=>`<g fill="none" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,${y})">${mk()}</g>`,gl=g(lo,4,1.3)+g('url(#g)',3.4,0)+`<g opacity=".8">${g('#ffffff',.9,-.75)}</g>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="0 0 24 24"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${md}"/><stop offset="1" stop-color="${lo}"/></linearGradient><radialGradient id="b" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${h(C.map(v=>v*.5+20))}"/><stop offset="1" stop-color="${dk}"/></radialGradient></defs>${fam?`<circle cx="12" cy="12" r="11.5" fill="${lo}"/><circle cx="12" cy="11.7" r="11.3" fill="url(#g)"/><circle cx="12" cy="12" r="9.3" fill="url(#b)"/><g transform="translate(4.8,4.6) scale(.6)">${gl}</g>`:`<g transform="translate(1.6,1.2) scale(.87)">${gl}</g>`}</svg>`;
 const im=new Image();im.src='data:image/svg+xml;utf8,'+encodeURIComponent(svg);await im.decode();const k=document.createElement('canvas');k.width=k.height=384;k.getContext('2d').drawImage(im,0,0);return k.toDataURL()}"""
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
async def shots(only=None):
    out={}
    async with async_playwright() as p:
        b,pg=await page_ctx(p,390,693);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(1200)
        im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
        ids=await pg.evaluate("()=>__cg.sprIds()")
        for k in ids:
            for i in ids[k]:
                y,pt=V.get(k+':'+i,(-.5,.32) if k in('item','z') else (-.28,.14) if k=='route' else (-1.57,.7))
                out[k+':'+i]=im(await pg.evaluate("([k,i,y,p])=>__cg.sprite(k,i,y,p)",[k,i,y,pt]))
        for n,d in json.load(open(os.path.join(D,'tools/blender/cartelli.json'))).items():
            y,pt=V.get(n,(-.3,.3));out['bv:'+n[2:]]=im(await pg.evaluate("([y,p,d])=>__cg.sprite('raw','',y,p,d)",[y,pt,d]))
        for n,(d,c,f) in (await pg.evaluate("()=>__cg.sprGly()")).items():out['gl:'+n]=im(await pg.evaluate(GLY,[d,c,f]))
        print(er[:3]);await b.close()
    return out
def sheet(L,cols=14):
    r=-(-len(L)//cols);S=Image.new('RGBA',(cols*C,r*C));[S.paste(im,(n%cols*C,n//cols*C)) for n,im in enumerate(L)];return S
if __name__=='__main__':
    O=asyncio.run(shots());K=list(O);L=[pix(O[k]) for k in K];S=sheet(L)
    if len(sys.argv)>1:B=Image.new('RGBA',S.size,(12,14,22,255));B.alpha_composite(S);B.resize((S.width*2,S.height*2),Image.NEAREST).save(sys.argv[1])
    # tavolozza unica di 255 colori + trasparente
    a=np.asarray(S);m=a[...,3]>0;q=Image.fromarray(a[...,:3][m].reshape(-1,1,3),'RGB').quantize(255,method=Image.MEDIANCUT,kmeans=3,dither=0);ix=np.zeros(m.shape,'uint8');ix[m]=np.asarray(q).reshape(-1)+1;P=Image.fromarray(ix,'P');P.putpalette([0,0,0]+q.getpalette()[:765]);P.save(os.path.join(D,'icone.png'),transparency=0,optimize=True)
    import hashlib
    T={}
    for n,k in enumerate(K):g,i=k.split(':',1);T.setdefault({'item':'i','weapon':'w','route':'p'}.get(g,g),{})[i]=n
    h=hashlib.sha1(open(os.path.join(D,'icone.png'),'rb').read()).hexdigest()[:10]
    bv=[k for k in K if k.startswith('bv:')];Z=Image.new('RGBA',(C*len(bv),C));[Z.paste(L[K.index(k)],(n*C,0)) for n,k in enumerate(bv)];u=io.BytesIO();Z.quantize(96,method=Image.FASTOCTREE,dither=0).save(u,'PNG',optimize=True)
    f=os.path.join(D,'src/src_icons.js');s=open(f).read();a=s.index('const PXI=');b=s.index('\n',a);s=s[:a]+'const PXI='+json.dumps(T,separators=(',',':'),ensure_ascii=False)+f",PXV='{h}',PXC=[14,{S.height//C}],PXB={json.dumps([k[3:] for k in bv])},PXS='data:image/png;base64,{base64.b64encode(u.getvalue()).decode()}';"+s[b:];open(f,'w').write(s)
    print(len(K),'icone',os.path.getsize(os.path.join(D,'icone.png'))//1024,'KB')

import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];Z=int(os.environ.get('Z','-1'))
FAM=os.environ.get('F','sanct,pagoda,hokora,tree,palm,bamboo,fern,roots,wall,canopy,pond,edge').split(',')
# distanza camera, altezza camera, altezza mira, avanzamento della mira verso l'esterno
V={'rocks':(6,2.2,.6,1.5),'stream':(7,4,0,1.9),'falls':(10,3,1.8,3),'columns':(9,3,2,2),'vents':(6,2.5,.6,1.6),'bones':(9,3.5,1.2,2.5),'ridge':(14,5,1,5),'volcano':(40,8,7,14),'fern':(5,2,.6,1),'roots':(6,2.2,.6,1.5),'tree':(12,4,5,1.5),'palm':(9,3,3.5,.5),'bamboo':(9,3,3.5,1.4),'wall':(12,3,3.5,3),'canopy':(30,5,4,8),'pond':(7,3,0,2.5),'hokora':(4,1.6,.8,1),'sanct':(13,4.5,1.8,7),'pagoda':(15,5,4,8),'edge':(5,2,.3,1),'shards':(6,2.2,1.2,1.5),'stele':(5,2,1.6,.8),'cols':(7,2.5,1.8,1.5),'head':(8,2.5,1.6,1.5),'runewall':(7,2.2,2,.5),'drift':(9,4,0,4),
 'arch':(10,2.5,3,1),'glacier':(14,4,2.5,3),'seracs':(10,3,2.5,2),'henge':(11,4,1,3.5),'temple':(16,5,3.5,4),'colossus':(18,4,7,3),'range':(30,4,4,10)}
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("(p)=>{window.__PLX=p}",int(os.environ.get('PL','1')))
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(+(window.__PLX||1));document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(2000)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,.dn,#tutH,#wait,#count{visibility:hidden!important}')
    if Z>=0: await ev("(z)=>__cg.zoneSet(z)",Z); await pg.wait_for_timeout(800)
    await ev("()=>{__cg.killAll();__cg.freeze(0)}");await pg.wait_for_timeout(300)
    shots=[]
    for f in FAM:
      r=await ev("(f)=>__cg.fhAt(f,-150,-6)",os.environ.get('PRE','nv_')+f)
      if not r: print('missing',f);continue
      X,Zp,side,s=r;d,h,ly,out=V[f];d*=s;h*=s;ly*=s;out*=s
      lx=X+side*out;cam=[X-side*d*.9+side*out,h,Zp+d*.45,lx,ly,Zp,50]
      await ev("(a)=>{__cg.fhSolo(a[1]);window.__cam=a[0];__cg.killAll()}",[cam,os.environ.get('PRE','nv_')+f]);await pg.wait_for_timeout(450)
      fn='/tmp/nbp_%s.png'%f;await pg.screenshot(path=fn);shots.append(fn)
    W,H=260,462;n=len(shots);C=5;S=Image.new('RGB',(W*C,H*((n+C-1)//C)))
    for i,f in enumerate(shots):S.paste(Image.open(f).resize((W,H)),((i%C)*W,(i//C)*H))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

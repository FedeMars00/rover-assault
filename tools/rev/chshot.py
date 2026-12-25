# fotogrammi di una mossa: python3 chshot.py out.jpg pianeta mossa [passo secondi] [cycle idx 0..4] ; il rover resta fermo se FERMO=1
import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
out,pl,mv=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);st=float(sys.argv[4]) if len(sys.argv)>4 else .33;idx=int(sys.argv[5]) if len(sys.argv)>5 else 2
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a);await pg.wait_for_timeout(900)
    await ev("([pl,mv,idx])=>{for(const k of Object.keys(SND))if(typeof SND[k]==='function')SND[k]=()=>0;__cg.lang('it');__cg.setPl(pl);window.__god=1;window.__fom=mv;__cg.rgStart();window.__nosp=1;__cg.rgPlayNow();const L=[];for(let i=0;i<6;i++)L.push({k:i===idx?'caccia':i===5?'boss':'strada',z:0,n:i});__cg.ptSet(L,idx);__cg.rgPlayNow();__cg.freeze(0);document.getElementById('hud').hidden=false;for(let i=0;i<900&&__cg.foSt()!=='mv';i++){__cg.sim(1/60);__cg.cam&&__cg.cam(1/60)}}",[pl,mv,idx])
    ims=[]
    for i in range(10):
      await pg.wait_for_timeout(260);await pg.screenshot(path='/tmp/_c%d_%d.png'%(pl,mv));ims.append(Image.open('/tmp/_c%d_%d.png'%(pl,mv)).convert('RGB').resize((280,497),Image.LANCZOS))
      await ev("(n)=>{for(let i=0;i<n;i++){__cg.sim(1/60)}}",round(st*60))
    o=Image.new('RGB',(2800,497))
    for i,m in enumerate(ims):o.paste(m,(i*280,0))
    o.save(out,quality=85);print('colpi',await ev("()=>window.__hurtN||0"),errs);await b.close()
asyncio.run(main())

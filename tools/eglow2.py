import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];ims=[]
  async with async_playwright() as p:
    for pl,sps in [(0,['trivellone','sentinella','zavorra']),(1,['zannagelo','guglia','aurelia']),(3,['basaltoide','fumarola','cenerario']),(4,['monolite','prisma','spettro'])]:
      b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.wait_for_timeout(1200);await ev("(i)=>{__cg.lang('it');__cg.unlock(5);__cg.setPl(i);__cg.god=true}",pl)
      await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
      await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(2600);await pg.mouse.up()
      for s in sps: await ev("(s)=>__cg.efire(s)",s)
      await pg.wait_for_timeout(700);await ev("()=>__cg.freeze(0)")
      f='/tmp/eh_%d.png'%pl;await pg.screenshot(path=f);ims.append(f)
      await b.close()
  S=Image.new('RGB',(415*len(ims),720))
  for i,f in enumerate(ims):S.paste(Image.open(f),(i*415,0))
  S.save(out)
asyncio.run(main())

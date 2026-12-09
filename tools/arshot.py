import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def one(p,pl,out):
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);pg.on("pageerror",lambda x:print("ERR",pl,x))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("(p)=>{__cg.lang('it');__cg.setPl(p);__cg.god=true}",pl);await pg.mouse.click(200,400);await pg.wait_for_timeout(600)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(400)
    await ev("()=>{__cg.fire(false);__cg.setCyc(0);__cg.jump('arena')}")
    for i in range(30):
      await pg.wait_for_timeout(400)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1200);await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(4200)
    await pg.add_style_tag(content='#toasts,#banner,#armTab{visibility:hidden!important}')
    await pg.screenshot(path=out);await b.close()
async def main():
  pls=[int(x) for x in sys.argv[1].split(',')]
  async with async_playwright() as p:
    for pl in pls: await one(p,pl,'/tmp/arn%d.png'%pl)
  from PIL import Image
  ims=[Image.open('/tmp/arn%d.png'%pl) for pl in pls];w,h=ims[0].size;cw=int(w*.86);x0=(w-cw)//2
  S=Image.new('RGB',(cw*len(ims)//2,int(h*.62)//2))
  for i,im in enumerate(ims):S.paste(im.crop((x0,int(h*.02),x0+cw,int(h*.64))).resize((cw//2,int(h*.62)//2)),(i*cw//2,0))
  S.save(sys.argv[2])
asyncio.run(main())

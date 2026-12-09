import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    for pl in range(5):
      b,pg=await page_ctx(p);errs=[];pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
      ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
      await ev("(i)=>{__cg.setPl(i);__cg.setCyc&&0}",pl)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
      await pg.mouse.move(200,560); await pg.mouse.down()
      st=set();sh=set()
      for i in range(30):
        await pg.wait_for_timeout(500)
        e=await ev("()=>__cg.es");sh|=set(e['shots']);st|=set(x.split(':')[0] for x in e['st'])
        if i%6==0: await pg.mouse.move(80+((i*53)%250),560)
      await pg.mouse.up()
      print('pianeta',pl,'stato',await ev("()=>JSON.parse(__cg.dbg).state"),'colpi',sorted(sh),'stati',sorted(st),'errori',errs[:3])
      await b.close()
asyncio.run(main())

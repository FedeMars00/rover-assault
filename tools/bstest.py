import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{__cg.setPl(0);__cg.god=1}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    for i in range(5):
        await ev("()=>{__cg.killAll();window.__stLog=[]}")
        r=await ev(f"()=>__cg.bsT('boss{i}')"); await pg.wait_for_timeout(2500)
        print('boss',i,r.split(',')[-1],await ev("()=>window.__stLog"),await ev("()=>__cg.es.st"))
    print('errori',errs)
    await b.close()
asyncio.run(main())

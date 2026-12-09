import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(2600)
    for i in range(3):
      await pg.wait_for_timeout(700);r=await ev("()=>__cg.perf()");print({k:r[k] for k in ['calls','tri','prog','geo','tex','ent','btMs','updMs','mesh']})
    print('btCompare',await ev("()=>__cg.btCompare()"))
    print('mergeTest',await ev("()=>JSON.stringify(__cg.mergeTest&&__cg.mergeTest()).slice(0,300)"))
    await b.close()
asyncio.run(main())

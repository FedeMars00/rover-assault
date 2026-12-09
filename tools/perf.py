import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{__cg.setPl(3);__cg.god=1}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await pg.wait_for_timeout(1500)
    print('base',await ev("()=>JSON.stringify(__cg.perf(60))"))
    for t,x in [('corazzato',-1.6),('torretta',0),('bombarda',1.6),('golem',3.2)]: await ev("([t,x])=>__cg.spawn(t,x,-14)",[t,x])
    await pg.wait_for_timeout(500)
    for i in range(3):
        await ev("()=>__cg.efire()"); await pg.wait_for_timeout(450)
    print('colpi',await ev("()=>__cg.es"))
    print('carico',await ev("()=>JSON.stringify(__cg.perf(60))"))
    await b.close()
asyncio.run(main())

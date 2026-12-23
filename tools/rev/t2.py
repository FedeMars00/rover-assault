import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
O='/home/claude/rev/t2_'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2600)
    print('after title',await ev("()=>__cg.s"))
    await pg.mouse.move(200,600); await pg.mouse.down()
    x=200
    for k in range(14):
      await pg.wait_for_timeout(1000)
      # simple pilot: follow lanes
      x=120 if k%4<2 else 280
      await pg.mouse.move(x,600,steps=5)
      if k in (1,4,7,11): await pg.screenshot(path=O+f'{k}.png')
    print('tut',await ev("()=>JSON.stringify({s:__cg.s,ph:__cg.phase,coins:__cg.cst})"))
    await ev("()=>{window.__god=1}")
    for k in range(40):
      await pg.wait_for_timeout(1000)
      await pg.mouse.move(120 if k%4<2 else 280,600,steps=5)
      if await ev("()=>__cg.s")!='play': break
    print('state',await ev("()=>__cg.s"),await ev("()=>__cg.phase"))
    await pg.screenshot(path=O+'shop.png')
    await pg.mouse.up()
    print('errors',errs[:5])
    await b.close()
asyncio.run(main())

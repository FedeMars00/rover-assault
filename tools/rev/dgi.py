import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.god=true;__cg.dsN(3)}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(800);await pg.mouse.up()
    await ev("()=>{__cg.setCyc(0);__cg.jump('arena')}")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.wait_for_timeout(6000)
    print(await ev(sys.argv[1]))
    await b.close()
asyncio.run(main())

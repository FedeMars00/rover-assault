import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);pg.on("pageerror",lambda x:print("ERR",x))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await ev("()=>{__cg.lang('it');__cg.setPl(4);__cg.menu();__cg.armLv('velo',3);__cg.god=1;window.__god=1}"); await pg.wait_for_timeout(300)
    await ev("()=>document.querySelector('[data-go=ha]').click()"); await pg.wait_for_timeout(700)
    await ev("()=>document.querySelector(`#mArm .ar[data-a=velo]`).click()"); await pg.wait_for_timeout(500)
    await ev("()=>{document.querySelector('[data-go=pl]')?.click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(6800)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(2500)
    await pg.screenshot(path=sys.argv[1])
    if len(sys.argv)>2:
      await ev("()=>{__cg.hurtT(99999)}"); await pg.wait_for_timeout(400); await pg.screenshot(path=sys.argv[2]); await pg.wait_for_timeout(3000); await pg.screenshot(path=sys.argv[3])
    await b.close()
asyncio.run(main())

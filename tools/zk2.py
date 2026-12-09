import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>__cg.shopNow()")
    for i in range(6):
      await pg.wait_for_timeout(1500); print(await ev("()=>__cg.zs"))
    await b.close()
asyncio.run(main())

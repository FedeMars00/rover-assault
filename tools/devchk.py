import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500);print(await ev("()=>JSON.stringify(__cg.pls)"))
    await ev("()=>{__cg.setPl(3)}");await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(500);await pg.mouse.up();await pg.wait_for_timeout(500)
    print(await ev("()=>JSON.stringify(__cg.pls)"))
    await b.close()
asyncio.run(main())

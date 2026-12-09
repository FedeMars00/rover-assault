import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{__cg.unlock(5);__cg.menu()}"); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>document.querySelector('[data-go=ha]').click()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/tmp/ha0.png')
    for i,s in enumerate(sys.argv[1:]):
      await pg.evaluate(s); await pg.wait_for_timeout(900); await pg.screenshot(path=f'/tmp/ha{i+1}.png')
    await b.close()
asyncio.run(main())

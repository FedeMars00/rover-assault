import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{__cg.bxAll(99)}"); await pg.click('#bxTab'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>__cg.bxOpen('occhio')"); await pg.wait_for_timeout(500); await pg.click('#bxX'); await pg.wait_for_timeout(300)
    await pg.click('#mBack'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(2500)
    await pg.mouse.move(200,500); await pg.mouse.down(); await pg.wait_for_timeout(5000); print(await pg.evaluate("()=>__cg.dbg")); await pg.mouse.up()
    print(await pg.evaluate("()=>__cg.dbg"), await pg.evaluate("()=>window.__fr"))
    await b.close()
asyncio.run(main())

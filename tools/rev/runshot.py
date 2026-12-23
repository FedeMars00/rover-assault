import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500)
    await ev("()=>{window.__nolift=1;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await pg.wait_for_timeout(2500)
    await ev("()=>document.querySelector('[data-go=pl]').click()");await pg.wait_for_timeout(900)
    await ev("()=>document.getElementById('goB').click()");await pg.wait_for_timeout(7500)
    await pg.screenshot(path=sys.argv[1])
    print(await ev("()=>__cg.s"))
    await b.close()
asyncio.run(main())

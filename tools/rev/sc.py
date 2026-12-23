import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(2000)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(2000)
    print(await ev("()=>__cg.scDump?__cg.scDump():'no'"))
    await b.close()
asyncio.run(main())

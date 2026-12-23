import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500)
    print(await ev("()=>{__cg.setPl(2);return JSON.stringify(__cg.fhStats().map(x=>[x[0],x[1],x[2],x[1]*x[2]]))}"))
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.wait_for_timeout(1500); await pg.screenshot(path='/tmp/title.png')
    await b.close()
asyncio.run(main())

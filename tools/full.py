import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>__cg.bxAll(99)"); await pg.click('#bxTab'); await pg.wait_for_timeout(400)
    for id in sys.argv[1].split(','):
      await pg.evaluate("(id)=>__cg.bxOpen(id)",id); await pg.wait_for_timeout(900)
      await pg.screenshot(path=f'/tmp/full_{id}.png')
    await b.close()
asyncio.run(main())

import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await ev("()=>{__cg.armLv('brina',3)}")
    await ev("()=>document.querySelector('[data-go=ha]').click()"); await pg.wait_for_timeout(900)
    await ev("()=>document.querySelector('#mArm .ar[data-a=brina]').click()"); await pg.wait_for_timeout(1200)
    print(json.dumps(await ev("()=>__cg.wardBox()")))
    await b.close()
asyncio.run(main())

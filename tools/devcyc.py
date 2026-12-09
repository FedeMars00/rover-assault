import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.click(200,600);await pg.wait_for_timeout(1500)
    print(await ev("()=>__cg.pls"),await ev("()=>document.querySelector('#route')?document.querySelector('#route').innerText.replace(/\\n/g,' '):''"))
    await b.close()
asyncio.run(main())

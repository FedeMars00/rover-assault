import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.setPl(1);__cg.bxAll(5)}")
    print(await ev("()=>__cg.langCheck()"))
    await pg.mouse.click(200,400);await pg.wait_for_timeout(600)
    await ev("()=>{document.querySelector('[data-go=bx]').click()}");await pg.wait_for_timeout(500)
    print(await ev("()=>JSON.stringify(__cg.bxFit('boss1'))"));await pg.wait_for_timeout(1500)
    print(await ev("()=>document.querySelector('#bxD,.bxD')?document.querySelector('#bxD,.bxD').innerText.slice(0,400):'-'"))
    await b.close()
asyncio.run(main())

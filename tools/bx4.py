import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500);await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=bx]').click()}");await pg.wait_for_timeout(500)
    await ev("()=>__cg.bxAll(9)");print(await ev("()=>{try{return JSON.stringify(__cg.bxFit('boss4'))}catch(e){return e.stack}}"));await ev("()=>__cg.bxOpen('boss4',-.5,.25)")
    await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/bx4.png')
    print(await ev("()=>JSON.stringify(__cg.langCheck())"))
    await b.close()
asyncio.run(main())

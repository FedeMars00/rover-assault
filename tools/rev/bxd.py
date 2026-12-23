import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{document.querySelector('[data-go=bx]').click()}"); await pg.wait_for_timeout(800)
    await ev("()=>__cg.bxOpen('boss3',.5,.15)"); await pg.wait_for_timeout(2500)
    await pg.screenshot(path=sys.argv[1]);print(errs[:3]);await b.close()
asyncio.run(main())

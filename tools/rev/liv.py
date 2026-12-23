import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{localStorage.clear()}")
    await ev("()=>{__cg.setPl(0)}")
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))")
    await pg.wait_for_timeout(300)
    for i in range(5):
      await ev("(i)=>{__cg.setPl(i);__cg.menu()}",i);await pg.wait_for_timeout(1500)
      await pg.screenshot(path=f'/home/claude/rev/liv{i}.png')
    print(errs[:3])
    await b.close()
asyncio.run(main())

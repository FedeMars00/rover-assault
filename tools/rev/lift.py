import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693,touch=True) if False else await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(3000)
    print('down',await ev("()=>__cg.s+' '+__cg.ph"))
    await pg.mouse.up();
    for i in range(6):
      await pg.wait_for_timeout(500); print(i,await ev("()=>__cg.s+' '+__cg.ph"))
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

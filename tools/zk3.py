import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>__cg.shopNow()"); await pg.wait_for_timeout(500)
    for k in range(4):
      await ev("()=>document.querySelector('#items .buy').click()"); await pg.wait_for_timeout(700)
      print(await ev("()=>document.getElementById('say').textContent"))
    await pg.screenshot(path='/tmp/zkL.png',clip={'x':0,'y':240,'width':405,'height':220})
    print(errs)
    await b.close()
asyncio.run(main())

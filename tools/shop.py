import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>__cg.shopNow()"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>document.querySelector('.tabs button[data-t=am]').click()"); await pg.wait_for_timeout(400)
    await pg.screenshot(path='/tmp/sh0.png')
    await pg.evaluate("()=>document.querySelector('#sArm .ai[data-i=corteccia]').click()"); await pg.wait_for_timeout(700)
    await pg.screenshot(path='/tmp/sh1.png')
    await pg.evaluate("()=>document.getElementById('arW').click()"); await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/sh2.png')
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>__cg.lang('it')");await pg.mouse.click(200,400);await pg.wait_for_timeout(700)
    await ev("()=>document.querySelector('[data-go=op]').click()");await pg.wait_for_timeout(700)
    await ev("()=>{const i=document.querySelector('#menu .vol[data-vol=mus] input');i.value=40;i.dispatchEvent(new Event('input',{bubbles:true}))}");await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/vol.png');await b.close()
asyncio.run(main())

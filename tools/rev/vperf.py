import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(2);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(3000)
    r=await ev("()=>{const p=__cg.perf();return [p.calls,p.tri,p.updMs,JSON.stringify(__cg.perfSplit())]}");print(r);await b.close()
asyncio.run(main())

import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.add_style_tag(content=CSS)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(2500)
    el=await pg.query_selector('.pc')
    await el.screenshot(path=os.environ.get('OUT','/tmp/pA.png'));await b.close();return
    await ev("()=>{document.querySelectorAll('.pvw canvas').forEach(c=>c.style.visibility='hidden')}");await pg.wait_for_timeout(300)
    await el.screenshot(path='/tmp/pB.png')
    await ev("()=>{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}");await pg.wait_for_timeout(300)
    await el.screenshot(path='/tmp/pC.png')
    await b.close()
asyncio.run(main())

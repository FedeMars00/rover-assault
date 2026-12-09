import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang(%r);__cg.setPl(0);__cg.unlock(1)}"%sys.argv[2])
    print('lang',await ev("()=>__cg.langCheck()"))
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(900)
    await ev("()=>{const c=document.querySelectorAll('.pc')[1];c.scrollIntoView({block:'center'});c.click()}");await pg.wait_for_timeout(1600)
    await pg.screenshot(path=sys.argv[1])
    await b.close()
asyncio.run(main())

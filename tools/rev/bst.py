import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,700);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('en');__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    await ev("()=>{const el=document.getElementById('bst');el.innerHTML=['#ffd23a','#7dffb0','#ff6a3d'].map(c=>'<span class=\"bq\" style=\"--bc:'+c+'\"><svg viewBox=\"0 0 10 10\"><rect x=\"2\" y=\"2\" width=\"6\" height=\"6\" fill=\"currentColor\"/></svg></span>').join('');el.hidden=false;__cg.hurtT(90)}")
    await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/bst.png',full_page=False)
    await b.close()
asyncio.run(main())

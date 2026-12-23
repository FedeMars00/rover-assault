import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,640);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('it');__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;window.__nolift=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(3000)
    print('drone', await ev("()=>__cg.s+' '+__cg.ph+' '+__cg.dr"))
    await pg.screenshot(path='/tmp/d1.png')
    await ev("()=>__cg.nextCyc()"); await pg.wait_for_timeout(2500)
    print('drone2', await ev("()=>__cg.dr"))
    await pg.screenshot(path='/tmp/d0.png')
    await ev("()=>{window.__god=0;__cg.hurtT(9999)}"); await pg.mouse.up(); await pg.wait_for_timeout(3500)
    print('s',await ev("()=>__cg.s"), await ev("()=>{const s=document.querySelector('#over .sheet').getBoundingClientRect();return [s.top,s.bottom,innerHeight, document.querySelector('#over .sheet').scrollHeight]}"))
    await pg.screenshot(path='/tmp/d2.png')
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

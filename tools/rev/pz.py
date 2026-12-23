import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    await ev("()=>{document.querySelector('[data-go=bx]').click()}");await pg.wait_for_timeout(600);await ev("()=>__cg.bxOpen('boss0')");await pg.wait_for_timeout(900)
    await pg.screenshot(path='/home/claude/rev/bxd.png')
    await ev("()=>{document.querySelector('#bxD .bk').click()}");await pg.wait_for_timeout(300)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>{window.__nolift=1;document.getElementById('goB').click()}"); await pg.wait_for_timeout(7000)
    await pg.mouse.move(200,600)
    for k in range(6):
      if await ev("()=>__cg.s")=='play': break
      await pg.mouse.down(); await pg.wait_for_timeout(500); await pg.mouse.up(); await pg.wait_for_timeout(600)
    await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(600)
    s1=await ev("()=>__cg.s")
    r=await ev("()=>{const r=document.querySelector('#pause .sheet').getBoundingClientRect();return [r.top,r.bottom]}")
    await pg.mouse.click(195,(r[0])/2);await pg.wait_for_timeout(500)
    s2=await ev("()=>__cg.s")
    await ev("()=>document.getElementById('pauseB').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await pg.wait_for_timeout(600)
    await pg.mouse.click(195,(r[0]+r[1])/2);await pg.wait_for_timeout(500)
    print('pausa:',s1,'tocco fuori ->',s2,'| tocco dentro ->',await ev("()=>__cg.s"),'sheet',r,'errs',errs[:2]);await b.close()
asyncio.run(main())

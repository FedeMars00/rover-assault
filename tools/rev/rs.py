import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    R=lambda: ev("()=>JSON.stringify(__cg.rsv)")
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    print('home0',await R(),await ev("()=>document.getElementById('mC').textContent"))
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(9000)
    print('play',await R())
    await pg.mouse.up();await ev("()=>{document.getElementById('pauseB').click()}");await pg.wait_for_timeout(300)
    await ev("()=>document.getElementById('quitB').click()");await pg.wait_for_timeout(1500)
    print('home1',await R(),'mC',await ev("()=>document.getElementById('mC').textContent"),'gioca',await ev("()=>document.querySelector('.hplay .hpL b').textContent+' | '+document.getElementById('hPl').textContent"))
    await ev("()=>{document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(800)
    print('goB',await ev("()=>document.getElementById('goB').textContent+' dis:'+document.getElementById('goB').disabled"))
    await ev("()=>{__cg.gx;document.getElementById('gxX').click()}");await pg.wait_for_timeout(400)
    print('goB other',await ev("()=>document.getElementById('goB').textContent+' dis:'+document.getElementById('goB').disabled"))
    await ev("()=>document.getElementById('gxP').click()");await pg.wait_for_timeout(400)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    print('resumed',await R())
    # passa al boss e lo batte, poi prova a sparare
    await pg.mouse.down();await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.wait_for_timeout(9000)
    await ev("()=>__cg.bossKill&&__cg.bossKill()");await pg.wait_for_timeout(3500)
    s0=await R();await pg.wait_for_timeout(1500);s1=await R()
    print('after boss',s0,s1)
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

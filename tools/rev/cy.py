import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,700);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{localStorage.clear()}")
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.lang('it');__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    await ev("()=>{window.__god=1;window.__nolift=1}")
    await pg.mouse.move(200,500); await pg.mouse.down(); await pg.wait_for_timeout(2000)
    i=0
    for c in range(2):
      await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(2500)
      await ev("()=>__cg.bossNow()"); await pg.wait_for_timeout(7000)
      await pg.screenshot(path=f'/tmp/y{i}.png');i+=1
      await ev("()=>__cg.bossKill()"); await pg.wait_for_timeout(5000)
      await pg.screenshot(path=f'/tmp/y{i}.png');i+=1
      for t in range(30):
        await pg.wait_for_timeout(1000)
        s=await ev("()=>__cg.s")
        if s=='evo': await pg.mouse.up();await pg.mouse.click(200,400);await pg.mouse.move(200,500);await pg.mouse.down()
        if s=='shop':break
      await pg.mouse.up();await pg.wait_for_timeout(2500)
      print('s',s)
      await ev("()=>document.getElementById('leaveB').click()"); await pg.wait_for_timeout(4500)
      await pg.mouse.move(200,500); await pg.mouse.down(); await pg.wait_for_timeout(3000)
      await pg.screenshot(path=f'/tmp/y{i}.png');i+=1
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

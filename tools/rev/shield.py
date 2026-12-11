import asyncio,sys,json,time
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.wfN(3)}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1200)
    await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    # tieni premuto: spara per tutto il tempo
    t0=time.time()
    for i in range(48):
      await pg.wait_for_timeout(250);w=await ev("()=>__cg.wf")
      if w and i%2==0: print(round(time.time()-t0,1),w['st'],'hp',w['hp'],'bh',w['bh'],'cin',w['cin'])
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

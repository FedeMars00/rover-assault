import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
CYC=int(sys.argv[1])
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
    if CYC: await ev("()=>__cg.setCyc(%d)"%CYC)
    await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.wait_for_timeout(400)
    w0=await ev("()=>__cg.wf"); await pg.mouse.up(); await pg.mouse.down(); await pg.wait_for_timeout(100)
    w1=await ev("()=>__cg.wf")
    print('cyc',CYC,'full',w0['full'],'ct',round(w0['ct'],2),'->',round(w1['ct'],2),'errs',errs[:2]);await b.close()
asyncio.run(main())

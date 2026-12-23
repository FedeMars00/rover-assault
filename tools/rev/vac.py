import asyncio,sys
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
    await ev("()=>{window.__god=1;window.__nolift=1}")
    await pg.mouse.move(200,420); await pg.mouse.down(); await pg.wait_for_timeout(1000)
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(6000)
    for i in range(30):
      await ev("()=>{for(let k=0;k<3;k++)__cg.coinT(0,(k-1)*2,-14)}")
      await ev("()=>__cg.killAll()"); await pg.wait_for_timeout(300)
      c=await ev("()=>JSON.stringify(__cg.cst)")
      if '"vac":1' in c: print('VAC',i,c[:160]); break
    await pg.wait_for_timeout(2500); print(await ev("()=>JSON.stringify(__cg.cst)"))
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

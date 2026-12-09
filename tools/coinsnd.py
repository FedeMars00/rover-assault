import asyncio,sys,time
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.mouse.click(200,400);await pg.wait_for_timeout(1200)
    await ev("()=>{__cg.unlock(5);__cg.setPl(0);__cg.god=1;window.__god=1;window.__cl=[];const f=SND.coin;SND.coin=function(n){window.__cl.push([performance.now()|0,__cg.ph||'',n]);return f.apply(this,arguments)}}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(6500)
    await pg.mouse.move(195,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up(); await pg.wait_for_timeout(200); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    await ev("()=>__cg.jump('arena')")
    for k in range(10):
      await pg.wait_for_timeout(900);print('A',k,await ev("()=>JSON.stringify([__cg.cst,window.__cl.length])"))
    print('arena',await ev("()=>JSON.stringify([window.__cl.length,SND._g&&SND._g()])"))
    await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(5000);await ev("()=>__cg.bossKill()")
    for k in range(16):
      await pg.wait_for_timeout(700);print(k,await ev("()=>JSON.stringify([__cg.cst,window.__cl.length])"))
    print('fine',await ev("()=>JSON.stringify([window.__cl.length,window.__cl.slice(-5)])"),errs[:2])
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200);await ev("()=>{window.__txtLog=[];__cg.lang('en');__cg.unlock(5);__cg.setPl(2);__cg.setCyc(2)}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560);await pg.mouse.down();await ev("()=>{__cg.god=true}")
    await ev("()=>__cg.jump('arena')");await pg.wait_for_timeout(5000)
    await ev("()=>__cg.bossNow&&__cg.bossNow()");await pg.wait_for_timeout(5000)
    await ev("()=>{__cg.coinT(4,0,-10);__cg.scan&&__cg.scan(1)}")
    await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.god=false;__cg.hurtT(9999)}");await pg.wait_for_timeout(4500)
    await pg.mouse.up()
    over=await ev("()=>document.getElementById('over').innerText");print('OVER:',over.replace('\n',' | '))
    print('\n'.join(await ev("()=>window.__txtLog")))
    print('boss:',await ev("()=>document.getElementById('bossH').innerText.replace(/\\n/g,' | ')"))
    print(errs)
    await pg.screenshot(path='/tmp/over_en.png')
    await b.close()
asyncio.run(main())

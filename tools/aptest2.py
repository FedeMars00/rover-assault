import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def run(p,aid,pl):
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);pg.on("pageerror",lambda x:print("ERR",x))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("(a)=>{__cg.lang('it');__cg.setPl(a[1]);__cg.armLv(a[0],3)}",[aid,pl])
    await ev("()=>document.querySelector('[data-go=ha]').click()"); await pg.wait_for_timeout(700)
    await ev("(a)=>document.querySelector(`#mArm .ar[data-a=${a}]`).click()",aid); await pg.wait_for_timeout(500)
    await ev("()=>{document.querySelector('#mBack').click()}");await pg.wait_for_timeout(400)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(300);await pg.mouse.up();await pg.wait_for_timeout(1200)
    await ev("()=>{window.__god=0}")
    g=lambda: ev("()=>JSON.stringify(__cg.ap)")
    print(aid,'start',await g())
    if aid=='brina':
      print(' hit1 ->',await ev("()=>__cg.hurtT(12)"),await g())
      print(' hit2 ->',await ev("()=>__cg.hurtT(12)"),await g())
      await pg.wait_for_timeout(3500);print(' 3.5s',await g())
      await pg.wait_for_timeout(4000);print(' 7.5s',await g())
      print(' hit3 ->',await ev("()=>__cg.hurtT(12)"),await g())
    else:
      print(' st0',await ev("()=>{__cg.stA('veleno',3);return JSON.stringify(__cg.ap)+' '+__cg.ph}"))
      print(' dmg ->',await ev("()=>__cg.hurtT(40)"),await g())
      await ev("()=>__cg.stA('veleno',3)");print(' veleno 3s',await g())
      await ev("()=>__cg.stA('veleno',3)");print(' veleno again',await g())
      await pg.wait_for_timeout(1000);await ev("()=>__cg.stA('gelo',2.5)");print(' gelo',await g())
    await pg.screenshot(path='/tmp/ap_%s.png'%aid)
    await b.close()
async def main():
  async with async_playwright() as p:
    await run(p,'corteccia',2)
asyncio.run(main())

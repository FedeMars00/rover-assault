import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
# imp.py out.png pianeta [kill]
async def main():
  out=sys.argv[1];pl=int(sys.argv[2]);kill=len(sys.argv)>3
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("(i)=>{__cg.lang('it');__cg.setPl(i);__cg.unlock(i+1);__cg.god=true;__cg.sel='blaster'}",pl)
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(600);await pg.mouse.up()
    await ev("()=>{__cg.fire(false);__cg.setCyc(4);__cg.jump('arena')}");
    for i in range(40):
      await pg.wait_for_timeout(500)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1500);print(await ev("()=>__cg.bossNow()"),await ev("()=>__cg.ph"))
    await pg.wait_for_timeout(int(sys.argv[4]) if len(sys.argv)>4 else 3400)
    await pg.add_style_tag(content='#toasts,#hud,#banner,#armTab,#sub{visibility:hidden!important}')
    print('boss',await ev("()=>__cg.bossInfo()"),await ev("()=>__cg.pls"))
    await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(250);await pg.screenshot(path=out);await ev("()=>__cg.freeze(1)")
    await pg.wait_for_timeout(2500);print('sg',await ev("()=>__cg.sg"),await ev("()=>__cg.es.shots.join(',')"))
    await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(250);await pg.screenshot(path=out.replace('.png','b.png'));await ev("()=>__cg.freeze(1)")
    await ev("()=>{window.__txtLog=[]}")
    if kill:
      print('kill',await ev("()=>__cg.bossKill()"))
      for i in range(80):
        await pg.wait_for_timeout(100)
        if (await ev("()=>__cg.ph")).endswith(':2'): break
      await pg.wait_for_timeout(int(sys.argv[5]) if len(sys.argv)>5 else 300)
      await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(250);await pg.screenshot(path=out.replace('.png','c.png'));await ev("()=>__cg.freeze(1)")
      await pg.wait_for_timeout(4000)
      print('after',await ev("()=>__cg.pls"),await ev("()=>__cg.ph"),await ev("()=>JSON.stringify(window.__txtLog)"))
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a);pg.on("pageerror",lambda x:print("ERR",x))
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.setPl(4);__cg.god=true}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(500);await pg.mouse.up()
    await ev("()=>{__cg.fire(false);__cg.setCyc(0);__cg.jump('arena')}")
    for i in range(40):
      await pg.wait_for_timeout(500)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1500);await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(3600)
    for a in sys.argv[1:]:
      await ev("(a)=>__cg.bossAtk(a)",a)
      out=[]
      for k in range(16):
        await pg.wait_for_timeout(200);out.append(await ev("()=>JSON.stringify(__cg.vs)+__cg.bossInfo()"))
      print(a);[print("  ",o) for o in out]
    print(await ev("()=>JSON.stringify(__cg.perf()).match(/calls\":\\d+,\"tri\":\\d+/)[0]"))
    await b.close()
asyncio.run(main())

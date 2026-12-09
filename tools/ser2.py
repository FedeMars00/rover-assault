import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.setPl(1);__cg.god=true}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(500);await pg.mouse.up()
    await ev("()=>{__cg.fire(false);__cg.setCyc(%s);__cg.jump('arena')}"%(sys.argv[1] if len(sys.argv)>1 else '0'))
    for i in range(40):
      await pg.wait_for_timeout(500)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1500);await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(3600)
    for a in ['beam','spin','summon','beam']:
      await ev("(a)=>__cg.bossAtk(a)",a);mx=0;mb=0;sts=set()
      for i in range(40):
        await pg.wait_for_timeout(100);st=await ev("()=>__cg.bossInfo().split('| ')[1].split(' ')[0]");sts.add(st)
        mb=max(mb,await ev("()=>__cg.sgB"));mx=max(mx,len(await ev("()=>__cg.es.shots")))
      print(a,sorted(sts),'beams',mb,'shots',mx,'hp',await ev("()=>__cg.hp"),await ev("()=>__cg.es.st.join(',')"))
    print(await ev("()=>JSON.stringify(__cg.perf()).match(/calls\":\\d+,\"tri\":\\d+/)[0]"))
    await b.close()
asyncio.run(main())

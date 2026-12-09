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
    await ev("()=>{__cg.fire(false);__cg.setCyc(%s);__cg.jump('arena')}"%(sys.argv[1] if len(sys.argv)>1 else '0'))
    for i in range(40):
      await pg.wait_for_timeout(500)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1500);await ev("()=>__cg.bossNow()");await pg.wait_for_timeout(3600)
    for a in ['fall','lull','hug','stars','volley','summon']:
      await ev("(a)=>__cg.bossAtk(a)",a);mx=0;inv=0;g=0;rx=[];
      for i in range(35):
        await pg.wait_for_timeout(100);w=await ev("()=>__cg.wm")
        if w: inv=max(inv,1 if w['inv'] else 0);g=max(g,w['grind']);rx.append(w['rx'])
        mx=max(mx,len(await ev("()=>__cg.es.shots")))
      print(a,'shots',mx,'inv',inv,'grind',g,'rx',rx[0],'->',rx[-1],'st',await ev("()=>__cg.es.st.join(',')"),'beams',await ev("()=>__cg.sgB"),'zones',await ev("()=>__cg.es.zones"),'boss x',w and w['ex'],await ev("()=>__cg.bossInfo()"))
    print(await ev("()=>JSON.stringify(__cg.perf()).match(/calls\":\\d+,\"tri\":\\d+/)[0]"))
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];cyc=int(sys.argv[2]) if len(sys.argv)>2 else 0
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>{__cg.lang('it');__cg.setPl(1);__cg.god=true;__cg.sel='blaster'}")
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(500);await pg.mouse.up()
    await ev("(c)=>{__cg.fire(false);__cg.setCyc(c);__cg.jump('arena')}",cyc)
    for i in range(40):
      await pg.wait_for_timeout(500)
      if (await ev("()=>__cg.ph")).startswith('arena'): break
    await pg.wait_for_timeout(1500);await ev("()=>__cg.bossNow()")
    await pg.wait_for_timeout(3600)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH{visibility:hidden!important}')
    shots=[]
    async def snap(n):
      await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(200);f='/tmp/s_%s.png'%n;await pg.screenshot(path=f);shots.append(f);await ev("()=>__cg.freeze(1)")
    await ev("()=>__cg.bossAtk('summon')");await pg.wait_for_timeout(500);await snap('a')
    await pg.wait_for_timeout(900);await ev("()=>__cg.bossAtk('beam')")
    for i in range(60):
      await pg.wait_for_timeout(60)
      if await ev("()=>__cg.sgB")>0: break
    await pg.wait_for_timeout(60);await snap('c')
    await pg.wait_for_timeout(1200);await ev("()=>__cg.bossAtk('spin')")
    for i in range(60):
      await pg.wait_for_timeout(80)
      if len(await ev("()=>__cg.es.shots"))>45: break
    await snap('d')
    print('info',await ev("()=>__cg.bossInfo()"),'sg',await ev("()=>__cg.sg"),'shots',len(await ev("()=>__cg.es.shots")),await ev("()=>JSON.stringify(__cg.perf()).match(/calls\":\\d+/)[0]"))
    await b.close()
  S=Image.new('RGB',(3*330,520))
  for i,f in enumerate(shots):S.paste(Image.open(f).crop((38,90,368,610)),(i*330,0))
  S.save(out)
asyncio.run(main())

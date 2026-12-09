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
    z=await ev("()=>{const b=__cg.bz;return b?b[1]:null}")
    print('z',z)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH{visibility:hidden!important}')
    shots=[]
    for n,a in enumerate(sys.argv[2:]):
      if a=='p2': await ev("()=>__cg.bossHp(.45)");await pg.wait_for_timeout(2500)
      elif a!='-': await ev("(a)=>__cg.bossAtk(a)",a);await pg.wait_for_timeout(300)
      Z=z if z is not None else -16
      await ev("(Z)=>{window.__cam=[0,4,Z+28,0,3.6,Z,42]}",Z);await pg.wait_for_timeout(900);await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(250)
      f='/tmp/c_%d.png'%n;await pg.screenshot(path=f);shots.append(f);await ev("()=>__cg.freeze(1)");await ev("()=>{window.__cam=null}");await pg.wait_for_timeout(1500)
    await b.close()
  from PIL import Image
  S=Image.new('RGB',(330*len(shots),520))
  for i,f in enumerate(shots):S.paste(Image.open(f).crop((38,90,368,610)),(i*330,0))
  S.save(sys.argv[1])
asyncio.run(main())

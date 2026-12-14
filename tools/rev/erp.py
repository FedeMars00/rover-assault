import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,.dn,#tutH{visibility:hidden!important}')
    shots=[]
    for k in range(3):
      await ev("()=>{__cg.killAll();__cg.erupt()}");
      for dt in [350,700]:
        await pg.wait_for_timeout(dt);f='/tmp/er_%d.png'%len(shots);await pg.screenshot(path=f);shots.append(f)
    S=Image.new('RGB',(390*3,693*2))
    for i,f in enumerate(shots):S.paste(Image.open(f),((i//2)*390,(i%2)*693))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

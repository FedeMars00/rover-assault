import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1]
CAMS=['game',[4,2.2,-26,10,1.2,-36,45],[14,4,-24,9,1.2,-36,45],[-2,6,-14,9,.5,-36,40]]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(4);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,.dn,#tutH{visibility:hidden!important}')
    await ev("()=>{__cg.killAll();__cg.freeze(0);__cg.umBoatNow()}");await pg.wait_for_timeout(400)
    shots=[]
    for c in CAMS:
      await ev("(c)=>{window.__cam=c==='game'?null:c;__cg.killAll()}",c);await pg.wait_for_timeout(600)
      f='/tmp/ub_%d.png'%len(shots);await pg.screenshot(path=f);shots.append(f)
    S=Image.new('RGB',(390*4,693))
    for i,f in enumerate(shots):S.paste(Image.open(f),(i*390,0))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

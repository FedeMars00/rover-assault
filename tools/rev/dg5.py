import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];ATKS=sys.argv[2].split(',')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.god=true;__cg.dsN(3)}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(800);await pg.mouse.up()
    await ev("()=>{__cg.setCyc(%s);__cg.jump('arena')}"%os.environ.get('C','0'))
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.wait_for_timeout(7000)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,.dn{visibility:hidden!important}')
    shots=[]
    for a in ATKS:
      if a!='-':
        await ev("(a)=>__cg.bossAtk(a)",a)
      await pg.wait_for_timeout(int(os.environ.get('W','1600')))
      f='/tmp/g5_%d.png'%len(shots);await pg.screenshot(path=f,clip={'x':45,'y':40,'width':300,'height':300});shots.append(f)
    S=Image.new('RGB',(300*len(shots),300))
    for i,f in enumerate(shots):S.paste(Image.open(f),(i*300,0))
    S=S.resize((600*len(shots),600));S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

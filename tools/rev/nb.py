import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];ZONES=[int(x) for x in os.environ.get('Z','0').split(',')]
CAMS=['game',[-5,3,8,8,2,-25,50],[0,9,10,0,0,-40,50]]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>{window.__PL=}") if False else None
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("(pl)=>{__cg.setPl(pl);document.querySelector('[data-go=pl]').click()}",int(os.environ.get('PL','1'))); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(3000)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,.dn,#tutH{visibility:hidden!important}')
    shots=[]
    for z in ZONES:
      if z>=0: await ev("(z)=>{__cg.zoneSet?__cg.zoneSet(z):0}",z); await pg.wait_for_timeout(1500)
      await ev("()=>{__cg.killAll&&__cg.killAll()}")
      for c in CAMS:
        await ev("(c)=>{window.__cam=c==='game'?null:c}",c);await pg.wait_for_timeout(500)
        f='/tmp/fb_%d.png'%len(shots);await pg.screenshot(path=f);shots.append(f)
    n=len(shots);S=Image.new('RGB',(390*min(n,3),693*((n+2)//3)))
    for i,f in enumerate(shots):S.paste(Image.open(f),((i%3)*390,(i//3)*693))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

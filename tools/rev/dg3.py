import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];ATK=sys.argv[2] if len(sys.argv)>2 else '-'
CAMS=[(0,6.5,9,5.2,40),(6,6,7,5.2,40),(0,7.5,16,4.2,44),(10,6,13,4.2,44),(-14,4.5,6,3.8,42),(0,15,4,3.5,44),'game']
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(3);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.god=true;__cg.dsN&&__cg.dsN(3)}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(800);await pg.mouse.up()
    await ev("()=>{__cg.setCyc(%s);__cg.jump('arena')}"%os.environ.get('C','0'))
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    for i in range(40):
      await pg.wait_for_timeout(500)
      if await ev("()=>{const w=__cg.br;return !document.querySelector('#app.cinO')}"): break
    await pg.wait_for_timeout(2500)
    await pg.add_style_tag(content='#toasts,#banner,#hud,#armTab,#sub,#bossH,#bst,#sts,#hTop,.hud{visibility:hidden!important}')
    if ATK!='-':
      await ev("(a)=>__cg.bossAtk(a)",ATK);await pg.wait_for_timeout(1400)
    bz=await ev("()=>__cg.bz");print('bz',bz)
    X,Z=bz
    await ev("()=>__cg.freeze(1)")
    await ev("()=>{window.__nopal=1}")
    shots=[]
    for n,c in enumerate(CAMS):
      if c=='game': await ev("()=>{window.__cam=null}")
      else: await ev("(a)=>{window.__cam=[a[0]+a[5],a[1],a[6]+a[2],a[5],a[3],a[6],a[4]]}",list(c)+[X,Z])
      await ev("()=>__cg.freeze(0)");await pg.wait_for_timeout(300);await ev("()=>__cg.freeze(1)");await pg.wait_for_timeout(150)
      f='/tmp/dg_%d.png'%n;await pg.screenshot(path=f);shots.append(f)
    S=Image.new('RGB',(390*4,693*2))
    for i,f in enumerate(shots):S.paste(Image.open(f),((i%4)*390,(i//4)*693))
    S=S.resize((390*4*2//3,693*2*2//3));S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

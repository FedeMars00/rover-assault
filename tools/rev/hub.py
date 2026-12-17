import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
OUT=sys.argv[1];EX=os.environ.get('EX');TS=[int(x) for x in os.environ.get('TS','0').split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(2000)
    if os.environ.get('LANG2'):await ev("(l)=>__cg.lang(l)",os.environ['LANG2'])
    if EX:print(await ev(EX))
    from PIL import Image
    sh=[]
    for i,t in enumerate(TS):
      await pg.wait_for_timeout(t)
      if os.environ.get('NX') and i in [int(x) for x in os.environ['NX'].split(',')]:print('nx',await ev('()=>__cg.tourNext()'));await pg.wait_for_timeout(900)
      f='/tmp/hub_%d.png'%i;await pg.screenshot(path=f);sh.append(f)
    S=Image.new('RGB',(390*len(sh),693))
    for i,f in enumerate(sh):S.paste(Image.open(f),(i*390,0))
    S.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

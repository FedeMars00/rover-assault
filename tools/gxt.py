import asyncio,sys,os,time
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
from PIL import Image
async def main():
  out=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else 'map'
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_style_tag(content=CSS)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    if os.environ.get('UNL'):await ev("(n)=>{__cg.unlock(n)}",int(os.environ['UNL']))
    shots=[]
    async def sh(n):
      f=f'/tmp/gx_{len(shots)}.png';await pg.screenshot(path=f);shots.append(f)
    await ev("()=>document.querySelector('[data-go=pl]').click()")
    if mode=='map':
      await pg.wait_for_timeout(400);await sh(0)
      await pg.wait_for_timeout(2200);await sh(1)
      await ev("()=>document.getElementById('gxX').click()");await pg.wait_for_timeout(2200);await sh(2)
      await ev("()=>{document.getElementById('gxX').click();document.getElementById('gxX').click()}");await pg.wait_for_timeout(2400);await sh(3)
    else:
      await pg.wait_for_timeout(2600)
      if mode=='warp2':await ev("()=>document.getElementById('gxX').click()");await pg.wait_for_timeout(2200)
      await ev("()=>document.getElementById('goB').click()");t0=time.time()
      for o in [float(x) for x in os.environ.get('OFF','.4,1.2,2.0,2.8,3.4,4.6').split(',')]:
        w=o-(time.time()-t0)
        if w>0:await pg.wait_for_timeout(int(w*1000))
        await sh(o)
    print('errs',errs[:3],'state',await ev("()=>document.getElementById('menu').hidden"))
    await b.close()
  n=len(shots);S=Image.new('RGB',(390*n,693))
  for i,f in enumerate(shots):S.paste(Image.open(f),(i*390,0))
  S.resize((S.width*2//3,S.height*2//3)).save(out)
asyncio.run(main())

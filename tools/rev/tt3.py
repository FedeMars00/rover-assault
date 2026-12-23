import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    sh=[]
    async def snap():
      f=f'/tmp/t3_{len(sh)}.png';await pg.screenshot(path=f);sh.append(f)
    await pg.wait_for_timeout(4000);await snap()
    await ev("()=>{const t=document.getElementById('mvTitle');t.dispatchEvent(new PointerEvent('pointerdown',{clientX:100,clientY:300}));t.dispatchEvent(new MouseEvent('click',{clientX:100,clientY:300}))}")
    for d in [200,250,250,350,300,500]:
      await pg.wait_for_timeout(d);await snap()
    print('v',await ev("()=>document.getElementById('menu').dataset.v"))
    print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*4,693*2))
  for i,f in enumerate(sh):S.paste(Image.open(f),((i%4)*390,(i//4)*693))
  S.save(sys.argv[1])
asyncio.run(main())

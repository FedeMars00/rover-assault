import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>{window.CAMX=[-0.6,1.7,0.8,-2.35,1.0,-2.9,40]}")
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(2500)
    await ev("()=>{document.querySelectorAll('#menu > *').forEach(e=>e.style.visibility='hidden');window.__yaw=2.4;if(window.CAMX)window.__cam=CAMX}")
    sh=[]
    for i in range(8):
      await pg.wait_for_timeout(900);f=f'/tmp/arm{i}.png';await pg.screenshot(path=f,clip={'x':0,'y':200,'width':390,'height':260});sh.append(f)
    print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*4,260*2))
  for i,f in enumerate(sh):S.paste(Image.open(f),((i%4)*390,(i//4)*260))
  S.save(sys.argv[1])
asyncio.run(main())

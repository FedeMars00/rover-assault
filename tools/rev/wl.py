import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
IDS=os.environ.get('IDS','ventaglio').split(',')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(2500)
    await ev("(y)=>{window.__yaw=+y}",os.environ.get('YAW','2.6'))
    await ev("()=>{document.querySelectorAll('#menu > *').forEach(e=>e.style.visibility='hidden')}")
    sh=[]
    for id in IDS:
      await ev("(id)=>{__cg.sel=id}",id)
      await pg.wait_for_timeout(int(os.environ.get('W','1400')))
      f=f'/tmp/wl_{id}.png';await pg.screenshot(path=f,clip={'x':55,'y':180,'width':280,'height':280});sh.append(f)
    print('errs',errs[:3]);await b.close()
  n=len(sh);c=min(n,4);r=(n+c-1)//c
  S=Image.new('RGB',(280*c,280*r))
  for i,f in enumerate(sh):S.paste(Image.open(f),((i%c)*280,(i//c)*280))
  S.save(sys.argv[1])
asyncio.run(main())

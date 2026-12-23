import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
V=os.environ.get('VIEWS','hub,ha,ar,bx,op').split(',')
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))");await pg.wait_for_timeout(2500)
    if os.environ.get('YAW'):await ev("(y)=>{window.__yaw=+y}",os.environ['YAW'])
    if os.environ.get('PITCH'):await ev("(v)=>__cg.rotP(+v)",os.environ['PITCH'])
    if os.environ.get('NOPAL'):await ev("()=>{window.__nopal=1}")
    sh=[]
    for v in V:
      if v!='hub':await ev("(v)=>document.querySelector('[data-go='+v+']').click()",v)
      await pg.wait_for_timeout(int(os.environ.get('W','2200')))
      if os.environ.get('NOUI'):await ev("()=>{document.querySelectorAll('#menu > *').forEach(e=>e.style.visibility='hidden')}");await pg.wait_for_timeout(200)
      f=f'/tmp/hg_{v}.png';await pg.screenshot(path=f);sh.append(f)
      print(v,await ev("()=>{const i=__cg.perf();return JSON.stringify({calls:i.calls,tri:i.tri})}"))
      if os.environ.get('NOUI'):await ev("()=>{document.querySelectorAll('#menu > *').forEach(e=>e.style.visibility='')}")
      if v!='hub':await ev("()=>document.getElementById('mBack').click()");await pg.wait_for_timeout(600)
    print('errs',errs[:3]);await b.close()
  S=Image.new('RGB',(390*len(sh),693))
  for i,f in enumerate(sh):S.paste(Image.open(f),(i*390,0))
  S.save(sys.argv[1])
asyncio.run(main())

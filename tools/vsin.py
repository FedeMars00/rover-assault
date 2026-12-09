import asyncio,sys,os,time
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
from PIL import Image
async def main():
  out=sys.argv[1];offs=[float(x) for x in sys.argv[2].split(',')]
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_style_tag(content=CSS)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{__cg.unlock(5);__cg.setPl(4);__cg.god=1;window.__god=1}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(3800)
    await pg.mouse.move(195,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up(); await pg.wait_for_timeout(200); await pg.mouse.down(); await pg.wait_for_timeout(1500)
    await ev("()=>__cg.jump('arena')");await pg.wait_for_timeout(5000);await ev("()=>__cg.bossNow()")
    for i in range(200):
      if await ev("()=>!document.getElementById('cin').hidden"):break
      await pg.wait_for_timeout(50)
    t0=time.time();shots=[]
    for k,o in enumerate(offs):
      w=o-(time.time()-t0)
      if w>0:await pg.wait_for_timeout(int(w*1000))
      f=f'/tmp/vsi_{k}.png';await pg.screenshot(path=f);shots.append(f)
    print('errs',errs[:3],'vsN',await ev("()=>__cg.ap&&1"))
    await b.close()
  n=len(shots);S=Image.new('RGB',(390*n,693))
  for i,f in enumerate(shots):S.paste(Image.open(f),(i*390,0))
  S.resize((S.width*2//3,S.height*2//3)).save(out)
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
OUT=sys.argv[1];TS=[float(x) for x in sys.argv[2].split(',')]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.shopNow()}"); await pg.wait_for_timeout(5000)
    print(await ev("()=>__cg.langCheck()"))
    await ev("()=>{window.__sc=[.2,4.3,-9.6,.2,2.3,-20,26];const st=document.createElement('style');st.textContent='#shop .sheet,#shop .zsh,#shop .bub,#shop .ztop{visibility:hidden!important}';document.head.append(st)}");await pg.wait_for_timeout(600);await ev("()=>__cg.zrage()")
    import time;t0=time.time();ims=[]
    for t in TS:
      d=t-(time.time()-t0)
      if d>0: await pg.wait_for_timeout(int(d*1000))
      f='/tmp/zr_%d.png'%len(ims);await pg.screenshot(path=f,clip={'x':40,'y':150,'width':310,'height':330});ims.append(f)
      print(round(time.time()-t0,2),await ev("()=>__cg.zrg"))
    W=310;c=Image.new('RGB',(W*len(ims)//2+W*(len(ims)%2),660))
    for i,f in enumerate(ims): c.paste(Image.open(f),((i//2)*W,(i%2)*330))
    c.save(OUT);print('errs',errs[:3]);await b.close()
asyncio.run(main())

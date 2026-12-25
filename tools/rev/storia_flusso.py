import asyncio,sys,time
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None:pg.evaluate(s,a);W=pg.wait_for_timeout;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));await W(1200)
    st=lambda:ev("()=>JSON.stringify(__cg.stoS())")
    await ev("()=>{const b=document.querySelector('[data-lang=en]');b&&b.click();window.__sto=1;document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))}");await W(1800);print('F parte',await st())
    t0=time.time()
    while time.time()-t0<60:
      if '"on":0' in await st():break
      await W(250)
    print('F fine da sola dopo',round(time.time()-t0,1),await ev("()=>[document.getElementById('sto').hidden,document.getElementById('app').className,getComputedStyle(document.getElementById('menu')).opacity,__cg.lang&&document.documentElement.lang]"))
    await ev("()=>__cg.sto(0)");await W(500)
    for i in range(4):await pg.mouse.click(195,300);await W(500);print('F tocco',i,await st())
    await pg.click('#stoS');await W(3500);print('F salta',await st())
    print('F chiamate hub',await ev("()=>JSON.stringify(__cg.perf())")[:300] if False else '')
    await ev("()=>{window.__noev=1;__cg.setPl(4);__cg.rgStart();__cg.rgPlayNow()}");await W(1500);await ev("()=>__cg.win()");await W(2500);await pg.click('#menuB');await W(1500);print('F finale',await st());await pg.screenshot(path='/tmp/fl.png')
    t0=time.time()
    while time.time()-t0<60:
      if '"on":0' in await st():break
      await W(300)
    print('F finale chiuso dopo',round(time.time()-t0,1));await W(2000);await pg.screenshot(path='/tmp/fl2.png');print('F',er,await ev("()=>JSON.stringify(__cg.langCheck())"));await b.close()
asyncio.run(main())

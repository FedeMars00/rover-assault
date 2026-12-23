import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
PL=int(sys.argv[1])
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    await ev("(i)=>{__cg.setPl(i);document.querySelector('[data-go=pl]').click()}",PL); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(6500)
    await pg.mouse.move(200,600); await pg.mouse.down(); await pg.wait_for_timeout(2500)
    await pg.mouse.up()
    for i in range(8):
      await pg.wait_for_timeout(400)
      print(i,await ev("()=>JSON.stringify([__cg.s,__cg.phase,document.getElementById('app').className,document.getElementById('evo')&&!document.getElementById('evo').hidden])"))
    print(errs[:4])
    await b.close()
asyncio.run(main())

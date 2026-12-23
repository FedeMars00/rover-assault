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
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,600); await pg.mouse.down()
    await pg.wait_for_timeout(1500)
    await ev("()=>__cg.jump('arena')"); await pg.wait_for_timeout(3000)
    await ev("()=>__cg.bossNow()"); await pg.wait_for_timeout(9000)
    print('bk',await ev("()=>{try{return String(__cg.bossKill())}catch(e){return 'ERR '+e.message}}"))
    for t in range(14):
      await pg.wait_for_timeout(3000)
      s=await ev("()=>__cg.s")
      if s=='evo': await pg.mouse.up();await pg.mouse.click(200,400);await pg.mouse.move(200,600);await pg.mouse.down()
      print(t,s,await ev("()=>__cg.phase"),await ev("()=>JSON.stringify(__cg.cst)")[:160] if False else '', await ev("()=>__cg.en()"))
      if s=='shop':break
    print(errs[:4])
    await b.close()
asyncio.run(main())

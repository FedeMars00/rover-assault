import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
OUT=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.setPl(1);document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    await ev("()=>{window.__god=1;__cg.niN&&__cg.niN(3)}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(4000)
    for k in range(6): await ev("()=>__cg.spawn('scarabeo',%d,-%d)"%((k%3-1)*2,20+k*6))
    await ev("()=>{__cg.say('Arriva il boss! Preparati allo scontro','warn');__cg.ban('Giro 2','Deserto di vetro')}")
    await pg.wait_for_timeout(400)
    await pg.screenshot(path=OUT+'_a.png')
    await ev("()=>__cg.jump('arena')")
    for i in range(60):
      await pg.wait_for_timeout(500)
      if await ev("()=>__cg.bossNow()"): break
    await pg.wait_for_timeout(7000)
    await ev("()=>{__cg.say('Colpo critico in arrivo','bad');__cg.ban('Furia!','Serafino di Cristallo')}")
    await pg.wait_for_timeout(400)
    await pg.screenshot(path=OUT+'_b.png')
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

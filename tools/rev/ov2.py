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
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(4000)
    for k in range(6): await ev("()=>__cg.spawn('scarabeo',%d,-%d)"%((k%3-1)*2,20+k*6))
    await ev("()=>{__cg.say('Arriva il boss! Preparati allo scontro','warn')}")
    await pg.wait_for_timeout(150)
    await ev("()=>window.__bn&&0")
    await ev("()=>{document.dispatchEvent(new Event('x'))}")
    # banner via interno
    await ev("()=>__cg.ban?__cg.ban('Giro 2','Deserto di vetro'):0")
    await pg.wait_for_timeout(400)
    await pg.screenshot(path=OUT)
    print('errs',errs[:3]);await b.close()
asyncio.run(main())

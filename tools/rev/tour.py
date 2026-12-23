import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
O='/home/claude/rev/'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(2500); await pg.screenshot(path=O+'01_title.png')
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500); await pg.screenshot(path=O+'02_hub.png')
    await ev("()=>{__cg.unlock&&__cg.unlock(5)}")
    await ev("()=>document.querySelector('[data-go=pl]').click()"); await pg.wait_for_timeout(2500); await pg.screenshot(path=O+'03_map.png')
    for pl in [0,3]:
      await ev("(i)=>{__cg.setPl(i)}",pl); await pg.wait_for_timeout(300)
      await ev("()=>{if(document.querySelector('#menu').dataset.v!=='pl')document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2000)
      await pg.screenshot(path=O+f'04_warp{pl}.png'); await pg.wait_for_timeout(5000)
      await pg.screenshot(path=O+f'05_wait{pl}.png')
      await pg.mouse.move(200,560); await pg.mouse.down()
      for k in range(3):
        await pg.mouse.move(150+k*60,560,steps=8); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=O+f'06_run{pl}_{k}.png')
      await pg.mouse.up()
      await ev("()=>{__cg.god&&(__cg.god=1);__cg.jump('arena')}"); await pg.wait_for_timeout(1500)
      await pg.mouse.move(200,560); await pg.mouse.down(); await ev("()=>__cg.bossNow()"); await pg.wait_for_timeout(5000)
      await pg.screenshot(path=O+f'07_boss{pl}a.png'); await pg.wait_for_timeout(4000)
      await pg.screenshot(path=O+f'07_boss{pl}b.png'); await pg.mouse.up()
      print('perf',pl,await ev("()=>{try{return JSON.stringify(__cg.perf())}catch(e){return String(e)}}"))
      await ev("()=>__cg.shopNow()"); await pg.wait_for_timeout(3500); await pg.screenshot(path=O+f'08_shop{pl}.png')
      await ev("()=>__cg.menu&&__cg.menu()"); await pg.wait_for_timeout(1500)
    await ev("()=>document.querySelector('[data-go=bx]')&&document.querySelector('[data-go=bx]').click()"); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'09_bx.png')
    print('errori',errs[:5])
    await b.close()
asyncio.run(main())

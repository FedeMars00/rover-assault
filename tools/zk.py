import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);errs=[];pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{__cg.setPl(3)}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    say=lambda: ev("()=>document.getElementById('say').textContent")
    for i in range(2):
      await ev("()=>__cg.shopNow()"); await pg.wait_for_timeout(1800)
      print('saluto',i,':',await say())
      if i==0:
        for k in range(3):
          await pg.wait_for_timeout(9500 if k==0 else 14500); print('  attesa',k,':',await say())
        await ev("()=>document.querySelector('#shop .tabs button[data-t=of]').click()"); await pg.wait_for_timeout(2500); print('  scheda munizioni:',await say())
        await ev("()=>document.querySelector('#shop .tabs button[data-t=me]').click()")
        await ev("()=>document.querySelector('#items .it[data-i=\"1\"]').click()"); await pg.wait_for_timeout(2500); print('  oggetto:',await say())
        for k in range(8): await ev("()=>document.querySelector('#shop .bub').click()"); await pg.wait_for_timeout(150)
        await pg.wait_for_timeout(2500); print('  colpetti x8:',await say())
      await pg.screenshot(path=f'/tmp/zk{i}.png')
      await ev("()=>document.getElementById('leaveB').click()"); await pg.wait_for_timeout(1200)
      print('  congedo:',await ev("()=>[...document.querySelectorAll('#toasts *')].map(t=>t.textContent).filter(t=>t.startsWith('Zarko')).join(' | ')"))
    print('errori',errs)
    await b.close()
asyncio.run(main())

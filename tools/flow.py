import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.unlock(5);__cg.setPl(3)}");await pg.wait_for_timeout(300)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(6600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(1500); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(2200)
    await ev("()=>{window.__cgc=1}")
    c0=await ev("()=>document.getElementById('sC').textContent")
    await ev("()=>{const it=document.querySelector('#items .it');it.click()}"); await pg.wait_for_timeout(500)
    # monete per comprare
    await ev("()=>{__cg.setCoins(99999)}")
    r=await ev("()=>{const b=document.querySelector('#items .it.sel .buy')||document.querySelector('#items .buy');b.click();return b.textContent}")
    await pg.wait_for_timeout(300)
    print('buy',r,'regT',await ev("()=>__cg.regT"),'say',(await ev("()=>document.getElementById('say').textContent"))[:60])
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('rrB').click()"); await pg.wait_for_timeout(600)
    for t in ['of','am','me']:
      await ev("(t)=>document.querySelector('#shop .tabs [data-t='+t+']').click()",t); await pg.wait_for_timeout(400)
    await ev("()=>document.getElementById('leaveB').click()"); await pg.wait_for_timeout(2500)
    print('stato',await ev("()=>JSON.parse(__cg.zs).st"),'spk',await ev("()=>__cg.spk"))
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(3000); await pg.mouse.up()
    print('spk dopo',await ev("()=>__cg.spk"),'fr',await ev("()=>window.__fr"))
    print('errori',errs)
    await b.close()
asyncio.run(main())

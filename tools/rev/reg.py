import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
O='/home/claude/rev/r_'
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.wait_for_timeout(1200)
    print('lang',await ev("()=>__cg.langCheck()"))
    await ev("()=>__cg.lang('it')")
    # first play through loop 1 to shop with god + autopilot
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2600)
    await ev("()=>{window.__god=1}")
    await pg.mouse.move(200,600); await pg.mouse.down()
    t=0
    while t<150:
      await pg.wait_for_timeout(1000);t+=1
      await pg.mouse.move(130 if t%4<2 else 270,600,steps=4)
      s=await ev("()=>__cg.s")
      if s=='evo':
        await pg.mouse.up();await pg.mouse.click(200,400);await pg.wait_for_timeout(600);await pg.mouse.move(200,600);await pg.mouse.down()
      if s=='shop': break
    await pg.mouse.up()
    print('loop1 time',t,'state',await ev("()=>__cg.s"),'coins',await ev("()=>JSON.parse(localStorage.getItem('cingolo_save_v1')).coins"))
    await pg.wait_for_timeout(2500); await pg.screenshot(path=O+'shop.png')
    print('items',await ev("()=>__cg.zit()"))
    print('tabs',await ev("()=>[...document.querySelectorAll('#shop .tabs button')].map(b=>b.dataset.t+(b.hidden?':h':'')).join(' ')"))
    # buy first item (ventaglio)
    await ev("()=>{const it=document.querySelector('#items .it');it&&it.click()}");await pg.wait_for_timeout(400)
    await ev("()=>{const b=document.querySelector('#items .it.sel .buy')||document.querySelector('#items .buy');b&&b.click()}");await pg.wait_for_timeout(800)
    print('owned',await ev("()=>Object.keys(JSON.parse(localStorage.getItem('cingolo_save_v1')).weapons).join(',')"))
    await ev("()=>__cg.menu()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=O+'hub.png')
    await ev("()=>document.querySelector('[data-go=op]').click()"); await pg.wait_for_timeout(800)
    await pg.screenshot(path=O+'opt.png',full_page=True)
    await ev("()=>{const s=document.querySelector('[data-v=op] .sheet');s&&s.scrollTo(0,9999)}");await pg.wait_for_timeout(300)
    await pg.screenshot(path=O+'opt2.png')
    print('errors',errs[:6])
    await b.close()
asyncio.run(main())

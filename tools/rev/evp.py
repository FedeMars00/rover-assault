import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(1500)
    await ev("()=>{document.querySelector('[data-go=pl]').click()}"); await pg.wait_for_timeout(700)
    await ev("()=>document.getElementById('goB').click()"); await pg.wait_for_timeout(9000)
    for W,F,T in [('gatling',9,10),('blaster',4,5)]:
      await ev("(a)=>{window.__evT=0;__cg.evoGo(a[0],a[1],a[2])}",[W,F,T]);await pg.wait_for_timeout(400)
      r=[]
      for t in [.2,.8,1.4,2.0,2.4,2.7,3.5,4.5]:
        await ev("(t)=>{window.__evT=t}",t);await pg.wait_for_timeout(150);r.append((t,await ev("()=>__cg.evoCalls()")))
      print(W,r)
      await ev("()=>{window.__evT=null;__cg.evo.ready=true}")
      await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    st=[]
    pg.on('pageerror',lambda e: st.append(e.stack))
    ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{__cg.setPl(0);__cg.god=1}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    for t in ['corazzato','torretta','bombarda']:
      await ev('(t)=>__cg.spawn(t,1.6,-15)',t); await pg.wait_for_timeout(400); await ev('(t)=>__cg.efire(t)',t); await pg.wait_for_timeout(900)
      print(t,st[:1]); st.clear()
    await b.close()
asyncio.run(main())

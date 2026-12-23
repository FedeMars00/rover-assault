import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500)
    await ev("()=>document.getElementById('mvTitle').dispatchEvent(new MouseEvent('click'))"); await pg.wait_for_timeout(600)
    await ev("()=>{__cg.setPl(0);document.querySelector('[data-go=bx]').click()}");await pg.wait_for_timeout(1200)
    await ev("()=>{window.__l=[];for(const t of ['pointerdown','pointermove','pointerup','pointercancel'])document.getElementById('bxV').addEventListener(t,e=>{if(t!=='pointermove')__l.push(t+':'+e.target.className+':'+Math.round(e.clientX))},true)}")
    act=lambda: ev("()=>document.querySelector('.bxc.on').textContent")
    for x0,x1 in [(300,120),(100,300),(100,300)]:
      await pg.mouse.move(x0,450);await pg.mouse.down();await pg.mouse.move(x1,455,steps=6);await pg.mouse.up();await pg.wait_for_timeout(700)
      print(await act(), await ev("()=>__l.join(' ')"), await ev('()=>JSON.stringify(window.__bl)'));await ev("()=>{__l.length=0}")
    await b.close()
asyncio.run(main())

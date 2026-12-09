import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,415,720);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("()=>__cg.lang('it')")
    await pg.mouse.click(200,360);await pg.wait_for_timeout(1500)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2900)
    for i,t in enumerate([0.2,0.5,0.8]):
      await ev("(t)=>{const h=document.querySelector('.hints');h.style.zoom=3;h.style.position='fixed';h.style.left='0';h.style.top='0';h.style.background='#000';document.querySelectorAll('.hk *').forEach(e=>{for(const a of e.getAnimations())a.pause(),a.currentTime=a.effect.getTiming().duration*t})}",t)
      await pg.wait_for_timeout(200)
      await pg.locator('.hints').screenshot(path='/tmp/hz%d.png'%i)
    await b.close()
asyncio.run(main())

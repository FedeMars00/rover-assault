import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await pg.wait_for_timeout(1500)
    r=await ev("()=>{const b=document.getElementById('pauseB').getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;const e=document.elementFromPoint(x,y);return [x,y,e.tagName+'#'+e.id+'.'+e.className, document.getElementById('hud').hidden]}")
    print(r)
    await pg.mouse.click(r[0],r[1]); await pg.wait_for_timeout(300)
    print('dopo click', await ev("()=>JSON.parse(__cg.dbg).state"))
    await b.close()
asyncio.run(main())

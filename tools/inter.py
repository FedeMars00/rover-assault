import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>__cg.bxAll(99)"); await pg.click('#bxTab'); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>__cg.bxOpen('golem')"); await pg.wait_for_timeout(600)
    g=lambda: pg.evaluate("()=>__cg.bxv")
    s0=await g(); fr0=await pg.evaluate("()=>window.__fr"); await pg.wait_for_timeout(1000); fr1=await pg.evaluate("()=>window.__fr")
    print('open',s0,'main frames in 1s while open:',fr1-fr0)
    d0=(await g())['drawn']; await pg.wait_for_timeout(1000); print('preview frames/s idle:',(await g())['drawn']-d0)
    bb=await pg.locator('#bxC').bounding_box(); cx=bb['x']+bb['width']/2; cy=bb['y']+bb['height']/2
    await pg.mouse.move(cx,cy); await pg.mouse.down(); a=await g(); print('down',a)
    for i in range(10): await pg.mouse.move(cx+i*8,cy+i*3); await pg.wait_for_timeout(16)
    a=await g(); print('dragging',a)
    d0=a['drawn']; await pg.wait_for_timeout(500); print('frames in 0.5s dragging (still):',(await g())['drawn']-d0)
    # fling
    for i in range(6): await pg.mouse.move(cx+80+i*20,cy+30); await pg.wait_for_timeout(16)
    await pg.mouse.up(); a=await g(); print('released',a)
    await pg.wait_for_timeout(700); print('t+0.7',await g())
    await pg.wait_for_timeout(1500); print('t+2.2',await g())
    await pg.wait_for_timeout(2500); print('t+4.7 auto',await g())
    # double tap reset
    await pg.mouse.dblclick(cx,cy); await pg.wait_for_timeout(900); print('after dbl',await g())
    # pitch clamp
    await pg.mouse.move(cx,cy); await pg.mouse.down()
    for i in range(20): await pg.mouse.move(cx,cy-i*20); await pg.wait_for_timeout(10)
    print('pitch up clamp',await g())
    for i in range(40): await pg.mouse.move(cx,cy+i*20-400); await pg.wait_for_timeout(10)
    print('pitch down clamp',await g()); await pg.mouse.up()
    await pg.focus('#bxC'); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(200); print('key',await g())
    await pg.click('#bxX'); await pg.wait_for_timeout(300); fr0=await pg.evaluate("()=>window.__fr"); await pg.wait_for_timeout(1000); fr1=await pg.evaluate("()=>window.__fr"); print('closed, main fps',fr1-fr0,await g())
    await b.close()
asyncio.run(main())

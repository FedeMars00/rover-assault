import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def run(p,pl,t,wait):
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await ev("(i)=>{__cg.setPl(i);__cg.god=1}",pl)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2400)
    for k in range(8):
        await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(400)
        if '"play"' in await ev("()=>__cg.dbg"): break
    await ev("()=>__cg.killAll()"); await pg.wait_for_timeout(300)
    await ev("(t)=>__cg.spawn(t,0.8,-12)",t); await pg.wait_for_timeout(300)
    xs=[await ev("()=>__cg.es.rx")]
    await ev("(t)=>__cg.efire(t)",t)
    for i in range(wait):
        await pg.wait_for_timeout(250); xs.append(await ev("()=>__cg.es.rx"))
    print(pl,t,xs)
    await b.close()
async def main():
  async with async_playwright() as p:
    await run(p,0,'corazzato',8); await run(p,4,'corazzato',14)
asyncio.run(main())

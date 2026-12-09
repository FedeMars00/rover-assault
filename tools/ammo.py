import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1500)
    await ev("()=>{__cg.giveAll&&0;__cg.setAmmo(7)}");print('prima',await ev("()=>JSON.stringify(__cg.ammo)"))
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(400);await pg.mouse.up();await pg.wait_for_timeout(1500)
    print('dopo',await ev("()=>JSON.stringify(__cg.ammo)"))
    await b.close()
asyncio.run(main())

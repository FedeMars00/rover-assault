# tavola dei modelli degli oggetti: python3 sheet.py out.png [da] [a]
import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,480,853);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));await pg.wait_for_timeout(1200)
    ids=await pg.evaluate("()=>__cg.ids");a=int(sys.argv[2]) if len(sys.argv)>2 else 15;z=int(sys.argv[3]) if len(sys.argv)>3 else 55
    await pg.evaluate("()=>{__cg.setPl(0);__cg.rgStart();window.__god=1;window.__still=1;__cg.rgPlayNow();document.getElementById('hud').style.display='none'}");await pg.wait_for_timeout(400)
    await pg.evaluate("L=>__cg.rgSheet(L,4)",ids[a:z]);await pg.wait_for_timeout(1500);await pg.screenshot(path=sys.argv[1]);print(ids[a:z],errs);await b.close()
asyncio.run(main())

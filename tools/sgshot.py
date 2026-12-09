import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
# uso: sgshot.py out.png pianeta tipo1,tipo2,...
async def main():
  out=sys.argv[1];pl=int(sys.argv[2]);K=sys.argv[3].split(',');wait=int(sys.argv[4]) if len(sys.argv)>4 else 500
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.wait_for_timeout(1200);await ev("(i)=>{__cg.lang('it');__cg.unlock(5);__cg.setPl(i);__cg.god=true;__cg.sel='blaster'}",pl)
    await pg.mouse.click(200,400);await pg.wait_for_timeout(800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}");await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,600);await pg.mouse.down();await pg.wait_for_timeout(1500);await pg.mouse.up();await pg.wait_for_timeout(600)
    await ev("()=>{__cg.fire(false);__cg.killAll&&__cg.killAll()}")
    await pg.wait_for_timeout(300)
    for i,k in enumerate(K):
      await ev("([k,x])=>{try{__cg.esTest(k,x,-16)}catch(e){}}",[k,(i-(len(K)-1)/2)*2.2])
    await pg.wait_for_timeout(wait)
    await ev("()=>__cg.freeze(0)");
    if len(sys.argv)>5: await ev("()=>{window.__nopal=1}")
    await pg.wait_for_timeout(200)
    print('sg',await ev("()=>__cg.sg"),await ev("()=>__cg.sgR"))
    await pg.screenshot(path=out)
    await b.close()
asyncio.run(main())

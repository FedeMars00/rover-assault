import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
    await ev("()=>{__cg.shopNow()}"); await pg.wait_for_timeout(2600)
    z=await ev("()=>__cg.zcam()");print(z)
    say=lambda: ev("()=>document.getElementById('say').textContent")
    print('zs',await ev("()=>JSON.stringify(__cg.zs)"))
    for (x,y,lab) in [(207,int(z['occhi']*720),'occhi'),(207,int((z['mento']+0.06)*720),'petto'),(30,200,'vuoto sx'),(390,250,'vuoto dx'),(207,60,'fumetto')]:
      before=await ev("()=>__cg.zs.poke")
      await pg.mouse.click(x,y);await pg.wait_for_timeout(700)
      after=await ev("()=>__cg.zs.poke")
      print(lab,x,y,before,'->',after,(await say())[:50])
    await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.mouse.click(200,400); await pg.wait_for_timeout(2000)
    await pg.screenshot(path='/tmp/rg0.png')
    await ev("()=>{__cg.unlock(5);__cg.setPl(2)}")
    await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
    await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300)
    for i,t in enumerate([1,2,3,4,0]): await ev("(a)=>__cg.coinT(a[0],a[1],-14)",[t,(i-2)*1.6])
    await pg.wait_for_timeout(1400);await pg.screenshot(path='/tmp/rg1.png')
    print(await ev("()=>__cg.btCompare()"))
    await pg.mouse.up()
    print(errs)
    await b.close()
  S=Image.new('RGB',(830,720));S.paste(Image.open('/tmp/rg0.png'),(0,0));S.paste(Image.open('/tmp/rg1.png'),(415,0));S.save(out)
asyncio.run(main())

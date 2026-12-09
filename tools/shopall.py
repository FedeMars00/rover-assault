import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from PIL import Image
async def main():
  out=sys.argv[1];pls=[int(a) for a in sys.argv[2:]]
  async with async_playwright() as p:
    ims=[]
    for pl in pls:
      b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
      await pg.mouse.click(200,400); await pg.wait_for_timeout(1800)
      await ev("(i)=>{__cg.unlock(5);__cg.setPl(i)}",pl)
      await ev("()=>{document.querySelector('[data-go=pl]').click();document.getElementById('goB').click()}"); await pg.wait_for_timeout(2600)
      await pg.mouse.move(200,560); await pg.mouse.down(); await pg.wait_for_timeout(300); await pg.mouse.up()
      await ev("()=>__cg.shopNow()"); await pg.wait_for_timeout(2500)
      await ev("()=>document.querySelector('#items .it').click()"); await pg.wait_for_timeout(1500)
      f=f'/tmp/shop_{pl}.png'; await pg.screenshot(path=f); ims.append(f)
      await b.close()
  S=Image.new('RGB',(415*len(ims),720))
  for i,f in enumerate(ims): S.paste(Image.open(f),(i*415,0))
  S.save(out)
asyncio.run(main())
